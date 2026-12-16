import { v } from "convex/values";
import { internal } from "./_generated/api";
import type { Doc, Id } from "./_generated/dataModel";
import { action, internalAction, internalMutation, internalQuery, type ActionCtx, type MutationCtx } from "./_generated/server";
import { requireStaff } from "./lib/auth";
import { deleteImages, isCloudinaryConfigured, uploadFromUrl } from "./lib/cloudinary";
import { CATEGORY_ALIASES, matchCategorySlug, WINDOW_SLUGS } from "./lib/catalogTree";
import { fail } from "./lib/errors";
import { splitSpecs } from "./lib/description";
import { brandName, cleanSpecs, cleanText, productSeo, TO_CHECK } from "./lib/productSeo";
import { buildSearchText } from "./lib/products";
import { slugify } from "./lib/slug";
import { logMovement } from "./products";

/**
 * Link with the Electro Darna shop. Two sources, merged by product id:
 * 1. its public catalogue (the one its own website reads): texts in French and Arabic, FAQ, photos, prices, "in stock";
 * 2. its private feed (electro-darna/convex/catalogShare.ts), when ELECTRODARNA_API_URL (https://<deployment>.convex.site)
 *    and ELECTRODARNA_API_KEY (= its CATALOG_SHARE_KEY) are set: adds the exact quantities.
 * Cloning works without the key; stock is then "available or not".
 */
const PUBLIC_CATALOG_URL = "https://bright-dove-947.convex.cloud";

export type RemoteProduct = {
  id: string;
  name: string;
  slug: string;
  brand: string | null;
  brandSlug: string | null;
  category: string | null;
  categoryName: string | null;
  description: string;
  warranty: string | null;
  price: number; // DH
  compareAtPrice: number | null; // DH
  stock: number | null; // null = not tracked by quantity
  available: boolean;
  isActive: boolean;
  imageUrls: string[];
  updatedAt: number;
  nameAr?: string | null;
  descriptionAr?: string | null;
  faq?: { question: string; answer: string }[];
  /** Size the displayed price belongs to, when the source product has several. */
  priceSize?: string | null;
};

/** Stock given to a product Electro Darna marks "in stock" without tracking a quantity. */
const UNTRACKED_AVAILABLE_STOCK = 10;
const MAX_IMAGES = 15;

const remoteStock = (p: RemoteProduct | undefined) => (!p || !p.available ? 0 : (p.stock ?? UNTRACKED_AVAILABLE_STOCK));

type PublicProduct = {
  _id: string; name: string; slug: string; brandName?: string; category?: string; description?: string; warranty?: string;
  price: number; compareAtPrice?: number; stock?: number; inStock?: boolean; isActive: boolean; updatedAt?: number; _creationTime: number;
  imageUrls?: (string | { url: string | null })[]; nameAr?: string; descriptionAr?: string; faqs?: { question: string; answer: string }[];
  hasMultipleSizes?: boolean; sizes?: { label: string; price: number; isActive?: boolean }[];
};

/** The source texts name their own shop. */
export const ownBrand = (text: string) =>
  text
    .replace(/\[([^\]]+)\]\((?:https?:\/\/)?(?:www\.)?electrodarna\.ma[^)]*\)/gi, "$1")
    .replace(/(?:https?:\/\/)?(?:www\.)?electrodarna\.ma\S*/gi, "Electro Casa")
    .replace(/electro[ -]?darna/gi, "Electro Casa")
    .replace(/(?:إلكترو|الكترو|اليكترو)\s*دارنا/g, "إلكترو كازا");

async function callPublicCatalog(): Promise<RemoteProduct[]> {
  const base = (process.env.ELECTRODARNA_PUBLIC_URL || PUBLIC_CATALOG_URL).replace(/\/$/, "");
  const res = await fetch(`${base}/api/query`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ path: "products:list", args: { activeOnly: true }, format: "json" }),
  });
  const body = (await res.json().catch(() => null)) as { status?: string; value?: PublicProduct[] } | null;
  if (!res.ok || body?.status !== "success" || !Array.isArray(body.value)) fail(`Le catalogue Electro Darna ne répond pas (${res.status})`);
  return body.value.map((p) => {
    const sizes = (p.sizes ?? []).filter((s) => s.isActive !== false);
    return {
      id: p._id,
      name: p.name.trim(),
      slug: p.slug,
      brand: p.brandName?.trim() || null,
      brandSlug: null,
      category: p.category ? slugify(p.category) : null,
      categoryName: p.category ?? null,
      description: p.description ?? "",
      warranty: p.warranty ?? null,
      price: p.price,
      compareAtPrice: p.compareAtPrice ?? null,
      stock: p.stock ?? null,
      available: p.isActive && p.inStock !== false,
      isActive: p.isActive,
      imageUrls: (p.imageUrls ?? []).map((i) => (typeof i === "string" ? i : i.url)).filter((u): u is string => Boolean(u)),
      updatedAt: p.updatedAt ?? p._creationTime,
      nameAr: p.nameAr ?? null,
      descriptionAr: p.descriptionAr ?? null,
      faq: (p.faqs ?? []).map(({ question, answer }) => ({ question, answer })),
      priceSize: p.hasMultipleSizes && sizes.length > 1 ? (sizes.find((s) => s.price === p.price)?.label ?? null) : null,
    };
  });
}

async function callPrivateFeed(base: string, key: string, ids?: string[]): Promise<RemoteProduct[]> {
  const res = await fetch(`${base.replace(/\/$/, "")}/api/catalog/products`, {
    method: ids ? "POST" : "GET",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: ids ? JSON.stringify({ ids }) : undefined,
  });
  if (!res.ok) fail(`Electro Darna a répondu ${res.status}`);
  return ((await res.json()) as { items: RemoteProduct[] }).items;
}

async function callFeed(ids?: string[]): Promise<RemoteProduct[]> {
  const base = process.env.ELECTRODARNA_API_URL;
  const key = process.env.ELECTRODARNA_API_KEY;
  if (!base || !key) {
    const all = await callPublicCatalog();
    return ids ? all.filter((p) => ids.includes(p.id)) : all;
  }
  // The private feed decides price and stock; the public one only adds texts, so its failure is not fatal.
  const [feed, extra] = await Promise.all([callPrivateFeed(base, key, ids), callPublicCatalog().catch(() => [] as RemoteProduct[])]);
  const byId = new Map(extra.map((p) => [p.id, p]));
  return feed.map((p) => {
    const e = byId.get(p.id);
    return e ? { ...p, nameAr: e.nameAr, descriptionAr: e.descriptionAr, faq: e.faq, priceSize: e.priceSize } : p;
  });
}

async function fetchByIds(ids: string[]) {
  const out: RemoteProduct[] = [];
  for (let i = 0; i < ids.length; i += 1000) out.push(...(await callFeed(ids.slice(i, i + 1000))));
  return out;
}

function warrantyMonths(text: string | null) {
  if (!text) return undefined;
  const years = text.match(/(\d+)\s*(an|ans|année|years?)/i);
  if (years) return Math.min(240, Number(years[1]) * 12);
  const months = text.match(/(\d+)\s*(mois|months?)/i);
  return months ? Math.min(240, Number(months[1])) : undefined;
}



// ── Category matching (rules: lib/catalogTree.ts) ──────────

async function categoryBySlug(ctx: MutationCtx, slug: string) {
  return (await ctx.db.query("categories").withIndex("by_slug", (q) => q.eq("slug", slug)).first())?._id;
}

async function resolveCategory(ctx: MutationCtx, p: Pick<RemoteProduct, "name" | "category" | "categoryName">): Promise<Id<"categories"> | undefined> {
  const matched = matchCategorySlug(p.name);
  const byName = matched ? await categoryBySlug(ctx, matched) : undefined;
  if (byName) return byName;
  const label = (p.categoryName || p.category || "").trim();
  if (!label) return undefined;
  const raw = slugify(label);
  const slug = CATEGORY_ALIASES[raw] ?? raw;
  const existing = await categoryBySlug(ctx, slug);
  if (existing) return existing;
  const last = await ctx.db.query("categories").withIndex("by_parent", (q) => q.eq("parentId", undefined)).collect();
  return ctx.db.insert("categories", {
    name: label.charAt(0).toUpperCase() + label.slice(1),
    slug,
    position: last.reduce((m, c) => Math.max(m, c.position), 0) + 1,
    isActive: true,
    updatedAt: Date.now(),
  });
}

/** Puts already-cloned products into a category (for clones made before matching improved). */
export const recategorize = internalAction({
  args: {},
  handler: async (ctx): Promise<{ updated: number }> => {
    const remote = await callFeed();
    return ctx.runMutation(internal.electrodarna.applyCategories, {
      items: remote.map((p) => ({ id: p.id, name: p.name, category: p.category, categoryName: p.categoryName })),
    });
  },
});

export const applyCategories = internalMutation({
  args: { items: v.array(v.object({ id: v.string(), name: v.string(), category: v.union(v.string(), v.null()), categoryName: v.union(v.string(), v.null()) })) },
  handler: async (ctx, { items }) => {
    let updated = 0;
    for (const item of items) {
      const product = await ctx.db.query("products").withIndex("by_source", (q) => q.eq("sourceId", item.id)).first();
      if (!product || product.categoryId) continue;
      const categoryId = await resolveCategory(ctx, item);
      if (categoryId) {
        await ctx.db.patch(product._id, { categoryId, searchText: await buildSearchText(ctx, { ...product, categoryId }), updatedAt: Date.now() });
        updated++;
      }
    }
    return { updated };
  },
});

// ── Browse ─────────────────────────────────────────────────

/** Remote catalog for the admin page. */
export const catalog = action({
  args: {},
  handler: async (ctx): Promise<RemoteProduct[]> => {
    await requireStaff(ctx);
    return callFeed();
  },
});

// ── Clone ──────────────────────────────────────────────────

export const linkedIds = internalQuery({
  args: {},
  handler: async (ctx) => (await ctx.db.query("products").collect()).filter((p) => p.sourceId).map((p) => ({ id: p._id, sourceId: p.sourceId! })),
});

export const createClone = internalMutation({
  args: {
    remote: v.any(),
    images: v.array(v.object({ key: v.string(), width: v.optional(v.number()), height: v.optional(v.number()), size: v.optional(v.number()), mimeType: v.optional(v.string()) })),
    status: v.union(v.literal("DRAFT"), v.literal("ACTIVE")),
    userId: v.string(),
    userName: v.string(),
  },
  handler: async (ctx, { remote, images, status, userId, userName }) => {
    const p = remote as RemoteProduct;
    // Reviewed name and SEO texts when we have them (lib/productSeo.ts); a new product keeps the source texts.
    const ready = productSeo(p.id);
    const name = ready?.name ?? ownBrand(p.name).slice(0, 160);
    const nameAr = ready?.nameAr ?? (p.nameAr ? ownBrand(p.nameAr).trim().slice(0, 160) : undefined);
    const faq = (p.faq ?? []).map((f) => ({ question: ownBrand(f.question), answer: ownBrand(f.answer) })).filter((f) => f.question && f.answer);
    if (await ctx.db.query("products").withIndex("by_source", (q) => q.eq("sourceId", p.id)).first()) return { created: false };

    // Brand: reuse by slug, create it otherwise.
    let brandId: Id<"brands"> | undefined;
    if (p.brand) {
      const slug = p.brandSlug || slugify(p.brand);
      const brand = await ctx.db.query("brands").withIndex("by_slug", (q) => q.eq("slug", slug)).first();
      brandId = brand?._id ?? (await ctx.db.insert("brands", { name: brandName(p.brand), slug, isActive: true, updatedAt: Date.now() }));
    }
    const categoryId = await resolveCategory(ctx, p);
    const category = categoryId ? await ctx.db.get(categoryId) : null;

    const unique = async (base: string, index: "by_slug" | "by_sku") => {
      const taken = async (s: string) => Boolean(await ctx.db.query("products").withIndex(index, (q) => q.eq(index === "by_slug" ? "slug" : "sku", s)).first());
      if (!(await taken(base))) return base;
      for (let i = 2; i < 100; i++) if (!(await taken(`${base}-${i}`))) return `${base}-${i}`;
      return `${base}-${crypto.randomUUID().slice(0, 6)}`;
    };

    const price = Math.round(p.price * 100);
    const compareAtPrice = p.compareAtPrice ? Math.round(p.compareAtPrice * 100) : undefined;
    const stock = remoteStock(p);
    // A first heading only repeats the product name, already the page's H1.
    const text = splitSpecs(cleanText(p.id, ownBrand(p.description).replace(/^\s*#{1,6} .*\n+/, "")));
    // Thin sheets: the summary, then the practical advice closing the buying guide of the category.
    const tip = (guide: string | undefined, heading: string) => (guide ? `### ${heading}\n\n${guide.split("\n\n").at(-1)}` : undefined);
    const enough = (t: string | undefined) => (t ?? "").length >= 150;
    const description = enough(text.description) || !ready ? text.description : [ready.shortDescription, text.description, tip(category?.seo?.longDescription, "Bon à savoir")].filter(Boolean).join("\n\n");
    const sourceAr = p.descriptionAr ? ownBrand(p.descriptionAr).replace(/^\s*#{1,6} .*\n+/, "") : undefined;
    const descriptionAr = enough(sourceAr) || !ready ? sourceAr : [ready.shortDescriptionAr, sourceAr, tip(category?.seo?.descriptionAr, "معلومة مفيدة")].filter(Boolean).join("\n\n");
    // One price per product here: say which size it is for.
    const specs = p.priceSize ? [{ label: "Modèle au prix affiché", value: p.priceSize }, ...cleanSpecs(text.specs)] : cleanSpecs(text.specs);
    const fields = {
      name,
      nameAr,
      // Built from the name: the source slugs lost their accented letters ("rfrigrateur").
      slug: await unique(slugify(name).slice(0, 80).replace(/-+$/, "") || "produit", "by_slug"),
      sku: await unique(`ED-${p.id.slice(-8).toUpperCase()}`, "by_sku"),
      shortDescription: ready?.shortDescription,
      description,
      metaTitle: ready?.metaTitle,
      metaDescription: ready?.metaDescription,
      price,
      compareAtPrice: compareAtPrice && compareAtPrice > price ? compareAtPrice : undefined,
      stock,
      lowStockThreshold: 3,
      status: TO_CHECK.has(p.id.slice(-6)) ? ("DRAFT" as const) : status,
      isFeatured: WINDOW_SLUGS.has(p.slug),
      warrantyMonths: warrantyMonths(p.warranty),
      specs,
      faq: faq.length ? faq : undefined,
      seo: {
        descriptionAr,
        ...(ready ? { keywords: ready.keywords, titleAr: ready.titleAr, metaDescriptionAr: ready.metaDescriptionAr, shortDescriptionAr: ready.shortDescriptionAr, keywordsAr: ready.keywordsAr } : {}),
      },
      brandId,
      categoryId,
      images: images.map((i, n) => ({ ...i, alt: n ? `${name}, photo ${n + 1}` : name, altAr: nameAr && n ? `${nameAr}، صورة ${n + 1}` : nameAr })),
      salesCount: 0,
      sourceId: p.id,
      sourceSyncedAt: Date.now(),
      updatedAt: Date.now(),
    };
    const productId = await ctx.db.insert("products", { ...fields, searchText: await buildSearchText(ctx, fields) });
    if (stock > 0) await logMovement(ctx, { productId, delta: stock, stockAfter: stock, reason: "RESTOCK", note: "Import Electro Darna", user: { id: userId, name: userName, email: "", role: "STAFF", phone: null } });
    return { created: true };
  },
});

async function cloneProducts(
  ctx: ActionCtx,
  ids: string[],
  status: "DRAFT" | "ACTIVE",
  user: { id: string; name: string },
): Promise<{ created: number; skipped: number; failed: string[] }> {
  const remote = await fetchByIds(ids);
  if (!remote.length) fail("Produits introuvables sur Electro Darna.");
  const linked = new Set((await ctx.runQuery(internal.electrodarna.linkedIds, {})).map((l) => l.sourceId));

  let created = 0;
  let skipped = 0;
  const failed: string[] = [];
  for (const p of remote) {
    if (linked.has(p.id)) {
      skipped++;
      continue;
    }
    const images: { key: string; width?: number; height?: number; size?: number; mimeType?: string }[] = [];
    try {
      for (const url of p.imageUrls.slice(0, MAX_IMAGES)) {
        try {
          // Without Cloudinary the photo stays at its original address (see src/lib/images.ts).
          images.push(isCloudinaryConfigured() ? await uploadFromUrl(url, "products") : { key: url });
        } catch (err) {
          console.warn("Electro Darna image import failed", url, err);
        }
      }
      const res = await ctx.runMutation(internal.electrodarna.createClone, { remote: p, images, status, userId: user.id, userName: user.name });
      if (res.created) created++;
      else {
        skipped++;
        await deleteImages(images.map((i) => i.key));
      }
    } catch (err) {
      console.error("Electro Darna clone failed", p.id, err);
      await deleteImages(images.map((i) => i.key));
      failed.push(p.name);
    }
  }
  return { created, skipped, failed };
}

export const importProducts = action({
  args: { ids: v.array(v.string()), status: v.union(v.literal("DRAFT"), v.literal("ACTIVE")) },
  handler: async (ctx, { ids, status }): Promise<{ created: number; skipped: number; failed: string[] }> => {
    const user = await requireStaff(ctx);
    if (!ids.length || ids.length > 50) fail("Sélectionnez entre 1 et 50 produits.");
    return cloneProducts(ctx, ids, status, user);
  },
});

// Bulk import from the terminal (e.g. to fill a new store):
//   npx convex run electrodarna:importFromCli '{"limit":40,"status":"ACTIVE"}'
// Skips products already cloned; run again to import the next batch.
export const importFromCli = internalAction({
  args: { limit: v.optional(v.number()), status: v.optional(v.union(v.literal("DRAFT"), v.literal("ACTIVE"))) },
  handler: async (ctx, { limit, status }): Promise<{ created: number; skipped: number; failed: string[]; remaining: number }> => {
    const all = await callFeed();
    const linked = new Set((await ctx.runQuery(internal.electrodarna.linkedIds, {})).map((l) => l.sourceId));
    const todo = all.filter((p) => !linked.has(p.id)).map((p) => p.id);
    const batch = todo.slice(0, Math.min(Math.max(limit ?? 20, 1), 50));
    if (!batch.length) return { created: 0, skipped: 0, failed: [], remaining: 0 };
    const res = await cloneProducts(ctx, batch, status ?? "ACTIVE", { id: "cli", name: "Import terminal" });
    return { ...res, remaining: todo.length - batch.length };
  },
});

// ── Brand pages ───────────────────────────────────────────

/**
 * Title, description and intro of brand pages that have none, from what the brand really sells here.
 * Run after an import; texts written in Admin are never replaced: npx convex run electrodarna:describeBrands
 */
export const describeBrands = internalMutation({
  args: {},
  handler: async (ctx) => {
    const products = await ctx.db.query("products").withIndex("by_status", (q) => q.eq("status", "ACTIVE")).collect();
    const categories = new Map((await ctx.db.query("categories").collect()).map((c) => [c._id, c]));
    let updated = 0;
    for (const b of await ctx.db.query("brands").collect()) {
      const own = products.filter((p) => p.brandId === b._id);
      if (!own.length || (b.metaTitle && b.metaDescription && b.description)) continue;
      const count = new Map<string, number>();
      for (const p of own) {
        const c = p.categoryId && categories.get(p.categoryId);
        if (c) count.set(c.name, (count.get(c.name) ?? 0) + 1);
      }
      const lower = (s: string) => (/^(TV|Air)/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));
      const kinds = [...count].sort((a, z) => z[1] - a[1]).map(([n]) => lower(n));
      // Several names already contain "et" ("pétrins et robots"): commas only.
      const list = kinds.slice(0, 3).join(", ") || "électroménager";
      const title = [`${b.name} au Maroc : ${list}`, `${b.name} au Maroc : ${kinds.slice(0, 2).join(", ")}`, `${b.name} au Maroc : ${kinds[0]}`].find((t) => t.length <= 60) ?? `${b.name} au Maroc : modèles et prix`;
      const meta = [`${b.name} au Maroc : ${list}. Comparez les modèles et les prix en dirhams. Livraison partout au Maroc, paiement à la réception.`, `${b.name} au Maroc : ${list}. Prix en dirhams, livraison partout au Maroc, paiement à la réception.`].find((t) => t.length <= 160) ?? `${b.name} au Maroc : ${kinds[0]}. Livraison partout au Maroc, paiement à la réception.`;
      await ctx.db.patch(b._id, {
        metaTitle: b.metaTitle ?? title,
        metaDescription: b.metaDescription ?? meta,
        description: b.description ?? `${own.length > 1 ? `${own.length} appareils ${b.name}` : `Un appareil ${b.name}`} sur Electro Casa : ${list}. Prix en dirhams, livraison partout au Maroc et paiement à la réception.`,
        updatedAt: Date.now(),
      });
      updated++;
    }
    return { updated };
  },
});

// ── Photos ─────────────────────────────────────────────────

export const remotePhotos = internalQuery({
  args: {},
  handler: async (ctx) =>
    (await ctx.db.query("products").collect()).filter((p) => p.images.some((i) => /^https?:/.test(i.key))).map((p) => ({ id: p._id, images: p.images })),
});

export const replacePhotos = internalMutation({
  args: { id: v.id("products"), moved: v.array(v.object({ from: v.string(), key: v.string(), width: v.number(), height: v.number(), size: v.number(), mimeType: v.string() })) },
  handler: async (ctx, { id, moved }) => {
    const p = await ctx.db.get(id);
    if (!p) return;
    const byUrl = new Map(moved.map(({ from, ...img }) => [from, img]));
    await ctx.db.patch(id, { images: p.images.map((i) => ({ ...i, ...(byUrl.get(i.key) ?? {}) })), updatedAt: Date.now() });
  },
});

/**
 * Copies photos still hosted by Electro Darna to Cloudinary, once its keys are set. Run until `remaining` is 0:
 *   npx convex run electrodarna:movePhotosToCloudinary '{"limit":25}'
 */
export const movePhotosToCloudinary = internalAction({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, { limit }): Promise<{ moved: number; remaining: number }> => {
    if (!isCloudinaryConfigured()) fail("Cloudinary n'est pas configuré dans l'environnement Convex.");
    const todo = await ctx.runQuery(internal.electrodarna.remotePhotos, {});
    const batch = todo.slice(0, Math.min(Math.max(limit ?? 25, 1), 50));
    let moved = 0;
    for (const p of batch) {
      const done = [];
      for (const img of p.images) {
        if (!/^https?:/.test(img.key)) continue;
        try {
          done.push({ from: img.key, ...(await uploadFromUrl(img.key, "products")) });
        } catch (err) {
          console.warn("Photo copy failed", img.key, err);
        }
      }
      if (done.length) {
        await ctx.runMutation(internal.electrodarna.replacePhotos, { id: p.id, moved: done });
        moved++;
      }
    }
    return { moved, remaining: todo.length - moved };
  },
});

// ── Stock sync ─────────────────────────────────────────────

export const applyStock = internalMutation({
  args: { levels: v.array(v.object({ id: v.id("products"), stock: v.number() })), userId: v.optional(v.string()), userName: v.optional(v.string()) },
  handler: async (ctx, { levels, userId, userName }) => {
    let updated = 0;
    const now = Date.now();
    for (const { id, stock } of levels) {
      const p = await ctx.db.get(id);
      if (!p) continue;
      await ctx.db.patch(id, { stock, sourceSyncedAt: now });
      const delta = stock - p.stock;
      if (delta === 0) continue;
      await ctx.db.insert("inventoryMovements", { productId: id, delta, stockAfter: stock, reason: "ADJUSTMENT", note: "Synchro Electro Darna", userId, userName });
      updated++;
    }
    return updated;
  },
});

type SyncResult = { checked: number; updated: number; outOfStock: number };

/**
 * Aligns the stock of every cloned product with Electro Darna.
 * Products removed or deactivated there fall to 0. Prices are left alone.
 */
async function runSync(ctx: ActionCtx, user?: { id: string; name: string }): Promise<SyncResult> {
  const linked = await ctx.runQuery(internal.electrodarna.linkedIds, {});
  if (!linked.length) return { checked: 0, updated: 0, outOfStock: 0 };
  const remote = new Map((await fetchByIds(linked.map((l) => l.sourceId))).map((p) => [p.id, p]));
  const levels = linked.map((l) => ({ id: l.id, stock: remoteStock(remote.get(l.sourceId)) }));
  const updated: number = await ctx.runMutation(internal.electrodarna.applyStock, { levels, userId: user?.id, userName: user?.name });
  return { checked: linked.length, updated, outOfStock: levels.filter((l) => l.stock === 0).length };
}

/** Scheduled from crons.ts. */
export const syncStock = internalAction({ args: {}, handler: (ctx): Promise<SyncResult> => runSync(ctx) });

/** "Synchroniser le stock" button. */
export const syncNow = action({
  args: {},
  handler: async (ctx): Promise<SyncResult> => {
    const user = await requireStaff(ctx);
    return runSync(ctx, user);
  },
});

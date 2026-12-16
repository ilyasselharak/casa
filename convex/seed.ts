import { v } from "convex/values";
import { components, internal } from "./_generated/api";
import type { Id } from "./_generated/dataModel";
import { internalAction, internalMutation } from "./_generated/server";
import { createAuth } from "./betterAuth/auth";
import { CATEGORY_GUIDES } from "./lib/categoryGuides";
import { ROOMS, SEO_TITLES } from "./lib/catalogTree";

const CLOSING = " Livraison partout au Maroc.";
/** Whole sentences only, within what Google shows (about 160 characters). */
function metaText(text: string) {
  let out = "";
  for (const s of text.match(/[^.]+\.(?=\s|$)/g) ?? [text]) if ((out + s).length <= 160) out += s;
  out = (out || text.slice(0, 157) + "…").trim();
  return (out + CLOSING).length <= 160 ? out + CLOSING : out;
}

/**
 * Seed: first administrator and the room/category tree. Idempotent: existing categories are never overwritten.
 *   npx convex run seed:run '{"adminEmail":"…","adminPassword":"…"}'
 * Products then come from Electro Darna: npx convex run electrodarna:importFromCli '{"limit":50}' (until remaining is 0), then: npx convex run electrodarna:describeBrands
 */
export const tree = internalMutation({
  args: {},
  handler: async (ctx) => {
    const updatedAt = Date.now();
    let created = 0;
    const ensure = async (c: (typeof ROOMS)[number]["children"][number], position: number, parentId?: Id<"categories">) => {
      const existing = await ctx.db.query("categories").withIndex("by_slug", (q) => q.eq("slug", c.slug)).first();
      if (existing) return existing._id;
      created++;
      return ctx.db.insert("categories", {
        name: c.name, nameAr: c.nameAr, slug: c.slug, icon: c.icon, description: c.description,
        metaTitle: SEO_TITLES[c.slug]?.[0],
        metaDescription: metaText(c.description),
        seo: {
          titleAr: SEO_TITLES[c.slug]?.[1],
          metaDescriptionAr: c.descriptionAr,
          longDescription: CATEGORY_GUIDES[c.slug]?.[0],
          descriptionAr: CATEGORY_GUIDES[c.slug]?.[1],
          keywords: CATEGORY_GUIDES[c.slug]?.[2],
          keywordsAr: CATEGORY_GUIDES[c.slug]?.[3],
        },
        parentId, position, isActive: true, updatedAt,
      });
    };
    for (const [i, room] of ROOMS.entries()) {
      const id = await ensure(room, i);
      for (const [j, child] of room.children.entries()) await ensure(child, j, id);
    }
    return created;
  },
});

export const run = internalAction({
  args: { adminEmail: v.optional(v.string()), adminPassword: v.optional(v.string()) },
  handler: async (ctx, { adminEmail, adminPassword }): Promise<string> => {
    if (adminEmail && adminPassword) {
      let user = await ctx.runQuery(components.betterAuth.users.getByEmail, { email: adminEmail });
      if (!user) {
        await createAuth(ctx).api.signUpEmail({ body: { email: adminEmail, password: adminPassword, name: "Administrateur" } });
        user = await ctx.runQuery(components.betterAuth.users.getByEmail, { email: adminEmail });
        console.log("Administrator created");
      }
      if (user && user.role !== "ADMIN") await ctx.runMutation(components.betterAuth.users.setRole, { id: user.id, role: "ADMIN" });
    }
    const created: number = await ctx.runMutation(internal.seed.tree, {});
    return `Seed complete (${created} categories created)`;
  },
});

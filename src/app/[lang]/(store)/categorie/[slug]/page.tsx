import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/store/breadcrumbs";
import { ProductDescription } from "@/components/store/product-description";
import { ProductListing } from "@/components/store/product-listing";
import { StoreImage } from "@/components/shared/store-image";
import { Link } from "@/i18n/client";
import { localName } from "@/i18n/config";
import { fmt, plural } from "@/i18n/fmt";
import { getDictionary, getLocale } from "@/i18n/server";
import { getCategoryBySlug, getNavCategories, listProducts } from "@/server/queries/catalog";
import { getSeoSettings } from "@/server/queries/seo";
import { parseListingParams } from "@/lib/listing-params";
import { keywordList, pagedPath, pagedTitle } from "@/lib/seo";
import { localizedMetadata } from "@/lib/seo-server";
import { imageUrl } from "@/lib/images";
import { truncate } from "@/lib/utils";

export async function generateMetadata({ params, searchParams }: PageProps<"/[lang]/categorie/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const [category, seo, locale] = await Promise.all([getCategoryBySlug(slug), getSeoSettings(), getLocale()]);
  if (!category) return {};
  const t = await getDictionary(locale);
  const { hasFilters, page } = parseListingParams(await searchParams);
  const meta = category.seo;
  const name = localName(locale, category);
  const ogKey = meta.ogImageKey ?? category.imageKey;
  const fallbackDesc = fmt(t.listing.categoryDescription, { name: locale === "fr" ? name.toLowerCase() : name, site: locale === "ar" ? t.brand.name : seo.siteName });
  // Arabic pages use the Arabic SEO fields from Admin → SEO, else Arabic fallbacks (never the French text).
  const title = locale === "ar" ? meta.titleAr || fmt(t.listing.categoryTitle, { name }) : category.metaTitle ?? fmt(t.listing.categoryTitle, { name });
  const description = locale === "ar" ? meta.metaDescriptionAr || fallbackDesc : category.metaDescription ?? (category.description ? truncate(category.description, 160) : fallbackDesc);
  return localizedMetadata({
    title: pagedTitle(title, page, t.listing.pageSuffix),
    description,
    path: pagedPath(`/categorie/${category.slug}`, page),
    // A custom canonical only applies to the unfiltered first page.
    canonical: page && page > 1 ? null : meta.canonicalUrl,
    image: ogKey ? imageUrl(ogKey, 1200) : undefined,
    imageAlt: meta.imageAlt,
    keywords: keywordList(locale === "ar" ? meta.keywordsAr : meta.keywords),
    ogTitle: locale === "ar" ? null : meta.ogTitle,
    ogDescription: locale === "ar" ? null : meta.ogDescription,
    // Filtered/sorted variants stay out of the index; pagination stays indexable.
    noIndex: hasFilters || meta.noindex,
    noFollow: meta.nofollow,
    seo,
  });
}

export default async function CategoryPage({ params, searchParams }: PageProps<"/[lang]/categorie/[slug]">) {
  const { slug } = await params;
  const sp = await searchParams;
  const [category, nav, locale] = await Promise.all([getCategoryBySlug(slug), getNavCategories(), getLocale()]);
  if (!category) notFound();
  const t = await getDictionary(locale);

  const { hasFilters, ...listing } = parseListingParams(sp);
  const result = await listProducts({ ...listing, categoryId: category.id, includeChildCategories: category.children.map((c) => c.id) });
  // Out-of-range pagination is a real 404, not an empty 200 page.
  if ((listing.page ?? 1) > result.pageCount) notFound();
  const meta = category.seo;
  const name = localName(locale, category);
  const firstPage = (listing.page ?? 1) === 1 && !hasFilters;
  const intro = locale === "ar" ? meta.metaDescriptionAr : category.description;
  const longText = locale === "ar" ? meta.descriptionAr : meta.longDescription;
  const h1 = locale === "ar" ? name : meta.h1 || name;

  const crumbs = [
    ...(category.parent ? [{ name: localName(locale, category.parent), path: `/categorie/${category.parent.slug}` }] : []),
    { name, path: `/categorie/${category.slug}` },
  ];

  return (
    <>
      {category.children.length && firstPage ? (
        /* A room: its categories as lit windows on the facade. */
        <header className="bg-ink text-ink-foreground">
          <div className="container-page pb-0 pt-5 [&_[aria-current]]:text-white [&_ol]:text-white/70">
            <Breadcrumbs items={crumbs} />
            <div className="grid gap-x-10 gap-y-3 pb-7 pt-5 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-end">
              <h1 className="text-4xl font-bold sm:text-5xl">{h1}</h1>
              {intro ? <p className="max-w-2xl leading-7 text-ink-foreground/80">{intro}</p> : null}
            </div>
            <nav aria-label={t.listing.subcategories}>
              <ul className="-mx-4 flex gap-3 overflow-x-auto px-4 scrollbar-none sm:-mx-6 sm:px-6 lg:mx-0 lg:gap-4 lg:px-0">
                {category.children.filter((c) => c.count).map((c) => (
                  <li key={c.id} className="w-32 shrink-0 sm:w-36 lg:w-auto lg:max-w-44 lg:flex-1">
                    <Link href={`/categorie/${c.slug}`} className="group flex h-full flex-col">
                      <span className="lit relative block aspect-square overflow-hidden rounded-t-[2rem]">
                        {c.imageKey ? <StoreImage imageKey={c.imageKey} alt="" fill sizes="180px" className="cutout origin-bottom object-contain object-bottom px-3 pt-4 transition-transform duration-300 group-hover:scale-[1.05]" /> : null}
                      </span>
                      <span className="flex min-h-16 flex-1 flex-col justify-center bg-white px-3 py-2 text-aubergine transition-colors group-hover:bg-lamp">
                        <span className="text-sm font-semibold leading-tight">{localName(locale, c)}</span>
                        <span className="price text-xs">{plural(locale, c.count, t.listing.resultCount)}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </header>
      ) : (
        <header className="container-page space-y-3 pt-5 sm:pt-7">
          <Breadcrumbs items={crumbs} />
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-2">
            <h1 className="text-3xl font-bold sm:text-[2.5rem] sm:leading-tight">{h1}</h1>
            <span className="price text-sm text-muted-foreground">{plural(locale, result.total, t.listing.resultCount)}</span>
          </div>
          {intro ? <p className="max-w-[46rem] leading-7 text-muted-foreground">{intro}</p> : null}
        </header>
      )}
      <div className="container-page space-y-8 py-7 sm:py-9">
      <ProductListing result={result} basePath={`/categorie/${category.slug}`} searchParams={sp} />

      {/* SEO copy: only on the first, unfiltered page to avoid duplicate content across pages. */}
      {firstPage && longText ? (
        <section className="max-w-3xl space-y-4 border-t pt-8">
          <h2 className="text-xl font-bold">{fmt(t.listing.buyingGuide, { name })}</h2>
          {/* Same renderer as product descriptions: ### headings, lists, **bold**, internal links. */}
          <ProductDescription text={longText} />
          {category.parent ? (
            <p className="text-sm text-muted-foreground">
              {t.listing.seeAlso} : <Link href={`/categorie/${category.parent.slug}`} className="font-medium text-bougain hover:underline">{localName(locale, category.parent)}</Link>
            </p>
          ) : null}
        </section>
      ) : null}

      {/* Internal links to the other departments (crawlable, helps shoppers who landed from search). */}
      <nav aria-label={t.header.allCategories} className="border-t pt-6">
        <h2 className="mb-3 text-base font-bold">{t.header.allCategories}</h2>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {nav.filter((c) => c.id !== category.id).map((c) => (
            <li key={c.id}><Link href={`/categorie/${c.slug}`} className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">{localName(locale, c)}</Link></li>
          ))}
        </ul>
      </nav>
      </div>
    </>
  );
}

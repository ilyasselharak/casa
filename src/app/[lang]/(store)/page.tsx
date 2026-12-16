import { Package, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StoreImage } from "@/components/shared/store-image";
import { ProductRail } from "@/components/store/product-card";
import { TrustBar } from "@/components/store/footer";
import { House } from "@/components/store/house";
import { RoomShelf } from "@/components/store/room-shelf";
import { WhatsAppIcon } from "@/components/store/whatsapp-button";
import { Link } from "@/i18n/client";
import { localName, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fr";
import { fmt, plural } from "@/i18n/fmt";
import { getDictionary, getLocale } from "@/i18n/server";
import { getActiveBrands, getHomeCollections, getNavCategories, getRooms } from "@/server/queries/catalog";
import { getBrandRanking, getStorefront, type Storefront } from "@/server/queries/storefront";
import { getSettings } from "@/server/queries/settings";
import { getSeoSettings } from "@/server/queries/seo";
import { formatPrice } from "@/lib/money";
import { keywordList } from "@/lib/seo";
import { localizedMetadata } from "@/lib/seo-server";
import { imageUrl } from "@/lib/images";
import { isLive, resolveSections, type HomeSectionKey } from "@/lib/storefront";
import { cn } from "@/lib/utils";

export const revalidate = 600;

export async function generateMetadata() {
  const [seo, locale] = await Promise.all([getSeoSettings(), getLocale()]);
  const t = await getDictionary(locale);
  const ogKey = seo.homeOgImageKey || seo.ogImageKey;
  // Homepage SEO is edited in Admin → SEO → Page d'accueil (French and Arabic); empty = built-in text.
  const ar = locale === "ar";
  const pick = (fr: string, arValue: string) => (ar ? arValue : fr);
  return localizedMetadata({
    title: pick(seo.homeTitle || seo.defaultTitle, seo.homeTitleAr || seo.defaultTitleAr || `${t.home.metaTitle} | ${t.brand.name}`),
    absoluteTitle: true,
    description: pick(seo.homeDescription || seo.defaultDescription, seo.homeDescriptionAr || seo.defaultDescriptionAr || t.home.metaDescription),
    path: "/",
    keywords: ar ? keywordList(seo.homeKeywordsAr, seo.defaultKeywordsAr) : keywordList(seo.homeKeywords, seo.defaultKeywords),
    image: ogKey ? imageUrl(ogKey, 1200) : undefined,
    ogTitle: pick(seo.homeOgTitle || seo.ogTitle, seo.homeOgTitleAr || seo.ogTitleAr),
    ogDescription: pick(seo.homeOgDescription || seo.ogDescription, seo.homeOgDescriptionAr || seo.ogDescriptionAr),
    seo,
  });
}

/** Internal path or absolute URL from an admin banner. */
function BannerLink({ href, className, children, label }: { href: string; className?: string; children: React.ReactNode; label?: string }) {
  if (/^https?:/.test(href)) {
    return <a href={href} className={className} aria-label={label}>{children}</a>;
  }
  return <Link href={href.startsWith("/") ? href : `/${href}`} className={className} aria-label={label}>{children}</Link>;
}

function Section({ title, href, linkLabel, children, id }: { title: string; href?: string; linkLabel?: string; children: React.ReactNode; id?: string }) {
  return (
    <section className="py-8 sm:py-11" aria-labelledby={id}>
      <div className="container-page">
        <div className="mb-5 flex items-baseline justify-between gap-4 sm:mb-6">
          <h2 id={id} className="text-2xl font-bold sm:text-[1.75rem]">{title}</h2>
          {href && linkLabel ? <Link href={href} className="shrink-0 text-sm font-semibold text-bougain underline-offset-4 hover:underline">{linkLabel}</Link> : null}
        </div>
        {children}
      </div>
    </section>
  );
}

/** Campaign banner from Admin → Vitrine. When one is live it takes the place of the house. */
function BannerHero({ banner, t, locale, h1 }: { banner: Storefront["banners"][number]; t: Dictionary; locale: Locale; h1: string }) {
  const ar = locale === "ar";
  const title = (ar && banner.titleAr) || banner.title;
  const subtitle = (ar && banner.subtitleAr) || banner.subtitle;
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="container-page grid items-center gap-6 py-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-12 lg:py-14">
        <div className="space-y-5">
          <h1 className="text-[2rem] font-bold leading-[1.12] sm:text-5xl">{h1}</h1>
          <p className="text-xl font-semibold">{title}</p>
          {subtitle ? <p className="max-w-lg leading-7 text-ink-foreground/80">{subtitle}</p> : null}
          <Button asChild size="lg" className="h-12 px-6 text-base font-bold">
            <BannerLink href={banner.href}>{(ar && banner.ctaLabelAr) || banner.ctaLabel || t.home.heroShop}</BannerLink>
          </Button>
        </div>
        <BannerLink href={banner.href} className="relative block aspect-[16/10] overflow-hidden rounded-t-[3rem] bg-white" label={title}>
          <StoreImage imageKey={banner.imageKey} alt={title} fill priority sizes="(min-width: 1024px) 680px, 100vw" className="object-cover" />
        </BannerLink>
      </div>
    </section>
  );
}

export default async function HomePage() {
  const [collections, categories, rooms, brands, ranking, storefront, settings, seo, locale] = await Promise.all([
    getHomeCollections(),
    getNavCategories(),
    getRooms(),
    getActiveBrands(),
    getBrandRanking(),
    getStorefront(),
    getSettings(),
    getSeoSettings(),
    getLocale(),
  ]);
  const t = await getDictionary(locale);
  const ar = locale === "ar";
  const banners = storefront.banners.filter((b) => isLive(b));
  const heroBanner = banners.find((b) => b.placement === "hero" && b.imageKey) ?? null;
  const promos = banners.filter((b) => b.placement === "promo");
  const liveCollections = storefront.collections.filter((c) => isLive(c) && c.products.length);

  const shelves = new Map(rooms.map((r) => [r.id, r.shelf]));
  const total = categories.reduce((n, c) => n + c._count.products, 0);
  const notes = [settings.freeShippingThreshold > 0 ? fmt(t.home.heroNoteFree, { amount: formatPrice(settings.freeShippingThreshold, locale) }) : null, settings.codEnabled ? t.home.heroNoteCod : null]
    .filter(Boolean)
    .join(ar ? "، " : ", ");
  // H1 editable per language in Admin → SEO (homeH1 / homeH1Ar); otherwise the brand line.
  const h1 = (ar ? seo.homeH1Ar : seo.homeH1) || t.home.heroTitle;
  const seoText = ar ? seo.homeSeoTextAr : seo.homeSeoText;
  const seoParagraphs = seoText ? seoText.split(/\n{2,}/) : [t.home.seoText1, t.home.seoText2];
  const logos = new Map(brands.map((b) => [b.slug, b.logoKey]));
  const topBrands = ranking.slice(0, 12);

  const render: Record<HomeSectionKey, () => React.ReactNode> = {
    hero: () =>
      heroBanner ? (
        <BannerHero key="hero" banner={heroBanner} t={t} locale={locale} h1={h1} />
      ) : (
        <section key="hero" className="overflow-hidden bg-ink text-ink-foreground">
          <div className="container-page grid gap-x-12 gap-y-5 pt-6 sm:pt-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:pt-9">
            <div className="lg:self-center lg:pb-14">
              <h1 className="text-balance text-[2.125rem] font-bold leading-[1.1] sm:text-5xl lg:text-[2.75rem] xl:text-[3.125rem]">{h1}</h1>
              <p className="mt-4 max-w-md text-[15px] leading-7 text-ink-foreground/80 sm:text-[17px] lg:mt-6">{fmt(t.home.heroLead, { count: total })}</p>
              <div className="mt-6 hidden flex-wrap items-center gap-x-6 gap-y-3 lg:flex">
                <Button asChild size="lg" className="h-12 px-6 text-base font-bold hover:bg-lamp-deep">
                  <Link href="/recherche">{t.home.heroShop}</Link>
                </Button>
                <Link href="/promotions" className="inline-flex min-h-11 items-center font-semibold underline decoration-lamp decoration-2 underline-offset-[6px] hover:text-lamp">{t.home.heroPromo}</Link>
              </div>
              {notes ? <p className="mt-6 hidden text-sm text-ink-foreground/70 first-letter:uppercase lg:block">{notes}</p> : null}
            </div>
            <House rooms={categories} views={rooms} t={t} locale={locale} />
          </div>
        </section>
      ),

    categories: () => (
      <div key="categories" className="py-3 sm:py-5">
        {categories.map((room) => {
          const shelf = shelves.get(room.id) ?? [];
          return shelf.length ? <RoomShelf key={room.id} room={room} products={shelf} t={t} locale={locale} /> : null;
        })}
      </div>
    ),

    promos: () =>
      promos.length ? (
        <section key="promos" className="container-page py-4 sm:py-6">
          <ul className={cn("grid gap-3 sm:gap-4", promos.length > 1 && "md:grid-cols-2", promos.length > 2 && "xl:grid-cols-3")}>
            {promos.slice(0, 3).map((b) => {
              const title = (ar && b.titleAr) || b.title;
              const subtitle = (ar && b.subtitleAr) || b.subtitle;
              const cta = (ar && b.ctaLabelAr) || b.ctaLabel;
              return (
                <li key={b.id}>
                  <BannerLink href={b.href} className="group grid h-full grid-cols-[minmax(0,1fr)_42%] overflow-hidden rounded-md bg-ink text-ink-foreground">
                    <span className="flex flex-col justify-center gap-2 p-5 sm:p-6">
                      <span className="text-lg font-bold leading-tight tracking-[-0.02em] sm:text-xl">{title}</span>
                      {subtitle ? <span className="text-sm leading-6 text-ink-foreground/70">{subtitle}</span> : null}
                      {cta ? <span className="mt-1 text-sm font-bold text-primary underline-offset-4 group-hover:underline">{cta}</span> : null}
                    </span>
                    <span className="relative min-h-36 bg-white">
                      {b.imageKey ? <StoreImage imageKey={b.imageKey} alt="" fill sizes="(min-width: 768px) 260px, 42vw" className="object-cover" /> : null}
                    </span>
                  </BannerLink>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null,

    bestSellers: () =>
      collections.bestSellers.length ? (
        <Section key="bestSellers" id="home-best" title={t.home.bestTitle} href="/recherche?tri=meilleures-ventes" linkLabel={t.common.seeAll}>
          <ProductRail max={5} products={collections.bestSellers} />
        </Section>
      ) : null,

    deals: () =>
      collections.deals.length ? (
        <Section key="deals" id="home-deals" title={t.home.dealsTitle} href="/promotions" linkLabel={t.common.seeAll}>
          <ProductRail max={5} products={collections.deals} />
        </Section>
      ) : null,

    newArrivals: () =>
      collections.newest.length ? (
        <Section key="newArrivals" id="home-new" title={t.home.newTitle} href="/recherche?tri=nouveautes" linkLabel={t.common.seeAll}>
          <ProductRail max={5} products={collections.newest} />
        </Section>
      ) : null,

    featured: () =>
      collections.featured.length ? (
        <Section key="featured" id="home-featured" title={t.home.featuredTitle}>
          <ProductRail max={5} products={collections.featured} />
        </Section>
      ) : null,

    collections: () =>
      liveCollections.length ? (
        <div key="collections">
          {liveCollections.map((c) => (
            <Section key={c.id} id={`col-${c.id}`} title={(ar && c.titleAr) || c.title || t.home.collectionsFallback}>
              {(ar ? c.descriptionAr : c.description) ? <p className="-mt-3 mb-5 max-w-2xl text-sm leading-6 text-muted-foreground">{ar ? c.descriptionAr : c.description}</p> : null}
              <ProductRail products={c.products} />
            </Section>
          ))}
        </div>
      ) : null,

    brands: () =>
      topBrands.length ? (
        <Section key="brands" id="home-brands" title={t.home.brandsTitle}>
          <ul className="grid grid-cols-2 gap-x-6 border-t sm:grid-cols-3 lg:grid-cols-4">
            {topBrands.map((b) => {
              const logo = logos.get(b.slug);
              return (
                <li key={b.id} className="border-b">
                  <Link href={`/marque/${b.slug}`} className="flex min-h-16 items-center justify-between gap-3 py-3 hover:text-bougain">
                    {logo ? (
                      <span className="cutout relative h-8 w-28"><StoreImage imageKey={logo} alt={b.name} fill sizes="112px" className="object-contain object-left" /></span>
                    ) : (
                      <span className="truncate font-heading text-lg font-semibold capitalize">{b.name}</span>
                    )}
                    <span className="price shrink-0 text-sm text-muted-foreground">{plural(locale, b.count, t.home.categoryCount)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          {ranking.length > topBrands.length ? (
            <details className="group mt-4">
              <summary className="inline-flex min-h-11 cursor-pointer list-none items-center rounded-lg px-1 text-sm font-semibold underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
                {fmt(t.home.brandsMore, { count: ranking.length })}
              </summary>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {ranking.map((b) => (
                  <li key={b.id}><Link href={`/marque/${b.slug}`} className="capitalize text-muted-foreground hover:text-foreground hover:underline">{b.name}</Link></li>
                ))}
              </ul>
            </details>
          ) : null}
        </Section>
      ) : null,

    service: () => (
      <section key="service" className="mt-6 bg-card">
        <div className="container-page py-9 sm:py-12">
          <TrustBar freeShippingThreshold={settings.freeShippingThreshold} />
          <div className="mt-9 grid gap-5 border-t pt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div>
              <h2 className="text-2xl font-bold">{t.home.serviceTitle}</h2>
              <p className="mt-2 max-w-2xl leading-7 text-muted-foreground">{t.home.serviceText}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Button asChild size="lg" className="h-12 bg-success-strong px-5 text-base font-semibold text-white hover:bg-success-strong/90">
                <a href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(t.home.whatsappGreeting)}`} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="size-5" /> {t.home.whatsappCta}</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-5 text-base">
                <a href={`tel:${settings.phone.replace(/\s/g, "")}`}><Phone aria-hidden /> {t.home.serviceCall}</a>
              </Button>
              <Button asChild size="lg" variant="ghost" className="h-12 px-4 text-base">
                <Link href="/suivi-commande"><Package aria-hidden /> {t.home.serviceTrack}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    ),

    seo: () => (
      <section key="seo" className="container-page pb-4 pt-12">
        <div className="max-w-3xl">
          <h2 className="mb-3 text-xl font-bold">{(ar ? seo.homeSeoHeadingAr : seo.homeSeoHeading) || t.home.seoTitle}</h2>
          <div className="prose-store text-muted-foreground">
            {seoParagraphs.map((para, i) => <p key={i} className="whitespace-pre-line">{para}</p>)}
          </div>
          <nav aria-label={t.header.categories} className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {categories.map((c) => (
              <Link key={c.id} href={`/categorie/${c.slug}`} className="font-medium underline-offset-4 hover:underline">{localName(locale, c)}</Link>
            ))}
          </nav>
        </div>
      </section>
    ),
  };

  const sections = resolveSections(storefront.sections);
  // The hero carries the page's only <h1>: if an admin hides it, keep the heading for SEO and screen readers.
  const heroHidden = !sections.find((s) => s.key === "hero")?.visible;
  return (
    <>
      {heroHidden ? <h1 className="sr-only">{h1}</h1> : null}
      {sections.filter((s) => s.visible).map((s) => render[s.key]())}
    </>
  );
}

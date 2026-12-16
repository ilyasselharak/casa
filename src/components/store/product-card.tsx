"use client";

import { StoreImage } from "@/components/shared/store-image";
import { Price } from "@/components/store/price";
import { AddToCartButton } from "@/components/store/add-to-cart-button";
import { WishlistButton } from "@/components/store/wishlist-button";
import { Link, useI18n } from "@/i18n/client";
import { localName } from "@/i18n/config";
import { fmt } from "@/i18n/fmt";
import { discountPercent } from "@/lib/money";
import { cn } from "@/lib/utils";
import type { ProductCard as ProductCardData } from "@convex/lib/products";

/** Products at or under this stock show "Only N left" (real stock, never invented urgency). */
const LOW_STOCK = 3;

/**
 * A product standing on its window sill. The photo (a cut-out on white) blends into the page, the thick line is
 * the sill, name and price sit under it. Pointing at a product turns the light on behind it.
 */
export function ProductCard({ product, priority }: { product: ProductCardData; priority?: boolean }) {
  const { t, locale } = useI18n();
  const name = localName(locale, product);
  const [first] = product.images;
  const off = discountPercent(product.price, product.compareAtPrice);
  const soldOut = product.stock <= 0;
  const low = !soldOut && product.stock <= LOW_STOCK;

  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative isolate aspect-square bg-background">
        <span aria-hidden className="lit absolute inset-x-2 bottom-0 top-1 -z-10 rounded-t-[1.75rem] opacity-0 transition-opacity duration-300 group-focus-within:opacity-100 group-hover:opacity-100" />
        <Link href={`/produit/${product.slug}`} prefetch={false} tabIndex={-1} aria-hidden className="cutout absolute inset-0 block">
          <StoreImage
            imageKey={first?.key}
            alt={(locale === "ar" && first?.altAr) || first?.alt || name}
            fill
            sizes="(min-width: 1280px) 250px, (min-width: 1024px) 22vw, (min-width: 768px) 31vw, 46vw"
            className={cn("object-contain object-bottom px-4 pt-5 sm:px-6", soldOut && "opacity-45")}
            priority={priority}
          />
        </Link>
        <WishlistButton productId={product.id} name={name} className="absolute end-0 top-0 z-10" />
      </div>
      {/* The sill */}
      <div className="relative h-1.5 rounded-[2px] bg-aubergine dark:bg-lamp">
        {off ? (
          <span dir="ltr" className="price absolute -top-3 start-2 rounded-[3px] bg-bougain px-1.5 py-0.5 text-xs font-bold text-white dark:text-aubergine">
            -{off}%
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col pt-3">
        <h3 className="line-clamp-2 min-h-10 font-sans text-sm font-medium leading-5 tracking-normal">
          <Link href={`/produit/${product.slug}`} prefetch={false} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {name}
          </Link>
        </h3>
        <p className="mt-1 truncate text-xs capitalize text-muted-foreground">
          {soldOut ? <span className="font-semibold normal-case">{t.common.outOfStock}</span> : low ? <span className="font-semibold normal-case text-bougain">{fmt(t.product.lowStock, { count: product.stock })}</span> : (product.brand?.name ?? "\u00a0")}
        </p>
        <div className="mt-auto flex items-end justify-between gap-2 pt-2.5">
          <Price price={product.price} compareAtPrice={product.compareAtPrice} size="sm" className="min-w-0" />
          <div className="relative z-10 shrink-0">
            <AddToCartButton
              variant="icon"
              product={{ productId: product.id, slug: product.slug, name, price: product.price, imageKey: first?.key ?? null, maxQuantity: product.stock }}
            />
          </div>
        </div>
      </div>
    </article>
  );
}

/** 2 columns on phones, up to 4 (with filters) or 5 (full width) on large screens. */
export function ProductGrid({ products, priorityCount = 0, wide }: { products: ProductCardData[]; priorityCount?: number; wide?: boolean }) {
  return (
    <ul className={cn("grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 sm:gap-y-10 md:grid-cols-3 lg:grid-cols-4", wide && "2xl:grid-cols-5")}>
      {products.map((p, i) => (
        <li key={p.id}><ProductCard product={p} priority={i < priorityCount} /></li>
      ))}
    </ul>
  );
}

/** Horizontal scroller on phones and tablets; one shelf of 4 or 5 on desktop (or two rows when `max` is above 5). */
export function ProductRail({ products, max = 5 }: { products: ProductCardData[]; max?: number }) {
  return (
    <ul className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 scrollbar-none sm:-mx-6 sm:scroll-px-6 sm:gap-5 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-y-10 lg:overflow-visible lg:px-0 xl:grid-cols-5">
      {products.slice(0, Math.max(max, 8)).map((p, i) => (
        <li key={p.id} className={cn("w-[44%] shrink-0 snap-start sm:w-[30%] lg:w-auto", i >= 4 && max <= 5 && "lg:hidden", i === 4 && max <= 5 && "xl:block", i >= max && "xl:hidden")}>
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}

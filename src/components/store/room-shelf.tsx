import { ProductRail } from "@/components/store/product-card";
import { Link } from "@/i18n/client";
import { localName, type Locale } from "@/i18n/config";
import { fmt } from "@/i18n/fmt";
import type { Dictionary } from "@/i18n/dictionaries/fr";
import type { NavCategory, ProductCardData } from "@/server/queries/catalog";

/** One room of the house: its name, its categories with their counts, and a shelf mixing them. */
export function RoomShelf({ room, products, t, locale }: { room: NavCategory; products: ProductCardData[]; t: Dictionary; locale: Locale }) {
  const name = localName(locale, room);
  const id = `room-${room.slug}`;
  return (
    <section aria-labelledby={id} className="container-page border-t border-border py-8 first:border-t-0 sm:py-11">
      <div className="mb-5 grid gap-x-10 gap-y-3 lg:grid-cols-[17rem_minmax(0,1fr)] lg:items-end">
        <h2 id={id} className="text-2xl font-bold sm:text-[1.75rem]">
          <Link href={`/categorie/${room.slug}`} className="underline-offset-[6px] hover:underline">{name}</Link>
        </h2>
        <ul className="-mx-4 flex gap-x-5 overflow-x-auto px-4 scrollbar-none sm:mx-0 sm:flex-wrap sm:px-0 lg:justify-end">
          {room.children.map((c) => (
            <li key={c.id} className="shrink-0">
              <Link href={`/categorie/${c.slug}`} className="inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-foreground underline-offset-4 hover:text-bougain hover:underline">
                {localName(locale, c)} <span className="price text-xs text-muted-foreground">{c.count}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <ProductRail products={products} max={5} />
      <Link href={`/categorie/${room.slug}`} className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-bougain underline-offset-4 hover:underline">
        {fmt(t.home.roomAll, { name })}
      </Link>
    </section>
  );
}

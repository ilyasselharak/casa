import { StoreImage } from "@/components/shared/store-image";
import { CategoryIcon } from "@/components/shared/category-icon";
import { Link } from "@/i18n/client";
import { localName, type Locale } from "@/i18n/config";
import { plural } from "@/i18n/fmt";
import type { Dictionary } from "@/i18n/dictionaries/fr";
import { cn } from "@/lib/utils";
import type { NavCategory, RoomView } from "@/server/queries/catalog";

type StageItem = RoomView["stage"][number];

// Where things really stand in a house. Anything else goes on the floor.
const ON_WALL = new Set(["climatiseurs", "chauffe-eau-gaz", "chauffe-eau-electriques"]);
const ON_COUNTER = new Set([
  "televiseurs", "tv-32-pouces", "tv-43-pouces", "tv-50-pouces", "fours", "micro-ondes", "petrins-robots", "blenders-mixeurs", "grills-panini", "friteuses-sans-huile",
  "machines-a-cafe", "moulins-epices", "presse-agrumes", "cocottes-poeles", "machines-a-pates",
]);

function placeOf(item: StageItem) {
  const slug = item.categorySlug ?? "";
  if (ON_WALL.has(slug) && !/portable|mobile/i.test(item.name)) return "wall";
  return ON_COUNTER.has(slug) ? "counter" : "floor";
}

/** Window widths on a 6-column facade, floor by floor: 4+2, 2+4, 3+3. */
const SPANS = ["sm:col-span-4", "sm:col-span-2", "sm:col-span-2", "sm:col-span-4", "sm:col-span-3", "sm:col-span-3"];

function Standing({ item, locale, priority }: { item: StageItem; locale: Locale; priority: boolean }) {
  const place = placeOf(item);
  return (
    <span className={cn("relative flex h-full min-w-0 flex-1 flex-col", place === "wall" ? "pb-[22%]" : "pt-[7%]")}>
      {/* TV photos are wide, with empty space under the feet: bring them down onto the furniture. */}
      <span className={cn("relative block min-h-0 flex-1", /^(televiseurs|tv-)/.test(item.categorySlug ?? "") && "translate-y-[17%]")}>
        <StoreImage
          imageKey={item.imageKey}
          alt={localName(locale, item)}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 260px, (min-width: 640px) 30vw, 45vw"
          className={cn("cutout object-contain transition-transform duration-300 group-hover:scale-[1.04]", place === "wall" ? "object-center px-[6%]" : "origin-bottom object-bottom px-[4%]")}
        />
      </span>
      {place === "counter" ? <span className="h-[15%] shrink-0 border-t-4 border-facade bg-aubergine/85" aria-hidden /> : null}
    </span>
  );
}

/**
 * The home page hero: the store is a house, each lit window is a department (top-level category) with two of its
 * real products inside. Choose them in Admin → Produits ("mis en avant"); windows follow Admin → Catégories.
 */
export function House({ rooms, views, t, locale }: { rooms: NavCategory[]; views: RoomView[]; t: Dictionary; locale: Locale }) {
  const stages = new Map(views.map((v) => [v.id, v.stage]));
  return (
    <nav aria-label={t.home.roomsTitle}>
      {/* Stepped Art Deco crown */}
      <div aria-hidden className="mx-auto h-2.5 w-[26%] rounded-t-sm bg-facade sm:h-4" />
      <div aria-hidden className="mx-auto h-2.5 w-[58%] rounded-t-sm bg-facade sm:h-4" />
      <ul className="grid grid-cols-2 gap-x-2.5 gap-y-3 rounded-t-md bg-facade px-2.5 pb-4 pt-3 sm:grid-cols-6 sm:gap-x-4 sm:gap-y-4 sm:px-5 sm:pb-6 sm:pt-5">
        {rooms.slice(0, 6).map((room, i) => {
          const stage = stages.get(room.id) ?? [];
          const wide = [0, 3].includes(i);
          const name = localName(locale, room);
          return (
            <li key={room.id} className={SPANS[i]}>
              <Link href={`/categorie/${room.slug}`} className="group flex h-full flex-col focus-visible:outline-none">
                <span className={cn("lit relative flex h-32 shrink-0 gap-0 overflow-hidden border-[3px] border-aubergine group-focus-visible:ring-4 group-focus-visible:ring-white sm:h-36", i < 2 ? "rounded-t-[2rem]" : "rounded-t-md")}>
                  {stage.length ? (
                    stage.map((item, k) => (
                      // Narrow windows show one product on phones and small tablets, both when there is room.
                      <span key={item.id} className={cn("flex h-full min-w-0 flex-1", k === 1 && !wide && "max-xl:hidden")}>
                        <Standing item={item} locale={locale} priority={i < 2} />
                      </span>
                    ))
                  ) : (
                    <CategoryIcon name={room.icon} className="m-auto size-10 text-aubergine/60" />
                  )}
                  <span aria-hidden className="pointer-events-none absolute inset-0 animate-light-up bg-[#2a0c32] opacity-0" style={{ animationDelay: `${150 + i * 170}ms` }} />
                </span>
                {/* Window sill: wider than the window, carries the name of the room */}
                <span className="-mx-1 flex flex-1 items-baseline justify-between gap-2 rounded-b-sm bg-white px-2 py-1.5 text-aubergine transition-colors group-hover:bg-lamp sm:px-3 sm:py-2">
                  <span className="font-heading text-xs font-semibold leading-5 tracking-tight sm:text-sm xl:text-[15px]">{name}</span>
                  <span className="price shrink-0 text-xs">
                    <span aria-hidden>{room._count.products}</span>
                    <span className="sr-only">{plural(locale, room._count.products, t.home.categoryCount)}</span>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

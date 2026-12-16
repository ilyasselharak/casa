import { StoreImage } from "@/components/shared/store-image";
import { CategoryIcon } from "@/components/shared/category-icon";
import { Link } from "@/i18n/client";
import { fmt, plural } from "@/i18n/fmt";
import type { Dictionary } from "@/i18n/dictionaries/fr";
import type { Locale } from "@/i18n/config";

export type MegaCategory = {
  id: string;
  slug: string;
  label: string;
  icon: string | null;
  count: number;
  cover: { key: string; alt: string | null } | null;
  children: { id: string; slug: string; label: string; icon: string | null; count: number }[];
};

const panel =
  "invisible absolute inset-x-0 top-full z-50 border-t-4 border-lamp bg-popover opacity-0 shadow-lift transition-[opacity,visibility] duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100";

/** Desktop menu, CSS only (hover and keyboard focus-within). One entry per room; each opens on its categories. */
export function MegaMenu({ categories, t, locale }: { categories: MegaCategory[]; t: Dictionary; locale: Locale }) {
  return (
    <nav aria-label={t.header.categories} className="relative hidden border-t bg-card lg:block">
      <ul className="container-page flex h-12 items-stretch">
        {categories.map((c) => (
          <li key={c.id} className="group">
            <Link href={`/categorie/${c.slug}`} className="relative flex h-12 items-center whitespace-nowrap px-1.5 text-sm font-medium transition-colors group-first:ps-0 group-hover:text-bougain xl:px-4 xl:text-[15px]">
              {c.label}
            </Link>
            {c.children.length ? (
              <div className={panel}>
                <div className="container-page grid grid-cols-[minmax(0,1fr)_16rem] gap-12 py-8">
                  <div>
                    <ul className="grid grid-cols-2 gap-x-8 gap-y-1 xl:grid-cols-3">
                      {c.children.map((sub) => (
                        <li key={sub.id}>
                          <Link href={`/categorie/${sub.slug}`} className="flex min-h-12 items-center gap-3 rounded-md px-2 text-[15px] hover:bg-muted">
                            <CategoryIcon name={sub.icon} className="size-5 shrink-0 text-muted-foreground" />
                            <span className="flex-1">{sub.label}</span>
                            <span className="price text-sm text-muted-foreground">{sub.count}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link href={`/categorie/${c.slug}`} className="mt-4 inline-block px-2 text-sm font-semibold text-bougain underline-offset-4 hover:underline">
                      {fmt(t.header.viewCategory, { name: c.label })}
                    </Link>
                  </div>
                  {c.cover ? (
                    <Link href={`/categorie/${c.slug}`} className="block" tabIndex={-1} aria-hidden>
                      <span className="lit relative block aspect-[4/3] overflow-hidden rounded-t-[2rem]">
                        <StoreImage imageKey={c.cover.key} alt="" fill sizes="256px" className="cutout object-contain object-bottom px-6 pt-5" />
                      </span>
                      <span className="flex justify-between bg-aubergine px-3 py-2 text-sm text-white"><span className="font-semibold">{c.label}</span><span className="price">{plural(locale, c.count, t.home.categoryCount)}</span></span>
                    </Link>
                  ) : null}
                </div>
              </div>
            ) : null}
          </li>
        ))}
        <li className="ms-auto flex">
          <Link href="/promotions" className="flex h-12 items-center whitespace-nowrap px-1.5 text-sm font-semibold xl:px-4 xl:text-[15px] text-bougain hover:underline">{t.header.promotions}</Link>
        </li>
        <li className="flex">
          <Link href="/recherche" className="flex h-12 items-center whitespace-nowrap ps-1.5 text-sm xl:ps-4 xl:text-[15px] font-medium hover:underline">{t.header.allProducts}</Link>
        </li>
      </ul>
    </nav>
  );
}

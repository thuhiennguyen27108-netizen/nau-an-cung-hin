"use client";

import Link from "next/link";
import { useRef } from "react";
import type { Recipe } from "@/lib/types";
import { Icon } from "./Icon";
import { RecipeCard } from "./RecipeCard";

/** Hàng thẻ cuộn ngang (snap) dùng cho các mục Phổ biến / Nhanh / Tiết kiệm */
export function RecipeRow({ id, title, subtitle, recipes, moreHref }: { id: string; title: string; subtitle: string; recipes: Recipe[]; moreHref: string }) {
  const scroller = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => scroller.current?.scrollBy({ left: dir * scroller.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <section aria-labelledby={id} className="mx-auto max-w-7xl px-5 py-10">
      <div className="mb-5 flex flex-wrap items-end gap-3">
        <div className="mr-auto">
          <h2 id={id} className="font-display text-3xl font-bold leading-tight">{title}</h2>
          <p className="text-ink-soft">{subtitle}</p>
        </div>
        <Link href={moreHref} className="rounded-xl px-3 py-2 text-sm font-bold text-terra-dark hover:bg-terra/10">Xem tất cả</Link>
        <div className="hidden gap-2 sm:flex">
          <button type="button" onClick={() => scroll(-1)} className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-soft ring-1 ring-beige hover:bg-beige" aria-label="Cuộn sang trái"><Icon name="arrowLeft" /></button>
          <button type="button" onClick={() => scroll(1)} className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-soft ring-1 ring-beige hover:bg-beige" aria-label="Cuộn sang phải"><Icon name="arrowRight" /></button>
        </div>
      </div>
      <div
        ref={scroller}
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === "ArrowRight") scroll(1); if (e.key === "ArrowLeft") scroll(-1); }}
        className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:thin] focus:outline-none"
      >
        {recipes.map((r) => (
          <div key={r.slug} className="w-[78%] min-w-0 shrink-0 snap-start sm:w-[46%] lg:w-[31%] xl:w-[23.5%]">
            <RecipeCard recipe={r} />
          </div>
        ))}
      </div>
    </section>
  );
}

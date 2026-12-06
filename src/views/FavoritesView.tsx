"use client";

import Link from "next/link";
import { Icon } from "@/components/Icon";
import { RecipeCard } from "@/components/RecipeCard";
import { getRecipe } from "@/lib/recipes";
import { useHin } from "@/lib/store";
import type { Recipe } from "@/lib/types";

export function FavoritesView() {
  const { favorites } = useHin();
  const list = favorites.map(getRecipe).filter(Boolean) as Recipe[];

  return (
    <div className="mx-auto max-w-7xl px-5 pb-20 pt-28">
      <h1 className="font-display text-[clamp(2.2rem,5vw,3.2rem)] font-bold leading-tight">Món yêu thích</h1>
      <p className="mt-1 text-ink-soft">{list.length ? `${list.length} món đã lưu` : "Bấm biểu tượng trái tim trên thẻ món để lưu lại."}</p>
      {list.length ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((r) => <RecipeCard key={r.slug} recipe={r} />)}
        </div>
      ) : (
        <div className="mt-8 flex flex-col items-center rounded-4xl bg-white px-6 py-14 text-center shadow-soft ring-1 ring-beige">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-terra/15 text-terra"><Icon name="heart" className="h-8 w-8" /></span>
          <p className="mt-4 font-display text-2xl font-bold">Chưa có món nào</p>
          <p className="mt-1 max-w-sm text-ink-soft">Lưu những món cả nhà thích để lần sau khỏi phải tìm.</p>
          <Link href="/kham-pha" className="mt-6 rounded-2xl bg-terra px-5 py-3 font-bold text-white hover:bg-terra-dark">Khám phá món ăn</Link>
        </div>
      )}
    </div>
  );
}

"use client";

import Link from "next/link";
import { formatVND, totalMinutes } from "@/lib/recipes";
import { useHin } from "@/lib/store";
import type { Recipe, RecipeMatch } from "@/lib/types";
import { FoodImage } from "./FoodImage";
import { Icon } from "./Icon";

export function FavoriteButton({ slug, className = "" }: { slug: string; className?: string }) {
  const { favorites, toggleFavorite, toast } = useHin();
  const on = favorites.includes(slug);
  return (
    <button
      type="button"
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toast(toggleFavorite(slug) ? "Đã lưu vào Món yêu thích" : "Đã bỏ khỏi Món yêu thích"); }}
      aria-pressed={on}
      aria-label={on ? "Bỏ yêu thích" : "Lưu vào yêu thích"}
      className={`grid h-10 w-10 place-items-center rounded-full bg-cream/90 shadow-soft backdrop-blur transition hover:scale-105 ${on ? "text-terra" : "text-ink-soft"} ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
      </svg>
    </button>
  );
}

function MatchMeter({ percent }: { percent: number }) {
  const color = percent >= 100 ? "bg-olive" : percent >= 60 ? "bg-terra" : "bg-wood-light";
  return (
    <div className="flex items-center gap-2" title={`Khớp ${percent}% nguyên liệu`}>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-beige">
        <div className={`h-full rounded-full ${color} transition-[width] duration-700`} style={{ width: `${percent}%` }} />
      </div>
      <span className="w-11 text-right text-sm font-bold tabular-nums">{percent}%</span>
    </div>
  );
}

export function RecipeCard({ recipe, match, servings }: { recipe: Recipe; match?: RecipeMatch; servings?: number }) {
  const cost = match ? match.costForServings : servings ? Math.round((recipe.cost / recipe.servings) * servings / 1000) * 1000 : recipe.cost;
  const people = servings ?? recipe.servings;
  return (
    <Link
      href={`/cong-thuc/${recipe.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-beige/70 transition duration-300 hover:-translate-y-1 hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terra"
    >
      <div className="relative">
        <FoodImage src={recipe.image} alt={recipe.name} palette={recipe.palette} className="aspect-[4/3] w-full transition duration-500 group-hover:scale-[1.03]" />
        <FavoriteButton slug={recipe.slug} className="absolute right-3 top-3" />
        <span className="absolute bottom-3 left-3 rounded-full bg-cream/95 px-2.5 py-1 text-xs font-bold text-wood shadow-soft">{recipe.difficulty}</span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <h3 className="font-display text-xl font-bold leading-tight text-ink">{recipe.name}</h3>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-soft">
          <span className="flex items-center gap-1 whitespace-nowrap"><Icon name="clock" className="h-4 w-4 text-terra" />{totalMinutes(recipe)} phút</span>
          <span className="flex items-center gap-1 whitespace-nowrap" title={`Chi phí ước tính cho ${people} người`}><Icon name="wallet" className="h-4 w-4 text-terra" />~{formatVND(cost)}<span className="text-xs">/{people} người</span></span>
          {recipe.spice > 0 && <span className="flex items-center gap-1 whitespace-nowrap"><Icon name="flame" className="h-4 w-4 text-terra" />{recipe.spice === 2 ? "Cay" : "Cay nhẹ"}</span>}
        </div>
        {match && (
          <>
            <MatchMeter percent={match.percent} />
            <p className="min-h-10 text-sm leading-snug">
              {match.missing.length === 0 ? (
                <span className="flex items-center gap-1 font-semibold text-olive-dark"><Icon name="check" className="h-4 w-4" /> Đủ nguyên liệu rồi!</span>
              ) : (
                <><span className="font-semibold text-terra-dark">Thiếu: </span>{match.missing.map((m) => m.name).join(", ")}</>
              )}
            </p>
          </>
        )}
        {!match && <p className="line-clamp-2 text-sm text-ink-soft">{recipe.description}</p>}
        <span className="mt-auto flex items-center justify-center gap-2 rounded-2xl bg-terra/10 py-2.5 text-sm font-bold text-terra-dark transition group-hover:bg-terra group-hover:text-white">
          Xem công thức <Icon name="arrowRight" className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}

"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { Icon } from "@/components/Icon";
import { RecipeCard } from "@/components/RecipeCard";
import { normalize } from "@/lib/ingredients";
import { DIET_LABEL, RECIPES, REGION_LABEL, totalMinutes } from "@/lib/recipes";
import type { DietTag, Region, TimeBucket } from "@/lib/types";

type Sort = "pho-bien" | "nhanh" | "re";

export function ExploreView() {
  const params = useSearchParams();
  const [q, setQ] = useState("");
  const [region, setRegion] = useState<Region | "">("");
  const [time, setTime] = useState<TimeBucket | "">((params?.get("thoi-gian") as TimeBucket) || "");
  const [diet, setDiet] = useState<DietTag | "">("");
  const [noSpice, setNoSpice] = useState(false);
  const [sort, setSort] = useState<Sort>((params?.get("sap-xep") as Sort) || "pho-bien");

  const list = useMemo(() => {
    const nq = normalize(q);
    const out = RECIPES.filter((r) => {
      if (nq && !normalize(`${r.name} ${r.description} ${r.ingredients.map((i) => i.name).join(" ")}`).includes(nq)) return false;
      if (region && r.region !== region) return false;
      const t = totalMinutes(r);
      if (time === "duoi-15" && t > 15) return false;
      if (time === "15-30" && (t < 15 || t > 30)) return false;
      if (time === "tren-30" && t <= 30) return false;
      if (diet && !r.diet.includes(diet)) return false;
      if (noSpice && r.spice > 0) return false;
      return true;
    });
    return out.sort((a, b) =>
      sort === "nhanh" ? totalMinutes(a) - totalMinutes(b)
        : sort === "re" ? a.cost / a.servings - b.cost / b.servings
          : Number(!!b.popular) - Number(!!a.popular));
  }, [q, region, time, diet, noSpice, sort]);

  const active = [q, region, time, diet, noSpice].filter(Boolean).length;
  const reset = () => { setQ(""); setRegion(""); setTime(""); setDiet(""); setNoSpice(false); };

  const select = "h-11 rounded-xl border border-beige bg-white px-3 text-base font-semibold sm:text-sm";

  return (
    <div className="mx-auto max-w-7xl px-5 pb-20 pt-28">
      <h1 className="font-display text-[clamp(2.2rem,5vw,3.2rem)] font-bold leading-tight">Khám phá món ăn</h1>
      <p className="mt-1 text-ink-soft">{RECIPES.length} công thức mẫu – lọc theo vùng miền, thời gian, chế độ ăn.</p>

      <div className="sticky top-20 z-20 mt-6 rounded-3xl bg-cream/95 p-3 shadow-soft ring-1 ring-beige backdrop-blur">
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex h-11 min-w-[220px] flex-1 items-center gap-2 rounded-xl border border-beige bg-white px-3">
            <Icon name="search" className="h-5 w-5 text-ink-soft" />
            <span className="sr-only">Tìm món</span>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm tên món hoặc nguyên liệu…" className="min-w-0 flex-1 bg-transparent text-base outline-none" />
            {q && <button type="button" onClick={() => setQ("")} aria-label="Xoá từ khoá" className="grid h-8 w-8 place-items-center rounded-lg hover:bg-beige"><Icon name="x" className="h-4 w-4" /></button>}
          </label>
          <select aria-label="Vùng miền" value={region} onChange={(e) => setRegion(e.target.value as Region | "")} className={select}>
            <option value="">Mọi miền</option>
            {(Object.keys(REGION_LABEL) as Region[]).map((r) => <option key={r} value={r}>{REGION_LABEL[r]}</option>)}
          </select>
          <select aria-label="Thời gian" value={time} onChange={(e) => setTime(e.target.value as TimeBucket | "")} className={select}>
            <option value="">Mọi thời gian</option>
            <option value="duoi-15">Dưới 15 phút</option>
            <option value="15-30">15–30 phút</option>
            <option value="tren-30">Trên 30 phút</option>
          </select>
          <select aria-label="Chế độ ăn" value={diet} onChange={(e) => setDiet(e.target.value as DietTag | "")} className={select}>
            <option value="">Mọi chế độ ăn</option>
            {(Object.keys(DIET_LABEL) as DietTag[]).map((d) => <option key={d} value={d}>{DIET_LABEL[d]}</option>)}
          </select>
          <button type="button" aria-pressed={noSpice} onClick={() => setNoSpice((v) => !v)} className={`h-11 rounded-xl border px-3 text-sm font-semibold ${noSpice ? "border-terra bg-terra text-white" : "border-beige bg-white"}`}>Không cay</button>
          <select aria-label="Sắp xếp" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className={select}>
            <option value="pho-bien">Phổ biến</option>
            <option value="nhanh">Nhanh nhất</option>
            <option value="re">Tiết kiệm nhất</option>
          </select>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-3 text-sm">
        <span className="font-semibold">{list.length} món</span>
        {active > 0 && <button type="button" onClick={reset} className="font-semibold text-terra-dark hover:underline">Xoá {active} bộ lọc</button>}
      </div>

      {list.length ? (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((r) => <RecipeCard key={r.slug} recipe={r} />)}
        </div>
      ) : (
        <div className="mt-6 rounded-3xl bg-white p-10 text-center shadow-soft ring-1 ring-beige">
          <p className="font-display text-2xl font-bold">Không có món nào khớp</p>
          <p className="mt-1 text-ink-soft">Thử bỏ bớt bộ lọc xem sao.</p>
          <button type="button" onClick={reset} className="mt-4 rounded-2xl bg-terra px-5 py-3 font-bold text-white">Xoá bộ lọc</button>
        </div>
      )}
    </div>
  );
}

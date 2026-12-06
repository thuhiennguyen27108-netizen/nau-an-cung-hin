"use client";

import Link from "next/link";
import { useMemo } from "react";
import { FoodImage } from "@/components/FoodImage";
import { Icon } from "@/components/Icon";
import { formatVND, getRecipe, RECIPES } from "@/lib/recipes";
import { costForServings, matchRecipe } from "@/lib/recommend";
import { useHin, WEEK_DAYS } from "@/lib/store";
import type { MealSlot } from "@/lib/types";

const SLOTS: { key: MealSlot; label: string }[] = [
  { key: "trua", label: "Trưa" },
  { key: "toi", label: "Tối" },
];

export function MenuView() {
  const { menu, setMeal, clearMenu, ingredients, prefs, toast } = useHin();

  const planned = WEEK_DAYS.flatMap((d) => SLOTS.map((s) => menu[d]?.[s.key]).filter(Boolean) as string[]);
  const totalCost = planned.reduce((sum, slug) => sum + costForServings(getRecipe(slug)!, prefs.servings), 0);

  // Danh sách đi chợ: gộp nguyên liệu còn thiếu của mọi món trong tuần
  const shopping = useMemo(() => {
    const have = new Set(ingredients.map((i) => i.key));
    const map = new Map<string, { name: string; dishes: string[] }>();
    for (const slug of planned) {
      const r = getRecipe(slug);
      if (!r) continue;
      for (const m of matchRecipe(r, have, prefs).missing) {
        const e = map.get(m.key) ?? { name: m.name, dishes: [] };
        if (!e.dishes.includes(r.name)) e.dishes.push(r.name);
        map.set(m.key, e);
      }
    }
    return [...map.values()];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [planned.join(), ingredients, prefs]);

  const autoFill = () => {
    const pool = [...RECIPES].sort(() => Math.random() - 0.5);
    let k = 0;
    for (const d of WEEK_DAYS) for (const s of SLOTS) if (!menu[d]?.[s.key]) setMeal(d, s.key, pool[k++ % pool.length].slug);
    toast("Hìn đã điền các bữa còn trống");
  };

  return (
    <div className="mx-auto max-w-7xl px-5 pb-20 pt-28">
      <div className="flex flex-wrap items-end gap-3">
        <div className="mr-auto">
          <h1 className="font-display text-[clamp(2.2rem,5vw,3.2rem)] font-bold leading-tight">Thực đơn tuần này</h1>
          <p className="mt-1 text-ink-soft">{planned.length}/14 bữa đã lên món · ước tính ~{formatVND(totalCost)} cho {prefs.servings} người</p>
        </div>
        <button type="button" onClick={autoFill} className="flex h-11 items-center gap-2 rounded-xl bg-olive px-4 text-sm font-bold text-white hover:bg-olive-dark"><Icon name="bolt" className="h-4 w-4" /> Điền ngẫu nhiên bữa trống</button>
        {planned.length > 0 && <button type="button" onClick={clearMenu} className="flex h-11 items-center gap-2 rounded-xl px-3 text-sm font-semibold text-terra-dark hover:bg-terra/10"><Icon name="trash" className="h-4 w-4" /> Xoá thực đơn</button>}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {WEEK_DAYS.map((d) => (
            <section key={d} aria-label={d} className="rounded-3xl bg-white p-3 shadow-soft ring-1 ring-beige">
              <h2 className="px-1 font-display text-lg font-bold">{d}</h2>
              <div className="mt-2 space-y-2">
                {SLOTS.map((s) => {
                  const r = menu[d]?.[s.key] ? getRecipe(menu[d]![s.key]!) : undefined;
                  return (
                    <div key={s.key} className="rounded-2xl bg-cream p-2">
                      <p className="px-1 text-xs font-bold uppercase text-wood">{s.label}</p>
                      {r ? (
                        <div className="mt-1 flex items-center gap-2">
                          <FoodImage src={r.image} alt="" palette={r.palette} className="h-12 w-12 shrink-0 rounded-xl" />
                          <Link href={`/cong-thuc/${r.slug}`} className="min-w-0 flex-1 truncate text-sm font-semibold hover:text-terra-dark">{r.name}</Link>
                          <button type="button" onClick={() => setMeal(d, s.key, null)} aria-label={`Bỏ món ${s.label} ${d}`} className="grid h-9 w-9 shrink-0 place-items-center rounded-lg hover:bg-beige"><Icon name="x" className="h-4 w-4" /></button>
                        </div>
                      ) : (
                        <select aria-label={`Chọn món ${s.label} ${d}`} value="" onChange={(e) => e.target.value && setMeal(d, s.key, e.target.value)} className="mt-1 h-10 w-full rounded-xl border border-dashed border-beige bg-white px-2 text-base text-ink-soft sm:text-sm">
                          <option value="">+ Chọn món</option>
                          {RECIPES.map((x) => <option key={x.slug} value={x.slug}>{x.name}</option>)}
                        </select>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        <aside className="h-fit rounded-3xl bg-white p-5 shadow-soft ring-1 ring-beige xl:sticky xl:top-24">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold"><Icon name="cart" className="text-terra" /> Danh sách đi chợ</h2>
          {shopping.length ? (
            <ul className="mt-3 divide-y divide-beige">
              {shopping.map((s) => (
                <li key={s.name} className="py-2">
                  <p className="font-semibold">{s.name}</p>
                  <p className="text-xs text-ink-soft">{s.dishes.join(", ")}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-ink-soft">{planned.length ? "Tủ lạnh đã đủ cho các món đã chọn." : "Chọn món cho các bữa, Hìn sẽ gộp những thứ cần mua."}</p>
          )}
          <p className="mt-3 text-xs text-ink-soft">Đối chiếu với <Link href="/tu-lanh" className="underline">tủ lạnh của bạn</Link>.</p>
        </aside>
      </div>
    </div>
  );
}

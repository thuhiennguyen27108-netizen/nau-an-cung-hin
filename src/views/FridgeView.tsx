"use client";

import Link from "next/link";
import { useMemo } from "react";
import { Icon } from "@/components/Icon";
import { IngredientInput, IngredientTags } from "@/components/IngredientInput";
import { INGREDIENTS, PANTRY_KEYS } from "@/lib/ingredients";
import { recommend } from "@/lib/recommend";
import { useHin } from "@/lib/store";

const CATEGORIES = ["Thịt & cá", "Trứng & đậu", "Rau củ", "Gia vị & khác"] as const;

export function FridgeView() {
  const { ingredients, addIngredients, removeIngredient, clearIngredients, prefs, setExplored } = useHin();
  const have = new Set(ingredients.map((i) => i.key));
  const result = useMemo(() => recommend(ingredients.map((i) => i.key), prefs), [ingredients, prefs]);
  const ready = result.groups["nau-ngay"].length;

  return (
    <div className="mx-auto max-w-6xl px-5 pb-20 pt-28">
      <div className="flex flex-wrap items-end gap-4">
        <div className="mr-auto">
          <h1 className="font-display text-[clamp(2.2rem,5vw,3.2rem)] font-bold leading-tight">Tủ lạnh của tôi</h1>
          <p className="mt-1 text-ink-soft">Danh sách được lưu trên trình duyệt này, dùng lại cho mọi lần gợi ý.</p>
        </div>
        {ingredients.length > 0 && (
          <button type="button" onClick={clearIngredients} className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold text-terra-dark hover:bg-terra/10">
            <Icon name="trash" className="h-4 w-4" /> Xoá hết
          </button>
        )}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="space-y-6">
          <div className="rounded-3xl bg-white p-4 shadow-soft ring-1 ring-beige sm:p-5">
            <IngredientInput compact tone="page" />
            <div className="mt-4 min-h-12">
              {ingredients.length ? <IngredientTags /> : <p className="text-sm text-ink-soft">Tủ lạnh đang trống. Gõ ở trên hoặc chọn nhanh bên dưới.</p>}
            </div>
          </div>

          {CATEGORIES.map((cat) => (
            <section key={cat} aria-labelledby={`cat-${cat}`}>
              <h2 id={`cat-${cat}`} className="mb-2 font-display text-lg font-bold text-wood">{cat}</h2>
              <div className="flex flex-wrap gap-2">
                {INGREDIENTS.filter((i) => i.category === cat).map((i) => {
                  const on = have.has(i.key);
                  return (
                    <button key={i.key} type="button" aria-pressed={on}
                      onClick={() => (on ? removeIngredient(i.key) : addIngredients([i.label]))}
                      className={`flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-semibold transition ${on ? "border-olive bg-olive text-white" : "border-beige bg-white hover:border-olive"}`}>
                      {on && <Icon name="check" className="h-4 w-4" />}{i.label}
                      {PANTRY_KEYS.includes(i.key) && !on && <span className="text-[11px] font-normal text-ink-soft">gia vị</span>}
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        <aside className="h-fit rounded-4xl bg-wood p-6 text-cream lg:sticky lg:top-24">
          <Icon name="fridge" className="h-8 w-8 text-terra-light" />
          <p className="mt-3 font-display text-5xl font-extrabold tabular-nums">{ingredients.length}</p>
          <p className="text-cream/85">nguyên liệu trong tủ</p>
          <div className="mt-5 grid grid-cols-3 gap-2 text-center text-sm">
            <div className="rounded-2xl bg-cream/10 p-3"><p className="font-display text-2xl font-bold">{ready}</p>nấu ngay</div>
            <div className="rounded-2xl bg-cream/10 p-3"><p className="font-display text-2xl font-bold">{result.groups["thieu-it"].length}</p>thiếu ít</div>
            <div className="rounded-2xl bg-cream/10 p-3"><p className="font-display text-2xl font-bold">{result.groups["can-mua"].length}</p>cần mua</div>
          </div>
          {ingredients.length ? (
            <Link href="/#goi-y" onClick={() => setExplored(true)} className="mt-6 flex h-14 items-center justify-center gap-2 rounded-2xl bg-terra text-lg font-bold text-white hover:bg-terra-dark">
              Xem món gợi ý <Icon name="arrowRight" />
            </Link>
          ) : (
            <p className="mt-6 rounded-2xl bg-cream/10 p-3 text-sm">Thêm nguyên liệu để Hìn bắt đầu gợi ý.</p>
          )}
          <p className="mt-3 text-xs text-cream/60">Gia vị cơ bản (mắm, muối, đường, dầu, hành, tỏi) được coi là có sẵn – đổi trong phần Tùy chỉnh khẩu vị.</p>
        </aside>
      </div>
    </div>
  );
}

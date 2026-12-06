"use client";

import { useState, type ReactNode } from "react";
import { ALLERGEN_OPTIONS, resolveIngredient } from "@/lib/ingredients";
import { DIET_LABEL } from "@/lib/recipes";
import { DEFAULT_PREFS } from "@/lib/recommend";
import { useHin } from "@/lib/store";
import type { DietTag, Preferences } from "@/lib/types";
import { Icon } from "./Icon";

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`min-h-10 rounded-full border px-3.5 py-1.5 text-sm font-semibold transition ${active ? "border-terra bg-terra text-white shadow-soft" : "border-beige bg-white text-ink hover:border-terra/60"}`}
    >
      {children}
    </button>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-sm font-bold text-wood">{label}</legend>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

const BUDGETS = [0, 50000, 100000, 200000];

export function PreferencePanel({ defaultOpen = false }: { defaultOpen?: boolean }) {
  const { prefs, setPrefs, resetPrefs } = useHin();
  const [open, setOpen] = useState(defaultOpen);
  const [avoidText, setAvoidText] = useState("");

  const changed = (Object.keys(DEFAULT_PREFS) as (keyof Preferences)[]).filter(
    (k) => JSON.stringify(prefs[k]) !== JSON.stringify(DEFAULT_PREFS[k]),
  ).length;

  const toggleDiet = (d: DietTag) => setPrefs({ diet: prefs.diet.includes(d) ? prefs.diet.filter((x) => x !== d) : [...prefs.diet, d] });
  const toggleAvoid = (k: string) => setPrefs({ avoid: prefs.avoid.includes(k) ? prefs.avoid.filter((x) => x !== k) : [...prefs.avoid, k] });
  const addAvoid = () => {
    const r = resolveIngredient(avoidText);
    if (r.key && !prefs.avoid.includes(r.key)) setPrefs({ avoid: [...prefs.avoid, r.key] });
    setAvoidText("");
  };
  const customAvoid = prefs.avoid.filter((a) => !ALLERGEN_OPTIONS.some((o) => o.key === a));

  return (
    <div className="rounded-3xl bg-white/95 shadow-soft ring-1 ring-beige">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full items-center gap-3 rounded-3xl px-5 py-4 text-left">
        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-olive-light text-olive-dark"><Icon name="sliders" /></span>
        <span className="flex-1">
          <span className="block font-display text-lg font-bold">Tùy chỉnh khẩu vị</span>
          <span className="block text-sm text-ink-soft">Không bắt buộc – bỏ qua là Hìn gợi ý tất cả{changed > 0 && ` · đang dùng ${changed} tùy chọn`}</span>
        </span>
        <Icon name="arrowRight" className={`h-5 w-5 transition ${open ? "rotate-90" : ""}`} />
      </button>

      {open && (
        <div className="grid animate-fade-up gap-6 border-t border-beige px-5 pb-6 pt-5 md:grid-cols-2">
          <Field label="Khẩu vị vùng miền">
            {([["tat-ca", "Tất cả"], ["bac", "Miền Bắc"], ["trung", "Miền Trung"], ["nam", "Miền Nam"]] as const).map(([v, l]) => (
              <Chip key={v} active={prefs.region === v} onClick={() => setPrefs({ region: v })}>{l}</Chip>
            ))}
          </Field>
          <Field label="Độ cay">
            {([["tat-ca", "Sao cũng được"], [0, "Không cay"], [1, "Cay nhẹ"], [2, "Cay"]] as const).map(([v, l]) => (
              <Chip key={String(v)} active={prefs.spice === v} onClick={() => setPrefs({ spice: v })}>{l}</Chip>
            ))}
          </Field>
          <Field label="Thời gian nấu">
            {([["tat-ca", "Không gấp"], ["duoi-15", "Dưới 15 phút"], ["15-30", "15–30 phút"], ["tren-30", "Trên 30 phút"]] as const).map(([v, l]) => (
              <Chip key={v} active={prefs.time === v} onClick={() => setPrefs({ time: v })}>{l}</Chip>
            ))}
          </Field>
          <Field label="Ngân sách mỗi bữa">
            {BUDGETS.map((b) => (
              <Chip key={b} active={prefs.budget === b} onClick={() => setPrefs({ budget: b })}>{b === 0 ? "Thoải mái" : `≤ ${b / 1000}k`}</Chip>
            ))}
          </Field>
          <Field label="Số người ăn">
            <div className="flex items-center gap-1 rounded-full border border-beige bg-white p-1">
              <button type="button" onClick={() => setPrefs({ servings: Math.max(1, prefs.servings - 1) })} className="grid h-9 w-9 place-items-center rounded-full text-lg font-bold hover:bg-beige" aria-label="Bớt một người">−</button>
              <output className="w-16 text-center font-bold tabular-nums" aria-live="polite">{prefs.servings} người</output>
              <button type="button" onClick={() => setPrefs({ servings: Math.min(12, prefs.servings + 1) })} className="grid h-9 w-9 place-items-center rounded-full text-lg font-bold hover:bg-beige" aria-label="Thêm một người">+</button>
            </div>
            <label className="ml-1 flex min-h-10 cursor-pointer items-center gap-2 text-sm">
              <input type="checkbox" checked={prefs.pantryReady} onChange={(e) => setPrefs({ pantryReady: e.target.checked })} className="h-5 w-5 accent-olive" />
              Bếp có sẵn gia vị cơ bản
            </label>
          </Field>
          <Field label="Chế độ ăn">
            {(Object.keys(DIET_LABEL) as DietTag[]).map((d) => (
              <Chip key={d} active={prefs.diet.includes(d)} onClick={() => toggleDiet(d)}>{DIET_LABEL[d]}</Chip>
            ))}
          </Field>
          <div className="md:col-span-2">
            <Field label="Dị ứng / không ăn">
              {ALLERGEN_OPTIONS.map((o) => (
                <Chip key={o.key} active={prefs.avoid.includes(o.key)} onClick={() => toggleAvoid(o.key)}>{o.label}</Chip>
              ))}
              {customAvoid.map((a) => (
                <Chip key={a} active onClick={() => toggleAvoid(a)}>{resolveIngredient(a.replace(/-/g, " ")).label} ✕</Chip>
              ))}
              <form onSubmit={(e) => { e.preventDefault(); addAvoid(); }} className="flex items-center gap-1 rounded-full border border-beige bg-white pl-3 pr-1">
                <label htmlFor="avoid-input" className="sr-only">Thêm nguyên liệu cần tránh</label>
                <input id="avoid-input" value={avoidText} onChange={(e) => setAvoidText(e.target.value)} placeholder="Thêm thứ khác…" className="h-9 w-32 bg-transparent text-base outline-none sm:text-sm" />
                <button type="submit" disabled={!avoidText.trim()} className="grid h-8 w-8 place-items-center rounded-full bg-beige disabled:opacity-40" aria-label="Thêm vào danh sách tránh"><Icon name="plus" className="h-4 w-4" /></button>
              </form>
            </Field>
          </div>
          {changed > 0 && (
            <button type="button" onClick={resetPrefs} className="flex items-center gap-2 justify-self-start text-sm font-semibold text-terra-dark hover:underline md:col-span-2">
              <Icon name="refresh" className="h-4 w-4" /> Đặt lại tất cả tùy chọn
            </button>
          )}
        </div>
      )}
    </div>
  );
}

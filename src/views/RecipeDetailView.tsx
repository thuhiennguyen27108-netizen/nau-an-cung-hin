"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";
import { CookingMode } from "@/components/CookingMode";
import { FoodImage } from "@/components/FoodImage";
import { Icon, type IconName } from "@/components/Icon";
import { FavoriteButton, RecipeCard } from "@/components/RecipeCard";
import { ingredientLabel } from "@/lib/ingredients";
import { DIET_LABEL, formatVND, getRecipe, RECIPES, REGION_LABEL, SPICE_LABEL, totalMinutes, videoLinks } from "@/lib/recipes";
import { matchRecipe } from "@/lib/recommend";
import { useHin, WEEK_DAYS } from "@/lib/store";
import type { MealSlot } from "@/lib/types";

function Stat({ icon, label, value }: { icon: IconName; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 ring-1 ring-beige">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-terra/15 text-terra-dark"><Icon name={icon} /></span>
      <div className="min-w-0">
        <p className="text-xs text-ink-soft">{label}</p>
        <p className="whitespace-nowrap font-bold">{value}</p>
      </div>
    </div>
  );
}

function AddToMenu({ slug }: { slug: string }) {
  const { setMeal, toast } = useHin();
  const [day, setDay] = useState(WEEK_DAYS[0]);
  const [slot, setSlot] = useState<MealSlot>("toi");
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-white p-3 ring-1 ring-beige">
      <Icon name="calendar" className="h-5 w-5 text-olive-dark" />
      <span className="text-sm font-semibold">Thêm vào thực đơn:</span>
      <select aria-label="Ngày" value={day} onChange={(e) => setDay(e.target.value)} className="h-10 rounded-xl border border-beige bg-cream px-2 text-base sm:text-sm">
        {WEEK_DAYS.map((d) => <option key={d}>{d}</option>)}
      </select>
      <select aria-label="Bữa" value={slot} onChange={(e) => setSlot(e.target.value as MealSlot)} className="h-10 rounded-xl border border-beige bg-cream px-2 text-base sm:text-sm">
        <option value="trua">Bữa trưa</option>
        <option value="toi">Bữa tối</option>
      </select>
      <button type="button" onClick={() => { setMeal(day, slot, slug); toast(`Đã xếp vào ${slot === "trua" ? "bữa trưa" : "bữa tối"} ${day}`); }} className="h-10 rounded-xl bg-olive px-4 text-sm font-bold text-white hover:bg-olive-dark">Thêm</button>
    </div>
  );
}

export function RecipeDetailView() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";
  const recipe = getRecipe(slug);
  const { ingredients, prefs, addIngredients, toast } = useHin();
  const [cooking, setCooking] = useState(false);

  const match = useMemo(() => recipe && matchRecipe(recipe, new Set(ingredients.map((i) => i.key)), prefs), [recipe, ingredients, prefs]);

  if (!recipe || !match) {
    return (
      <div className="mx-auto max-w-xl px-5 pb-24 pt-36 text-center">
        <h1 className="font-display text-4xl font-bold">Không tìm thấy công thức</h1>
        <p className="mt-2 text-ink-soft">Món này có thể đã bị đổi tên hoặc chưa có trong dữ liệu mẫu.</p>
        <Link href="/kham-pha" className="mt-6 inline-block rounded-2xl bg-terra px-5 py-3 font-bold text-white">Xem các món khác</Link>
      </div>
    );
  }

  const missingKeys = new Set(match.missing.map((m) => m.key));
  const haveKeys = new Set(ingredients.map((i) => i.key));
  const related = RECIPES.filter((r) => r.slug !== recipe.slug && (r.region === recipe.region || r.ingredients.some((i) => !i.pantry && recipe.ingredients.some((j) => j.key === i.key)))).slice(0, 4);
  const hasPantryInfo = ingredients.length > 0;

  return (
    <article className="pb-20">
      <header className="relative isolate overflow-hidden bg-ink pb-10 pt-24 text-cream">
        <div className="absolute inset-0 -z-10 opacity-60">
          <FoodImage src={recipe.image} alt={recipe.name} palette={recipe.palette} className="h-full w-full" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
        <div className="mx-auto max-w-6xl px-5">
          <Link href="/kham-pha" className="inline-flex items-center gap-1 rounded-xl py-2 pr-3 text-sm font-semibold text-cream/85 hover:text-white">
            <Icon name="arrowLeft" className="h-4 w-4" /> Tất cả món
          </Link>
          <div className="mt-24 flex flex-wrap items-end gap-4 sm:mt-36">
            <div className="mr-auto max-w-2xl">
              <div className="flex flex-wrap gap-2 text-xs font-bold">
                <span className="rounded-full bg-cream/20 px-2.5 py-1 backdrop-blur">{REGION_LABEL[recipe.region]}</span>
                <span className="rounded-full bg-cream/20 px-2.5 py-1 backdrop-blur">{SPICE_LABEL[recipe.spice]}</span>
                {recipe.diet.map((d) => <span key={d} className="rounded-full bg-olive/80 px-2.5 py-1">{DIET_LABEL[d]}</span>)}
              </div>
              <h1 className="mt-3 font-display text-[clamp(2.4rem,6vw,4rem)] font-extrabold leading-[1.02]">{recipe.name}</h1>
              <p className="mt-3 text-lg text-cream/90">{recipe.description}</p>
            </div>
            <FavoriteButton slug={recipe.slug} className="h-12 w-12" />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5">
        <div className="-mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          <Stat icon="clock" label="Sơ chế" value={`${recipe.prepMinutes} phút`} />
          <Stat icon="flame" label="Nấu" value={`${recipe.cookMinutes} phút`} />
          <Stat icon="chef" label="Độ khó" value={recipe.difficulty} />
          <Stat icon="users" label="Khẩu phần" value={`${recipe.servings} người`} />
          <Stat icon="wallet" label="Chi phí ước tính" value={`~${formatVND(recipe.cost)}`} />
          <Stat icon="check" label="Bạn đã có" value={hasPantryInfo ? `${match.percent}%` : "—"} />
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => setCooking(true)} className="flex h-14 items-center gap-2 rounded-2xl bg-terra px-6 text-lg font-bold text-white shadow-lift transition hover:-translate-y-0.5 hover:bg-terra-dark">
            <Icon name="chef" /> Bắt đầu nấu cùng Hìn
          </button>
          <AddToMenu slug={recipe.slug} />
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
          <aside>
            <h2 className="font-display text-2xl font-bold">Nguyên liệu</h2>
            {!hasPantryInfo && (
              <p className="mt-2 rounded-2xl bg-beige/60 p-3 text-sm">Nhập nguyên liệu ở <Link href="/tu-lanh" className="font-bold text-terra-dark underline">Tủ lạnh của tôi</Link> để Hìn đánh dấu thứ bạn đã có.</p>
            )}
            <ul className="mt-4 divide-y divide-beige rounded-3xl bg-white px-4 ring-1 ring-beige">
              {recipe.ingredients.map((ing) => {
                const status = !hasPantryInfo ? "none" : ing.optional ? (haveKeys.has(ing.key) ? "have" : "none") : missingKeys.has(ing.key) ? "missing" : "have";
                const missing = status === "missing";
                return (
                  <li key={ing.key + ing.name} className="flex items-center gap-3 py-3">
                    <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${status === "none" ? "bg-beige" : missing ? "bg-terra/20 text-terra-dark" : "bg-olive text-white"}`}>
                      {status !== "none" && <Icon name={missing ? "plus" : "check"} className="h-3.5 w-3.5" strokeWidth={2.6} />}
                    </span>
                    <span className="min-w-0 flex-1">
                      {ing.name}
                      {ing.pantry && <span className="ml-1 text-xs text-ink-soft">(gia vị)</span>}
                      {ing.optional && <span className="ml-1 text-xs text-ink-soft">(tùy chọn)</span>}
                    </span>
                    <span className="whitespace-nowrap text-sm font-semibold">{ing.qty}</span>
                    {missing && (
                      <button type="button" onClick={() => { addIngredients([ingredientLabel(ing.key)]); toast(`Đã thêm ${ingredientLabel(ing.key)} vào tủ lạnh`); }} className="whitespace-nowrap rounded-lg px-2 py-1 text-xs font-bold text-olive-dark ring-1 ring-olive/40 hover:bg-olive-light">Có rồi</button>
                    )}
                  </li>
                );
              })}
            </ul>
            {hasPantryInfo && match.missing.length > 0 && (
              <div className="mt-4 rounded-3xl bg-terra-light/60 p-4">
                <p className="flex items-center gap-2 font-bold text-terra-dark"><Icon name="cart" className="h-5 w-5" /> Cần mua thêm ({match.missing.length})</p>
                <p className="mt-1 text-sm">{match.missing.map((m) => `${m.name} – ${m.qty}`).join(" · ")}</p>
              </div>
            )}
          </aside>

          <div>
            <h2 className="font-display text-2xl font-bold">Cách làm</h2>
            <ol className="mt-4 space-y-4">
              {recipe.steps.map((s, k) => (
                <li key={k} className="flex gap-4 rounded-3xl bg-white p-4 ring-1 ring-beige">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-wood font-display text-lg font-bold text-cream">{k + 1}</span>
                  <div>
                    <p className="text-[17px] leading-relaxed">{s.text}</p>
                    {s.timer && <p className="mt-1 flex items-center gap-1 text-sm text-ink-soft"><Icon name="clock" className="h-4 w-4" /> khoảng {s.timer >= 60 ? `${Math.round(s.timer / 60)} phút` : `${s.timer} giây`}</p>}
                  </div>
                </li>
              ))}
            </ol>

            <h2 className="mt-10 font-display text-2xl font-bold">Mẹo từ Hìn</h2>
            <ul className="mt-3 space-y-2">
              {recipe.tips.map((t) => (
                <li key={t} className="flex gap-3 rounded-2xl bg-olive-light/70 p-4">
                  <Icon name="lightbulb" className="h-5 w-5 shrink-0 text-olive-dark" /> <span>{t}</span>
                </li>
              ))}
            </ul>

            <h2 className="mt-10 font-display text-2xl font-bold">Video tham khảo</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {videoLinks(recipe).map((v) => (
                <li key={v.url}>
                  <a href={v.url} target="_blank" rel="noreferrer" className="flex h-full items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-beige transition hover:ring-terra">
                    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white ${v.source === "YouTube" ? "bg-[#D93025]" : "bg-ink"}`}><Icon name="play" className="h-4 w-4" /></span>
                    <span className="min-w-0 flex-1 text-sm font-semibold">{v.label}</span>
                    <Icon name="external" className="h-4 w-4 text-ink-soft" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-ink-soft">Liên kết mở trang tìm kiếm video theo tên món.</p>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-16" aria-labelledby="mon-lien-quan">
            <h2 id="mon-lien-quan" className="font-display text-2xl font-bold">Có thể bạn cũng thích</h2>
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => <RecipeCard key={r.slug} recipe={r} />)}
            </div>
          </section>
        )}
      </div>

      {cooking && <CookingMode recipe={recipe} onClose={() => setCooking(false)} />}
      <span className="sr-only">{totalMinutes(recipe)} phút tổng cộng</span>
    </article>
  );
}

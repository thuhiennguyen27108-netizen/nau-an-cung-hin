"use client";

import { GROUP_META, type Recommendation } from "@/lib/recommend";
import type { MatchGroup } from "@/lib/types";
import { Icon, type IconName } from "./Icon";
import { RecipeCard } from "./RecipeCard";

const GROUP_STYLE: Record<MatchGroup, { icon: IconName; badge: string }> = {
  "nau-ngay": { icon: "check", badge: "bg-olive text-white" },
  "thieu-it": { icon: "alert", badge: "bg-terra text-white" },
  "can-mua": { icon: "cart", badge: "bg-wood text-white" },
};

export function RecommendationResults({ result, servings, onReset }: { result: Recommendation; servings: number; onReset: () => void }) {
  if (result.total === 0) {
    return (
      <div className="rounded-3xl bg-white p-8 text-center shadow-soft ring-1 ring-beige">
        <p className="font-display text-2xl font-bold">Hìn chưa tìm ra món hợp</p>
        <p className="mx-auto mt-2 max-w-md text-ink-soft">
          {result.filteredOut > 0
            ? `Có ${result.filteredOut} món dùng được nguyên liệu của bạn nhưng bị bộ lọc khẩu vị loại ra. Thử nới ngân sách, thời gian hoặc độ cay nhé.`
            : "Dữ liệu mẫu của Hìn chưa có món nào dùng các nguyên liệu này. Thử thêm trứng, cà chua, thịt heo hoặc rau muống."}
        </p>
        {result.filteredOut > 0 && (
          <button type="button" onClick={onReset} className="mt-5 rounded-2xl bg-terra px-5 py-3 font-bold text-white hover:bg-terra-dark">Bỏ bộ lọc và xem lại</button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {(Object.keys(GROUP_META) as MatchGroup[]).map((g, gi) => {
        const items = result.groups[g];
        const meta = GROUP_META[g];
        return (
          <section key={g} aria-labelledby={`nhom-${g}`} className="animate-fade-up" style={{ animationDelay: `${gi * 80}ms` }}>
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className={`grid h-9 w-9 place-items-center rounded-xl ${GROUP_STYLE[g].badge}`}><Icon name={GROUP_STYLE[g].icon} className="h-5 w-5" /></span>
              <h3 id={`nhom-${g}`} className="font-display text-2xl font-bold">{gi + 1}. {meta.title}</h3>
              <span className="rounded-full bg-beige px-2.5 py-0.5 text-sm font-bold">{items.length} món</span>
              <span className="text-sm text-ink-soft">{meta.hint}</span>
            </div>
            {items.length ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {items.map((m) => <RecipeCard key={m.recipe.slug} recipe={m.recipe} match={m} servings={servings} />)}
              </div>
            ) : (
              <p className="rounded-2xl border border-dashed border-beige bg-white/60 px-4 py-5 text-sm text-ink-soft">Chưa có món nào ở nhóm này.</p>
            )}
          </section>
        );
      })}
    </div>
  );
}

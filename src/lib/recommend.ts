import { normalize, PANTRY_KEYS } from "./ingredients";
import { RECIPES, totalMinutes } from "./recipes";
import type { MatchGroup, Preferences, Recipe, RecipeMatch } from "./types";

// Bộ gợi ý dựa trên QUY TẮC (khớp nguyên liệu + bộ lọc), chạy với dữ liệu mẫu.
// Đây là chỗ thay bằng lời gọi /api/recommend khi kết nối AI thật.

export const DEFAULT_PREFS: Preferences = {
  region: "tat-ca",
  spice: "tat-ca",
  time: "tat-ca",
  budget: 0,
  servings: 2,
  diet: [],
  avoid: [],
  pantryReady: true,
};

export function costForServings(r: Recipe, servings: number): number {
  return Math.round((r.cost / r.servings) * servings / 1000) * 1000;
}

export function passesFilters(r: Recipe, p: Preferences): boolean {
  if (p.region !== "tat-ca" && r.region !== p.region) return false;
  if (p.spice !== "tat-ca" && r.spice > p.spice) return false;
  const t = totalMinutes(r);
  if (p.time === "duoi-15" && t > 15) return false;
  if (p.time === "15-30" && (t < 15 || t > 30)) return false;
  if (p.time === "tren-30" && t <= 30) return false;
  if (p.budget > 0 && costForServings(r, p.servings) > p.budget) return false;
  if (p.diet.some((d) => !r.diet.includes(d))) return false;
  if (p.avoid.length) {
    const blocked = new Set(p.avoid);
    if (r.allergens.some((a) => blocked.has(a))) return false;
    if (r.ingredients.some((i) => blocked.has(i.key))) return false;
    // Nguyên liệu tránh do người dùng gõ tự do
    const names = normalize(r.ingredients.map((i) => i.name).join(" "));
    if (p.avoid.some((a) => a.length > 2 && names.includes(a.replace(/-/g, " ")))) return false;
  }
  return true;
}

export function matchRecipe(r: Recipe, have: Set<string>, p: Preferences): RecipeMatch {
  const pantry = new Set(p.pantryReady ? PANTRY_KEYS : []);
  const counted = r.ingredients.filter((i) => !i.optional && !(i.pantry && pantry.has(i.key)));
  const ok = (key: string) => have.has(key) || pantry.has(key) ||
    // "thịt heo" cũng dùng được cho món cần thịt băm
    (key === "thit-bam" && have.has("thit-heo"));
  const haveList = counted.filter((i) => ok(i.key));
  const missing = counted.filter((i) => !ok(i.key));
  const percent = counted.length ? Math.round((haveList.length / counted.length) * 100) : 100;
  const group: MatchGroup = missing.length === 0 ? "nau-ngay" : missing.length <= 2 ? "thieu-it" : "can-mua";
  return { recipe: r, percent, have: haveList, missing, group, costForServings: costForServings(r, p.servings) };
}

export interface Recommendation {
  groups: Record<MatchGroup, RecipeMatch[]>;
  total: number;
  filteredOut: number;
}

/** Gợi ý món: chỉ giữ món dùng được ít nhất một nguyên liệu người dùng có */
export function recommend(ingredientKeys: string[], p: Preferences, pool: Recipe[] = RECIPES): Recommendation {
  const have = new Set(ingredientKeys);
  const groups: Record<MatchGroup, RecipeMatch[]> = { "nau-ngay": [], "thieu-it": [], "can-mua": [] };
  let filteredOut = 0;
  let total = 0;
  for (const r of pool) {
    const usesSomething = r.ingredients.some((i) => have.has(i.key) || (i.key === "thit-bam" && have.has("thit-heo")));
    if (!usesSomething) continue;
    if (!passesFilters(r, p)) { filteredOut++; continue; }
    const m = matchRecipe(r, have, p);
    groups[m.group].push(m);
    total++;
  }
  for (const g of Object.values(groups)) {
    g.sort((a, b) => b.percent - a.percent || totalMinutes(a.recipe) - totalMinutes(b.recipe));
  }
  return { groups, total, filteredOut };
}

export const GROUP_META: Record<MatchGroup, { title: string; hint: string }> = {
  "nau-ngay": { title: "Có thể nấu ngay", hint: "Đủ nguyên liệu, vào bếp thôi" },
  "thieu-it": { title: "Thiếu một vài nguyên liệu", hint: "Chỉ cần thêm 1–2 thứ" },
  "can-mua": { title: "Cần mua thêm nguyên liệu", hint: "Ghé chợ một chút là xong" },
};

import { NextResponse } from "next/server";
import { DEFAULT_PREFS, recommend } from "@/lib/recommend";
import type { Preferences } from "@/lib/types";

/**
 * POST /api/recommend  { ingredients: string[], prefs?: Partial<Preferences> }
 *
 * Hiện tại: chạy bộ gợi ý theo QUY TẮC trên dữ liệu mẫu (giống phía client) và trả về
 * `engine: "rules-sample-data"` để giao diện không bao giờ nhầm là AI.
 *
 * Khi kết nối AI: đọc process.env.AI_API_KEY TẠI ĐÂY (server), gọi mô hình để xếp hạng
 * / sinh công thức, rồi trả về cùng cấu trúc với `engine: "ai"`. Không bao giờ đưa khóa ra client.
 */
export async function POST(req: Request) {
  let body: { ingredients?: unknown; prefs?: Partial<Preferences> };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Body phải là JSON" }, { status: 400 });
  }
  if (!Array.isArray(body.ingredients) || !body.ingredients.every((x) => typeof x === "string")) {
    return NextResponse.json({ error: "`ingredients` phải là mảng khóa nguyên liệu" }, { status: 400 });
  }
  const prefs: Preferences = { ...DEFAULT_PREFS, ...body.prefs };
  const result = recommend(body.ingredients as string[], prefs);
  return NextResponse.json({
    engine: "rules-sample-data",
    total: result.total,
    filteredOut: result.filteredOut,
    groups: Object.fromEntries(
      Object.entries(result.groups).map(([g, items]) => [g, items.map((m) => ({
        slug: m.recipe.slug, name: m.recipe.name, percent: m.percent,
        missing: m.missing.map((x) => x.name), cost: m.costForServings,
      }))]),
    ),
  });
}

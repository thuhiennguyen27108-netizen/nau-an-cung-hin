"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef } from "react";
import { Hero } from "@/components/Hero";
import { Icon, type IconName } from "@/components/Icon";
import { PreferencePanel } from "@/components/PreferencePanel";
import { RecipeRow } from "@/components/RecipeRow";
import { RecommendationResults } from "@/components/RecommendationResults";
import { RECIPES, totalMinutes } from "@/lib/recipes";
import { recommend } from "@/lib/recommend";
import { useHin } from "@/lib/store";

const HOW: { icon: IconName; title: string; text: string }[] = [
  { icon: "fridge", title: "Khai báo tủ lạnh", text: "Gõ hoặc nói những gì đang có – trứng, cà chua, ít thịt… Hìn hiểu cả “thịt lợn” lẫn “thịt heo”." },
  { icon: "sliders", title: "Chọn khẩu vị", text: "Miền nào, cay không, bao nhiêu phút, ngân sách bao nhiêu. Không thích thì bỏ qua." },
  { icon: "bowl", title: "Nhận gợi ý món", text: "Món nấu được ngay xếp trước, món thiếu 1–2 thứ xếp sau, kèm danh sách cần mua." },
  { icon: "chef", title: "Nấu cùng Hìn", text: "Chế độ nấu chữ to, từng bước một, có bấm giờ – đặt điện thoại lên kệ là theo được." },
];

export function HomeView() {
  const { ingredients, prefs, explored, setExplored, resetPrefs, ready } = useHin();
  const resultsRef = useRef<HTMLDivElement>(null);

  const result = useMemo(() => recommend(ingredients.map((i) => i.key), prefs), [ingredients, prefs]);

  const explore = () => {
    if (!ingredients.length) return;
    setExplored(true);
    requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  // Đến từ trang Tủ lạnh với #goi-y → hiện kết quả luôn
  useEffect(() => {
    if (ready && typeof window !== "undefined" && window.location.hash === "#goi-y" && ingredients.length) {
      setExplored(true);
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth" }), 80);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  const popular = RECIPES.filter((r) => r.popular);
  const quick = [...RECIPES].filter((r) => totalMinutes(r) <= 20).sort((a, b) => totalMinutes(a) - totalMinutes(b));
  const cheap = [...RECIPES].sort((a, b) => a.cost / a.servings - b.cost / b.servings).slice(0, 8);

  return (
    <>
      <Hero onExplore={explore} />

      {/* C. Cá nhân hoá – nằm ngay dưới ô nhập, không bắt buộc */}
      <section aria-label="Tùy chỉnh khẩu vị" className="relative z-10 mx-auto -mt-10 max-w-7xl px-5">
        <PreferencePanel />
      </section>

      {/* D. Kết quả gợi ý */}
      <section id="goi-y" ref={resultsRef} aria-labelledby="goi-y-title" className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-6 pt-12">
        {explored && ingredients.length > 0 ? (
          <>
            <div className="mb-8 flex flex-wrap items-end gap-3">
              <div className="mr-auto">
                <h2 id="goi-y-title" className="font-display text-4xl font-bold leading-tight">Hìn gợi ý cho bạn</h2>
                <p className="mt-1 text-ink-soft">
                  {result.total} món từ {ingredients.length} nguyên liệu · kết quả tự cập nhật khi bạn đổi tùy chọn
                </p>
              </div>
              <p className="flex max-w-sm items-start gap-2 rounded-2xl bg-beige/60 px-3 py-2 text-xs leading-relaxed text-ink-soft">
                <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0" />
                Bản thử nghiệm: gợi ý được tính theo quy tắc khớp nguyên liệu trên {RECIPES.length} công thức mẫu, chưa dùng AI.
              </p>
            </div>
            <RecommendationResults result={result} servings={prefs.servings} onReset={resetPrefs} />
          </>
        ) : (
          <div className="grid items-center gap-6 rounded-4xl bg-olive-light/60 p-6 sm:p-10 md:grid-cols-[1.2fr_1fr]">
            <div>
              <h2 id="goi-y-title" className="font-display text-3xl font-bold leading-tight">Gợi ý món sẽ hiện ở đây</h2>
              <p className="mt-2 max-w-lg text-ink-soft">Thêm ít nhất một nguyên liệu ở ô phía trên rồi bấm <b>Khám phá món ngon</b>. Hìn sẽ chia món thành: nấu được ngay, thiếu vài thứ, và cần mua thêm.</p>
            </div>
            <ol className="grid gap-2 text-sm font-semibold">
              {["Có thể nấu ngay", "Thiếu một vài nguyên liệu", "Cần mua thêm nguyên liệu"].map((t, k) => (
                <li key={t} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-soft">
                  <span className={`grid h-8 w-8 place-items-center rounded-lg text-white ${["bg-olive", "bg-terra", "bg-wood"][k]}`}>{k + 1}</span>{t}
                </li>
              ))}
            </ol>
          </div>
        )}
      </section>

      {/* E. Các mục khác */}
      <div className="bg-gradient-to-b from-cream via-beige/40 to-cream">
        <RecipeRow id="pho-bien" title="Món được nấu nhiều" subtitle="Những món quen mà ai cũng mê" recipes={popular} moreHref="/kham-pha" />
        <RecipeRow id="nhanh-gon" title="Nhanh gọn cho ngày bận" subtitle="Từ 20 phút trở xuống, kể cả sơ chế" recipes={quick} moreHref="/kham-pha?thoi-gian=duoi-15" />
        <RecipeRow id="tiet-kiem" title="Ngon mà tiết kiệm" subtitle="Xếp theo chi phí mỗi người ăn" recipes={cheap} moreHref="/kham-pha?sap-xep=re" />
      </div>

      <section aria-labelledby="ve-hin" className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-10 rounded-4xl bg-wood p-8 text-cream sm:p-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 id="ve-hin" className="font-display text-4xl font-bold leading-tight">Hìn là ai?</h2>
            <p className="mt-4 leading-relaxed text-cream/90">
              Hìn là người bạn bếp của những ai bận rộn, mới tập nấu hay đơn giản là mỗi chiều lại bí “hôm nay ăn gì”.
              Hìn nhìn vào những gì bạn đang có, hiểu khẩu vị của cả nhà, rồi gợi ý món vừa túi tiền và vừa thời gian.
            </p>
            <Link href="/tu-lanh" className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-cream px-5 py-3 font-bold text-wood hover:bg-white">
              Mở tủ lạnh của tôi <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {HOW.map((h, k) => (
              <li key={h.title} className="rounded-3xl bg-cream/10 p-5 ring-1 ring-cream/15">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-terra text-white"><Icon name={h.icon} /></span>
                <h3 className="mt-3 font-display text-xl font-bold">{k + 1}. {h.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-cream/85">{h.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

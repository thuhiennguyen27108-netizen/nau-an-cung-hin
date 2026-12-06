"use client";

import { useEffect, useRef, useState } from "react";
import { useHin } from "@/lib/store";
import { Icon } from "./Icon";
import { IngredientInput, IngredientTags } from "./IngredientInput";
import { KitchenScene } from "./KitchenScene";

// Ảnh nền: căn bếp gia đình có người đang nấu (Unsplash). Có thể thay bằng /images/hero-kitchen.jpg.
export const HERO_IMAGE = "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=2000&q=80";

export function Hero({ onExplore }: { onExplore: () => void }) {
  const { ingredients } = useHin();
  const [imgOk, setImgOk] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  // Ảnh có thể tải xong trước khi React gắn onLoad (trang tĩnh) – kiểm tra lại khi mount
  useEffect(() => {
    const el = imgRef.current;
    if (el?.complete && el.naturalWidth > 0) setImgOk(true);
  }, []);

  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 text-cream sm:pt-32" aria-labelledby="hero-title">
      <div className="absolute inset-0 -z-10">
        <KitchenScene className="h-full w-full" />
        <img
          ref={imgRef}
          src={HERO_IMAGE}
          alt=""
          onLoad={() => setImgOk(true)}
          onError={() => setImgOk(false)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${imgOk ? "opacity-100" : "opacity-0"}`}
        />
        {/* Lớp phủ ấm để chữ luôn dễ đọc */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2b211b]/85 via-[#3D342E]/60 to-[#3D342E]/20" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-cream to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5">
        <div className="max-w-2xl animate-fade-up">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-cream/15 px-3 py-1.5 text-sm font-semibold ring-1 ring-white/25 backdrop-blur">
            <Icon name="chef" className="h-4 w-4" /> Trợ lý bếp nhà bạn
          </p>
          <h1 id="hero-title" className="font-display text-[clamp(2.6rem,7vw,4.6rem)] font-extrabold leading-[1.02] [text-wrap:balance]">
            Nấu ăn khó? <span className="text-[#F7C59F]">Có Hìn lo!</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-cream/90 sm:text-xl">
            Có gì trong bếp, Hìn biến thành món ngon. Khỏi đau đầu nghĩ hôm nay ăn gì!
          </p>

          <div className="mt-8 rounded-3xl bg-ink/35 p-3 ring-1 ring-white/15 backdrop-blur-md sm:p-4">
            <IngredientInput onSubmit={onExplore} />
            {ingredients.length > 0 && <div className="mt-4"><IngredientTags tone="dark" /></div>}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExplore}
                className="flex h-14 items-center gap-2 rounded-2xl bg-terra px-6 text-lg font-bold text-white shadow-lift transition hover:-translate-y-0.5 hover:bg-terra-dark disabled:cursor-not-allowed disabled:opacity-60"
                disabled={!ingredients.length}
              >
                Khám phá món ngon <Icon name="arrowRight" />
              </button>
              <p className="text-sm text-cream/85">
                Tủ lạnh còn gì khai mau, Hìn lên thực đơn cho!
                {ingredients.length > 0 && <span className="block font-semibold text-[#F7C59F]">{ingredients.length} nguyên liệu đã sẵn sàng</span>}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

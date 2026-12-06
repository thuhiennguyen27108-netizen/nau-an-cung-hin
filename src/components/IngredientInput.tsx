"use client";

import { useEffect, useRef, useState } from "react";
import { ingredientLabel, QUICK_PICKS, splitInput } from "@/lib/ingredients";
import { useHin } from "@/lib/store";
import { Icon } from "./Icon";

/* Web Speech API – chỉ hiện nút micro khi trình duyệt hỗ trợ */
type SpeechRec = {
  lang: string; interimResults: boolean; maxAlternatives: number;
  start: () => void; stop: () => void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};
function getSpeechCtor(): (new () => SpeechRec) | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as Record<string, unknown>;
  return (w.SpeechRecognition || w.webkitSpeechRecognition || null) as (new () => SpeechRec) | null;
}

export function IngredientTags({ tone = "light" }: { tone?: "light" | "dark" }) {
  const { ingredients, removeIngredient } = useHin();
  if (!ingredients.length) return null;
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Nguyên liệu đã thêm">
      {ingredients.map((i) => (
        <li key={i.key} className={`flex animate-pop items-center gap-1 rounded-full py-1 pl-3 pr-1 text-sm font-semibold ${tone === "dark" ? "bg-cream text-ink" : "bg-olive-light text-olive-dark"}`}>
          {i.label}
          {!i.known && <span className="text-[11px] font-normal opacity-60" title="Hìn chưa có nguyên liệu này trong dữ liệu mẫu">(mới)</span>}
          <button type="button" onClick={() => removeIngredient(i.key)} className="grid h-7 w-7 place-items-center rounded-full hover:bg-black/10" aria-label={`Bỏ ${i.label}`}>
            <Icon name="x" className="h-3.5 w-3.5" strokeWidth={2.4} />
          </button>
        </li>
      ))}
    </ul>
  );
}

export function IngredientInput({ onSubmit, compact = false, tone = "hero" }: { onSubmit?: () => void; compact?: boolean; tone?: "hero" | "page" }) {
  const { addIngredients, ingredients, toast } = useHin();
  const [text, setText] = useState("");
  const [listening, setListening] = useState(false);
  const [speechOk, setSpeechOk] = useState(false);
  const recRef = useRef<SpeechRec | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => setSpeechOk(!!getSpeechCtor()), []);

  const commit = (value = text) => {
    const parts = splitInput(value);
    if (!parts.length) return false;
    const added = addIngredients(parts);
    setText("");
    if (!added.length) toast("Nguyên liệu này đã có trong danh sách");
    return true;
  };

  const toggleMic = () => {
    if (listening) { recRef.current?.stop(); return; }
    const Ctor = getSpeechCtor();
    if (!Ctor) return;
    try {
      const rec = new Ctor();
      rec.lang = "vi-VN";
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.onresult = (e) => {
        const said = e.results[0]?.[0]?.transcript ?? "";
        if (said) { commit(said); toast(`Hìn nghe được: “${said}”`); }
      };
      rec.onerror = (e) => toast(e.error === "not-allowed" ? "Chưa được phép dùng micro – anh/chị gõ giúp Hìn nhé" : "Hìn chưa nghe rõ, thử lại nhé");
      rec.onend = () => setListening(false);
      recRef.current = rec;
      rec.start();
      setListening(true);
    } catch {
      setListening(false);
      toast("Trình duyệt chưa cho dùng micro ở trang này");
    }
  };

  return (
    <div className="w-full">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const typed = commit();
          if (!typed && onSubmit) onSubmit();
        }}
        className="flex items-center gap-1.5 rounded-2xl bg-cream p-1.5 text-ink shadow-lift ring-1 ring-beige focus-within:ring-2 focus-within:ring-terra"
      >
        <Icon name="search" className="ml-2.5 hidden h-5 w-5 shrink-0 text-ink-soft sm:block" />
        <label htmlFor="ingredient-input" className="sr-only">Nhập nguyên liệu</label>
        <input
          ref={inputRef}
          id="ingredient-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Nhập nguyên liệu bạn đang có... Ví dụ: trứng, cà chua, thịt heo"
          className="h-12 min-w-0 flex-1 bg-transparent px-2 text-base outline-none placeholder:text-ink-soft/70"
          autoComplete="off"
          enterKeyHint="done"
        />
        {speechOk && (
          <button type="button" onClick={toggleMic} className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl transition ${listening ? "animate-pulse bg-terra text-white" : "text-wood hover:bg-beige"}`} aria-label={listening ? "Dừng nghe" : "Nói nguyên liệu"} aria-pressed={listening}>
            <Icon name="mic" />
          </button>
        )}
        <button type="submit" disabled={!text.trim()} className="flex h-11 shrink-0 items-center gap-1.5 rounded-xl bg-olive px-3 font-bold text-white transition hover:bg-olive-dark disabled:opacity-40 sm:px-4">
          <Icon name="plus" className="h-5 w-5" />
          <span className="hidden sm:inline">Thêm</span>
        </button>
      </form>

      {!compact && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-sm opacity-80">Thêm nhanh:</span>
          {QUICK_PICKS.filter((k) => !ingredients.some((i) => i.key === k)).slice(0, 7).map((k) => (
            <button key={k} type="button" onClick={() => addIngredients([ingredientLabel(k)])} className={`rounded-full border px-3 py-1 text-sm font-medium transition ${tone === "hero" ? "border-white/40 bg-white/10 backdrop-blur hover:bg-white/25" : "border-beige bg-white hover:border-terra hover:text-terra-dark"}`}>
              + {ingredientLabel(k)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

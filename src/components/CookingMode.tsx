"use client";

import { useEffect, useState } from "react";
import type { Recipe } from "@/lib/types";
import { Icon } from "./Icon";

function fmt(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function StepTimer({ seconds }: { seconds: number }) {
  const [left, setLeft] = useState(seconds);
  const [running, setRunning] = useState(false);
  useEffect(() => { setLeft(seconds); setRunning(false); }, [seconds]);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setLeft((l) => (l <= 1 ? (setRunning(false), 0) : l - 1)), 1000);
    return () => clearInterval(id);
  }, [running]);
  const done = left === 0;
  return (
    <div className={`mt-8 inline-flex items-center gap-3 rounded-2xl px-4 py-3 ${done ? "bg-olive text-white" : "bg-white ring-1 ring-beige"}`}>
      <Icon name="clock" className="h-6 w-6" />
      <span className="font-display text-3xl font-bold tabular-nums" aria-live="polite">{done ? "Xong rồi!" : fmt(left)}</span>
      {!done && (
        <button type="button" onClick={() => setRunning((r) => !r)} className="flex h-11 items-center gap-1.5 rounded-xl bg-terra px-4 font-bold text-white hover:bg-terra-dark">
          <Icon name={running ? "pause" : "play"} className="h-4 w-4" /> {running ? "Tạm dừng" : "Bấm giờ"}
        </button>
      )}
      <button type="button" onClick={() => { setLeft(seconds); setRunning(false); }} className="grid h-11 w-11 place-items-center rounded-xl hover:bg-black/10" aria-label="Đặt lại đồng hồ">
        <Icon name="refresh" className="h-5 w-5" />
      </button>
    </div>
  );
}

export function CookingMode({ recipe, onClose }: { recipe: Recipe; onClose: () => void }) {
  // Bước 0 = chuẩn bị nguyên liệu; 1..n = các bước; n+1 = hoàn thành
  const total = recipe.steps.length;
  const [i, setI] = useState(0);
  const [checked, setChecked] = useState<string[]>([]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setI((x) => Math.min(total + 1, x + 1));
      if (e.key === "ArrowLeft") setI((x) => Math.max(0, x - 1));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [onClose, total]);

  const step = i >= 1 && i <= total ? recipe.steps[i - 1] : null;
  const progress = Math.round((i / (total + 1)) * 100);

  return (
    <div role="dialog" aria-modal="true" aria-label={`Nấu cùng Hìn: ${recipe.name}`} className="fixed inset-0 z-[60] flex flex-col bg-cream text-ink">
      <header className="flex items-center gap-3 border-b border-beige px-4 py-3 sm:px-8">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-terra text-white"><Icon name="chef" /></span>
        <div className="min-w-0 flex-1">
          <p className="text-sm text-ink-soft">Đang nấu cùng Hìn</p>
          <p className="truncate font-display text-lg font-bold">{recipe.name}</p>
        </div>
        <button type="button" onClick={onClose} className="flex h-11 items-center gap-1 rounded-xl px-3 font-semibold hover:bg-beige" aria-label="Thoát chế độ nấu">
          <Icon name="x" /> <span className="hidden sm:inline">Thoát</span>
        </button>
      </header>
      <div className="h-1.5 bg-beige"><div className="h-full bg-olive transition-[width] duration-500" style={{ width: `${progress}%` }} /></div>

      <div className="flex flex-1 overflow-y-auto">
        <div key={i} className="mx-auto w-full max-w-3xl animate-fade-up px-5 py-10 sm:py-16">
          {i === 0 && (
            <>
              <p className="font-bold uppercase tracking-wide text-terra">Chuẩn bị</p>
              <h2 className="mt-2 font-display text-4xl font-bold sm:text-5xl">Gom đủ nguyên liệu nhé</h2>
              <ul className="mt-8 grid gap-2 sm:grid-cols-2">
                {recipe.ingredients.map((ing) => {
                  const on = checked.includes(ing.key + ing.name);
                  return (
                    <li key={ing.key + ing.name}>
                      <button type="button" onClick={() => setChecked((c) => on ? c.filter((x) => x !== ing.key + ing.name) : [...c, ing.key + ing.name])} aria-pressed={on}
                        className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-lg transition ${on ? "bg-olive-light text-olive-dark" : "bg-white ring-1 ring-beige"}`}>
                        <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border-2 ${on ? "border-olive bg-olive text-white" : "border-beige"}`}>{on && <Icon name="check" className="h-4 w-4" />}</span>
                        <span className={on ? "line-through opacity-70" : ""}>{ing.name}</span>
                        <span className="ml-auto whitespace-nowrap text-base font-semibold">{ing.qty}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
          {step && (
            <>
              <p className="font-bold uppercase tracking-wide text-terra">Bước {i} / {total}</p>
              <p className="mt-4 font-display text-[clamp(1.8rem,4.5vw,3rem)] font-semibold leading-snug">{step.text}</p>
              {step.timer && <StepTimer seconds={step.timer} />}
            </>
          )}
          {i === total + 1 && (
            <div className="text-center">
              <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-olive text-white"><Icon name="check" className="h-12 w-12" strokeWidth={2.4} /></div>
              <h2 className="mt-6 font-display text-5xl font-bold">Xong món rồi!</h2>
              <p className="mt-3 text-lg text-ink-soft">Dọn ra mâm và thưởng thức thôi. Hìn chúc cả nhà ngon miệng!</p>
              {recipe.tips[0] && <p className="mx-auto mt-6 max-w-lg rounded-2xl bg-white p-4 text-left ring-1 ring-beige"><b>Mẹo lần sau:</b> {recipe.tips[0]}</p>}
              <button type="button" onClick={onClose} className="mt-8 rounded-2xl bg-terra px-6 py-3 text-lg font-bold text-white hover:bg-terra-dark">Quay lại công thức</button>
            </div>
          )}
        </div>
      </div>

      <footer className="flex items-center gap-3 border-t border-beige bg-white/70 px-4 py-3 sm:px-8">
        <button type="button" onClick={() => setI((x) => Math.max(0, x - 1))} disabled={i === 0} className="flex h-14 items-center gap-2 rounded-2xl px-5 text-lg font-bold ring-1 ring-beige hover:bg-beige disabled:opacity-40">
          <Icon name="arrowLeft" /> <span className="hidden sm:inline">Bước trước</span>
        </button>
        <div className="mx-auto hidden gap-1.5 sm:flex" aria-hidden="true">
          {Array.from({ length: total + 2 }).map((_, k) => <span key={k} className={`h-2.5 w-2.5 rounded-full ${k === i ? "bg-terra" : k < i ? "bg-olive" : "bg-beige"}`} />)}
        </div>
        {i <= total && (
          <button type="button" onClick={() => setI((x) => x + 1)} className="ml-auto flex h-14 items-center gap-2 rounded-2xl bg-terra px-6 text-lg font-bold text-white hover:bg-terra-dark sm:ml-0">
            {i === 0 ? "Bắt đầu" : i === total ? "Hoàn thành" : "Bước tiếp"} <Icon name="arrowRight" />
          </button>
        )}
      </footer>
    </div>
  );
}

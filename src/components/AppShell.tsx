"use client";

import type { ReactNode } from "react";
import { HinProvider, useHin } from "@/lib/store";
import { Footer } from "./Footer";
import { Icon } from "./Icon";
import { Navbar } from "./Navbar";

function Toast() {
  const { toastMsg } = useHin();
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4">
      {toastMsg && (
        <div className="flex animate-pop items-center gap-2 rounded-2xl bg-ink px-4 py-3 text-sm font-semibold text-cream shadow-lift">
          <Icon name="check" className="h-4 w-4 text-olive-light" />
          {toastMsg}
        </div>
      )}
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <HinProvider>
      <a href="#noi-dung" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-3 focus:py-2 focus:text-cream">
        Bỏ qua tới nội dung
      </a>
      <Navbar />
      <main id="noi-dung" className="min-h-screen">{children}</main>
      <Footer />
      <Toast />
    </HinProvider>
  );
}

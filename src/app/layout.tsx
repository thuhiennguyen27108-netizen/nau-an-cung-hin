import type { Metadata, Viewport } from "next";
import { Baloo_2, Be_Vietnam_Pro } from "next/font/google";
import type { ReactNode } from "react";
import { AppShell } from "@/components/AppShell";
import "./globals.css";

const body = Be_Vietnam_Pro({ subsets: ["vietnamese", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-body", display: "swap" });
const display = Baloo_2({ subsets: ["vietnamese", "latin"], weight: ["600", "700", "800"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Hìn – Nấu ăn khó? Có Hìn lo!", template: "%s · Hìn" },
  description: "Có gì trong bếp, Hìn biến thành món ngon. Gợi ý món Việt theo nguyên liệu sẵn có, khẩu vị, ngân sách và thời gian.",
};

export const viewport: Viewport = { themeColor: "#FFF8EF", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" className={`${body.variable} ${display.variable}`}>
      <body className="font-sans">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}

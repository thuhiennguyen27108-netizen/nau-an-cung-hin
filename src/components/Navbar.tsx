"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useHin } from "@/lib/store";
import { Icon, Logo, type IconName } from "./Icon";

const LINKS: { href: string; label: string; icon: IconName }[] = [
  { href: "/", label: "Trang chủ", icon: "home" },
  { href: "/kham-pha", label: "Khám phá món ăn", icon: "compass" },
  { href: "/tu-lanh", label: "Tủ lạnh của tôi", icon: "fridge" },
  { href: "/thuc-don", label: "Thực đơn", icon: "calendar" },
  { href: "/yeu-thich", label: "Món yêu thích", icon: "heart" },
];

export function Navbar() {
  const pathname = usePathname();
  const { favorites, ingredients, user } = useHin();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const onHome = pathname === "/";

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const glass = onHome && !scrolled && !open
    ? "bg-cream/15 text-cream border-white/20"
    : "bg-cream/90 text-ink border-beige shadow-soft";

  const badge = (href: string) =>
    href === "/yeu-thich" ? favorites.length : href === "/tu-lanh" ? ingredients.length : 0;

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5">
      <nav className={`mx-auto flex max-w-7xl items-center gap-2 rounded-2xl border px-3 py-2 backdrop-blur-md transition-colors duration-300 sm:px-4 ${glass}`} aria-label="Điều hướng chính">
        <Link href="/" className="mr-auto rounded-xl p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-terra">
          <Logo />
        </Link>
        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            const n = badge(l.href);
            return (
              <li key={l.href}>
                <Link href={l.href} className={`relative flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold transition hover:bg-terra/15 ${active ? "bg-terra/20" : ""}`}>
                  {l.label}
                  {n > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-terra px-1 text-[11px] font-bold text-white">{n}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
        <Link href="/dang-nhap" className="ml-1 hidden items-center gap-2 rounded-xl bg-terra px-4 py-2 text-sm font-bold text-white shadow-soft transition hover:bg-terra-dark sm:flex">
          <Icon name="user" className="h-4 w-4" />
          {user ? user.name : "Đăng nhập / Đăng ký"}
        </Link>
        <button type="button" onClick={() => setOpen((o) => !o)} className="grid h-11 w-11 place-items-center rounded-xl hover:bg-terra/15 lg:hidden" aria-expanded={open} aria-label={open ? "Đóng menu" : "Mở menu"}>
          <Icon name={open ? "x" : "menu"} />
        </button>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-7xl animate-fade-up rounded-2xl border border-beige bg-cream p-2 text-ink shadow-lift lg:hidden">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="flex items-center gap-3 rounded-xl px-4 py-3 font-semibold hover:bg-beige/60">
              <Icon name={l.icon} className="h-5 w-5 text-terra" />
              {l.label}
              {badge(l.href) > 0 && <span className="ml-auto rounded-full bg-terra px-2 text-xs font-bold text-white">{badge(l.href)}</span>}
            </Link>
          ))}
          <Link href="/dang-nhap" className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-terra px-4 py-3 font-bold text-white">
            <Icon name="user" className="h-5 w-5" /> {user ? user.name : "Đăng nhập / Đăng ký"}
          </Link>
        </div>
      )}
    </header>
  );
}

// Bộ định tuyến tối giản thay cho Next.js khi đóng gói bản demo một-trang.
import { useSyncExternalStore } from "react";

type Loc = { path: string; search: string };
let loc: Loc = { path: "/", search: "" };
const subs = new Set<() => void>();

export function navigate(href: string) {
  const [beforeHash, hash = ""] = href.split("#");
  const [path, search = ""] = beforeHash.split("?");
  loc = { path: path || loc.path, search };
  try { history.replaceState(null, "", hash ? `#${hash}` : location.pathname + location.search); } catch { /* sandbox */ }
  subs.forEach((f) => f());
  requestAnimationFrame(() => {
    const el = hash ? document.getElementById(hash) : null;
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo({ top: 0 });
  });
}

export function useLoc(): Loc {
  return useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => loc, () => loc);
}

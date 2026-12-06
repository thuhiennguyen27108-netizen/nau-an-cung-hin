import { useMemo } from "react";
import { navigate, useLoc } from "./router";

export function usePathname() { return useLoc().path; }
export function useSearchParams() { const { search } = useLoc(); return useMemo(() => new URLSearchParams(search), [search]); }
export function useRouter() { return { push: navigate, replace: navigate, back: () => navigate("/") }; }
export function useParams<T extends Record<string, string>>(): T {
  const { path } = useLoc();
  const m = path.match(/^\/cong-thuc\/([^/]+)/);
  return (m ? { slug: decodeURIComponent(m[1]) } : {}) as unknown as T;
}

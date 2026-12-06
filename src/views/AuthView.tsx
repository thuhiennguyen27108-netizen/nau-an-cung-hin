"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Icon, Logo } from "@/components/Icon";
import { useHin } from "@/lib/store";

/**
 * Đăng nhập / Đăng ký – GIAO DIỆN. Chưa có máy chủ xác thực, nên form chỉ
 * kiểm tra dữ liệu rồi tạo "hồ sơ khách" trên trình duyệt và nói rõ điều đó.
 * Khi nối backend: thay phần onSubmit bằng NextAuth / Supabase Auth / API riêng.
 */
export function AuthView() {
  const { user, setUser, toast } = useHin();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [error, setError] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Email chưa đúng định dạng.");
    if (pw.length < 6) return setError("Mật khẩu cần ít nhất 6 ký tự.");
    if (mode === "register" && !name.trim()) return setError("Cho Hìn biết tên bạn nhé.");
    setError("");
    setUser({ name: name.trim() || email.split("@")[0], email });
    toast("Đã tạo hồ sơ trên trình duyệt này");
  };

  const input = "mt-1 h-12 w-full rounded-xl border border-beige bg-white px-3 text-base outline-none focus:border-terra focus:ring-2 focus:ring-terra/30";

  return (
    <div className="mx-auto grid min-h-screen max-w-5xl items-center gap-10 px-5 pb-16 pt-28 md:grid-cols-2">
      <div className="hidden md:block">
        <Logo className="text-wood" />
        <h1 className="mt-6 font-display text-5xl font-bold leading-tight">Vào bếp cùng Hìn</h1>
        <p className="mt-3 text-lg text-ink-soft">Lưu tủ lạnh, món yêu thích và thực đơn tuần để dùng trên mọi thiết bị.</p>
      </div>

      <div className="rounded-4xl bg-white p-6 shadow-lift ring-1 ring-beige sm:p-8">
        {user ? (
          <div className="text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-olive text-white"><Icon name="user" className="h-8 w-8" /></span>
            <p className="mt-4 font-display text-2xl font-bold">Chào {user.name}!</p>
            <p className="mt-1 text-sm text-ink-soft">{user.email}</p>
            <p className="mt-4 rounded-2xl bg-beige/60 p-3 text-left text-sm">Hồ sơ này chỉ lưu trên trình duyệt hiện tại. Đồng bộ đa thiết bị sẽ có khi Hìn kết nối máy chủ.</p>
            <div className="mt-6 flex justify-center gap-2">
              <Link href="/" className="rounded-2xl bg-terra px-5 py-3 font-bold text-white hover:bg-terra-dark">Về trang chủ</Link>
              <button type="button" onClick={() => { setUser(null); toast("Đã đăng xuất"); }} className="rounded-2xl px-5 py-3 font-bold ring-1 ring-beige hover:bg-beige">Đăng xuất</button>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 rounded-2xl bg-cream p-1" role="tablist">
              {(["login", "register"] as const).map((m) => (
                <button key={m} type="button" role="tab" aria-selected={mode === m} onClick={() => { setMode(m); setError(""); }} className={`h-11 rounded-xl text-sm font-bold transition ${mode === m ? "bg-white shadow-soft" : "text-ink-soft"}`}>
                  {m === "login" ? "Đăng nhập" : "Đăng ký"}
                </button>
              ))}
            </div>
            <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
              {mode === "register" && (
                <label className="block text-sm font-semibold">Tên của bạn<input value={name} onChange={(e) => setName(e.target.value)} className={input} autoComplete="name" /></label>
              )}
              <label className="block text-sm font-semibold">Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={input} autoComplete="email" /></label>
              <label className="block text-sm font-semibold">Mật khẩu<input type="password" value={pw} onChange={(e) => setPw(e.target.value)} className={input} autoComplete={mode === "login" ? "current-password" : "new-password"} /></label>
              {error && <p role="alert" className="flex items-center gap-2 rounded-xl bg-terra-light p-3 text-sm font-semibold text-terra-dark"><Icon name="alert" className="h-4 w-4" />{error}</p>}
              <button type="submit" className="h-12 w-full rounded-2xl bg-terra font-bold text-white hover:bg-terra-dark">{mode === "login" ? "Đăng nhập" : "Tạo tài khoản"}</button>
            </form>
            <p className="mt-4 flex gap-2 rounded-2xl bg-beige/60 p-3 text-xs leading-relaxed text-ink-soft">
              <Icon name="info" className="h-4 w-4 shrink-0" />
              Bản thử nghiệm chưa có máy chủ tài khoản: thông tin chỉ tạo hồ sơ trên trình duyệt này, mật khẩu không được gửi hay lưu lại.
            </p>
          </>
        )}
      </div>
    </div>
  );
}

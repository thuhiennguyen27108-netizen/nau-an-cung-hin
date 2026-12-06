import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 pb-24 pt-40 text-center">
      <h1 className="font-display text-5xl font-bold">Ơ, lạc bếp rồi!</h1>
      <p className="mt-2 text-ink-soft">Trang này không có. Quay về để Hìn gợi ý món nhé.</p>
      <Link href="/" className="mt-6 inline-block rounded-2xl bg-terra px-5 py-3 font-bold text-white">Về trang chủ</Link>
    </div>
  );
}

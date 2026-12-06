import Link from "next/link";
import { Icon, Logo } from "./Icon";

const SOCIAL = [
  { label: "Facebook", href: "https://facebook.com" },
  { label: "TikTok", href: "https://tiktok.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "YouTube", href: "https://youtube.com" },
];

export function Footer() {
  return (
    <footer className="bg-ink text-cream/85">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo className="text-cream" />
          <p className="mt-3 max-w-xs text-sm leading-relaxed">Nấu ăn khó? Có Hìn lo! Người bạn bếp giúp bạn biến nguyên liệu sẵn có thành bữa cơm ngon.</p>
        </div>
        <div>
          <h3 className="font-display text-lg font-bold text-cream">Khám phá</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link className="hover:text-terra-light" href="/kham-pha">Tất cả món ăn</Link></li>
            <li><Link className="hover:text-terra-light" href="/tu-lanh">Tủ lạnh của tôi</Link></li>
            <li><Link className="hover:text-terra-light" href="/thuc-don">Thực đơn tuần</Link></li>
            <li><Link className="hover:text-terra-light" href="/yeu-thich">Món yêu thích</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg font-bold text-cream">Liên hệ</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li className="flex items-center gap-2"><Icon name="mail" className="h-4 w-4 text-terra-light" /> xinchao@hin.vn</li>
            <li className="flex items-center gap-2"><Icon name="phone" className="h-4 w-4 text-terra-light" /> 1900 0000</li>
            <li className="flex items-center gap-2"><Icon name="pin" className="h-4 w-4 text-terra-light" /> TP. Hồ Chí Minh</li>
          </ul>
          <p className="mt-2 text-xs text-cream/50">Thông tin liên hệ mẫu – thay bằng thông tin thật trước khi ra mắt.</p>
        </div>
        <div>
          <h3 className="font-display text-lg font-bold text-cream">Theo dõi Hìn</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {SOCIAL.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="rounded-full border border-cream/25 px-3 py-1.5 text-sm hover:border-terra-light hover:text-terra-light">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-cream/10 py-5 text-center text-xs text-cream/50">© {new Date().getFullYear()} Hìn. Công thức và giá trong bản MVP là dữ liệu mẫu.</div>
    </footer>
  );
}

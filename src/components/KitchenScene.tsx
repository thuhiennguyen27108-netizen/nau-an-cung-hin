/**
 * Minh hoạ căn bếp gia đình (SVG) – hiển thị trong lúc ảnh hero đang tải,
 * hoặc thay thế khi ảnh không tải được. Nắng chiều, kệ gỗ, cây xanh, người đang nấu.
 */
export function KitchenScene({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="ks-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F3E3CC" /><stop offset="1" stopColor="#E4CBAA" />
        </linearGradient>
        <linearGradient id="ks-sun" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF3D6" stopOpacity=".95" /><stop offset="1" stopColor="#FFE2A8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ks-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A87556" /><stop offset="1" stopColor="#7A5238" />
        </linearGradient>
        <linearGradient id="ks-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FCE7C2" /><stop offset="1" stopColor="#F6D3A1" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#ks-wall)" />
      {/* Cửa sổ */}
      <rect x="980" y="110" width="420" height="360" rx="18" fill="#8B6248" />
      <rect x="1000" y="130" width="380" height="320" rx="10" fill="url(#ks-sky)" />
      <circle cx="1290" cy="230" r="58" fill="#FFF6E0" opacity=".9" />
      <path d="M1000 380c60-40 120-30 180 0s140 20 200-10v80h-380Z" fill="#B7C29A" opacity=".8" />
      <path d="M1190 130v320M1000 290h380" stroke="#8B6248" strokeWidth="14" />
      {/* Vệt nắng */}
      <path d="M1000 450 620 900h560l220-450Z" fill="url(#ks-sun)" opacity=".7" />
      {/* Kệ treo + hũ */}
      <rect x="140" y="230" width="460" height="18" rx="6" fill="url(#ks-wood)" />
      <rect x="170" y="160" width="60" height="70" rx="12" fill="#FFF8EF" /><rect x="170" y="160" width="60" height="18" rx="8" fill="#C9825B" />
      <rect x="250" y="175" width="50" height="55" rx="10" fill="#FFF8EF" /><rect x="250" y="175" width="50" height="14" rx="7" fill="#87936A" />
      <rect x="320" y="150" width="70" height="80" rx="14" fill="#E8C9A0" />
      <path d="M430 230c0-50 30-70 50-70s50 20 50 70Z" fill="#87936A" />
      <path d="M480 165c-10-30 0-55 25-65-5 25 5 45-25 65Zm0 0c-25-20-45-20-60-5 20 10 35 15 60 5Z" fill="#6B7652" />
      {/* Đèn treo */}
      <path d="M760 0v130" stroke="#3D342E" strokeWidth="4" />
      <path d="M700 170a60 45 0 0 1 120 0Z" fill="#C9825B" />
      <ellipse cx="760" cy="172" rx="22" ry="8" fill="#FFE9B8" />
      {/* Quầy bếp */}
      <rect x="0" y="600" width="1600" height="300" fill="url(#ks-wood)" />
      <rect x="0" y="585" width="1600" height="30" fill="#EADCCB" />
      <path d="M0 690h1600M400 615v285M800 615v285M1200 615v285" stroke="#6E4A35" strokeWidth="4" opacity=".5" />
      <circle cx="380" cy="760" r="8" fill="#EADCCB" /><circle cx="820" cy="760" r="8" fill="#EADCCB" /><circle cx="1220" cy="760" r="8" fill="#EADCCB" />
      {/* Chậu cây bên cửa sổ */}
      <path d="M1420 585h90l-12-80h-66Z" fill="#C9825B" />
      <path d="M1465 505c-30-60-10-120 40-140-20 40-10 90-40 140Zm0 0c-50-30-90-20-110 10 40 5 70 10 110-10Zm0 0c30-50 70-60 100-50-30 20-50 50-100 50Z" fill="#87936A" />
      {/* Nồi bốc khói */}
      <rect x="1080" y="500" width="170" height="90" rx="20" fill="#3D342E" />
      <rect x="1065" y="490" width="200" height="22" rx="11" fill="#5A4D44" />
      <path d="M1130 470c0-30 25-30 25-60M1180 470c0-30 25-30 25-60" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" fill="none" opacity=".75" />
      {/* Thớt + rau */}
      <rect x="520" y="560" width="300" height="34" rx="14" fill="#D4A373" />
      <circle cx="590" cy="550" r="26" fill="#D9542B" /><circle cx="640" cy="555" r="20" fill="#E86A3E" />
      <path d="M690 560c20-40 60-50 100-40-30 10-50 25-100 40Z" fill="#6E9F5B" />
      {/* Người đang nấu */}
      <circle cx="860" cy="300" r="56" fill="#E9B894" />
      <path d="M806 290c0-50 30-70 60-70s56 25 52 70c-10-25-40-35-60-30-20 4-40 15-52 30Z" fill="#3D342E" />
      <path d="M760 590c0-130 40-210 100-220s100 90 100 220Z" fill="#87936A" />
      <path d="M810 420h100l20 170H790Z" fill="#FFF8EF" />
      <path d="M800 470c-40 30-80 60-120 90l14 18c40-20 90-50 120-70Z" fill="#E9B894" />
      <path d="M920 470c20 40 10 70-20 90l-10-16c15-15 18-35 10-60Z" fill="#E9B894" />
      <rect x="660" y="565" width="70" height="10" rx="4" fill="#B6B6B6" transform="rotate(-12 695 570)" />
    </svg>
  );
}

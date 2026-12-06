"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Ảnh món ăn. Nếu ảnh không tải được (mất mạng, link hỏng) thì vẽ minh hoạ
 * một bát/đĩa ấm áp theo bảng màu của món để thẻ không bao giờ trống.
 */
export function FoodImage({ src, alt, palette, className = "" }: { src: string; alt: string; palette: [string, string]; className?: string }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [a, b] = palette;
  const imgRef = useRef<HTMLImageElement>(null);
  // Ảnh có thể đã tải xong (hoặc lỗi) trước khi React gắn sự kiện
  useEffect(() => {
    const el = imgRef.current;
    if (!el?.complete) return;
    if (el.naturalWidth > 0) setLoaded(true);
    else setFailed(true);
  }, [src]);

  return (
    <div className={`relative overflow-hidden bg-beige ${className}`}>
      {/* Minh hoạ nền – thấy khi ảnh đang tải hoặc lỗi */}
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" role={failed ? "img" : undefined} aria-label={failed ? alt : undefined} aria-hidden={failed ? undefined : true}>
        <defs>
          <radialGradient id={`bg-${a}`} cx="30%" cy="20%" r="90%">
            <stop offset="0" stopColor="#FFF8EF" />
            <stop offset="1" stopColor="#EADCCB" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill={`url(#bg-${a})`} />
        <rect y="210" width="400" height="90" fill="#B08467" opacity=".35" />
        <ellipse cx="200" cy="236" rx="150" ry="26" fill="#3D342E" opacity=".12" />
        <ellipse cx="200" cy="200" rx="150" ry="44" fill="#FFF8EF" />
        <ellipse cx="200" cy="196" rx="118" ry="32" fill={b} opacity=".55" />
        <path d="M95 190c20-40 190-40 210 0" fill={a} />
        <circle cx="160" cy="172" r="13" fill={b} />
        <circle cx="205" cy="164" r="10" fill="#87936A" />
        <circle cx="240" cy="176" r="12" fill={b} opacity=".9" />
        <circle cx="185" cy="182" r="7" fill="#FFF8EF" opacity=".8" />
        <path d="M170 120c0-14 12-14 12-28M200 115c0-14 12-14 12-28M230 120c0-14 12-14 12-28" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" fill="none" opacity=".75" />
      </svg>
      {!failed && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`relative h-full w-full object-cover transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </div>
  );
}

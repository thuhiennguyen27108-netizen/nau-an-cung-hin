# Hìn – Nấu ăn khó? Có Hìn lo!

Trợ lý nấu ăn: nhập nguyên liệu đang có, chọn khẩu vị / ngân sách / thời gian, Hìn gợi ý món Việt phù hợp và hướng dẫn nấu từng bước.

> **Trạng thái:** MVP giao diện hoàn chỉnh. Gợi ý món chạy bằng **quy tắc khớp nguyên liệu trên 14 công thức mẫu** – chưa kết nối AI hay cơ sở dữ liệu, và giao diện ghi rõ điều đó.

## Trang web

- **Vercel (bản chính, có API):** https://nau-an-cung-hin.vercel.app
- **GitHub Pages (bản tĩnh, không có API):** https://thuhiennguyen27108-netizen.github.io/nau-an-cung-hin/

Mỗi lần đẩy mã lên nhánh `main`, cả hai nơi tự build và cập nhật: Vercel qua tích hợp GitHub, Pages qua `.github/workflows/deploy.yml`. Khi gắn AI, thêm `AI_API_KEY` vào Environment Variables của dự án trên Vercel (không đưa vào mã nguồn).

## Chạy dự án

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Yêu cầu Node.js 18.18+ (khuyên dùng 20 hoặc 22).

## Cấu trúc

```
src/
  app/                      Route của Next.js (App Router)
    page.tsx                /            Trang chủ + luồng gợi ý
    kham-pha/               /kham-pha    Tìm & lọc món
    tu-lanh/                /tu-lanh     Quản lý nguyên liệu
    thuc-don/               /thuc-don    Thực đơn tuần + danh sách đi chợ
    yeu-thich/              /yeu-thich   Món đã lưu
    dang-nhap/              /dang-nhap   Giao diện đăng nhập/đăng ký (chưa có máy chủ)
    cong-thuc/[slug]/       Chi tiết công thức + Chế độ nấu
    api/recommend/route.ts  API phía server – chỗ gắn AI sau này
  views/                    Nội dung từng trang (client component)
  components/               Navbar, Hero, IngredientInput, PreferencePanel, RecipeCard,
                            RecommendationResults, RecipeRow, CookingMode, FoodImage,
                            KitchenScene, Icon, Footer, AppShell
  lib/
    types.ts                Kiểu dữ liệu
    recipes.ts              14 công thức mẫu (giá ước tính, VND)
    ingredients.ts          Danh mục nguyên liệu + từ đồng nghĩa ("thịt lợn" = "thịt heo")
    recommend.ts            Bộ gợi ý: lọc + tính % khớp + chia 3 nhóm
    store.tsx               Trạng thái chung, lưu localStorage
demo/                       Đóng gói bản xem thử một file (không cần Next.js)
```

## Cách gợi ý hoạt động

1. Chữ người dùng gõ được chuẩn hoá (bỏ dấu, gom từ đồng nghĩa) thành khóa nguyên liệu.
2. Giữ những món dùng ít nhất một nguyên liệu người dùng có, rồi áp bộ lọc: vùng miền, độ cay, thời gian, ngân sách (theo số người ăn), chế độ ăn, dị ứng.
3. Gia vị cơ bản (mắm, muối, đường, dầu, hành tím, tỏi, tiêu) coi như có sẵn – tắt được trong Tùy chỉnh. Rau thơm/đồ trang trí đánh dấu `optional` không tính là thiếu.
4. Chia nhóm: **Có thể nấu ngay** (thiếu 0) · **Thiếu một vài** (thiếu 1–2) · **Cần mua thêm** (thiếu ≥ 3).

## Kết nối AI và cơ sở dữ liệu sau này

- **AI:** viết logic trong `src/app/api/recommend/route.ts`, đọc `process.env.AI_API_KEY` ở server (xem `.env.example`). Trả về cùng cấu trúc với `engine: "ai"`, rồi ở `HomeView` thay lời gọi `recommend()` bằng `fetch("/api/recommend")`. Không đặt khóa vào biến `NEXT_PUBLIC_*`.
- **Database:** `RECIPES` và `INGREDIENTS` đã có dạng bảng; chuyển sang Postgres/Supabase rồi đọc trong server component hoặc API route.
- **Tài khoản:** `AuthView` hiện chỉ tạo hồ sơ trên trình duyệt (và nói rõ với người dùng). Gắn NextAuth/Supabase Auth vào `submit`, rồi đổi phần load/save trong `lib/store.tsx` sang API.

## Ảnh

- Ảnh hero và ảnh món đang trỏ tới Unsplash. **Nên thay bằng ảnh riêng** (đặt trong `public/images/` rồi sửa `HERO_IMAGE` trong `components/Hero.tsx` và trường `image` trong `lib/recipes.ts`).
- Nếu ảnh không tải được, `FoodImage` và `KitchenScene` tự vẽ ảnh minh hoạ ấm áp nên giao diện không bao giờ trống.
- Thông tin liên hệ ở footer là dữ liệu mẫu.

## Bản demo một file

```bash
npm install
npm run demo       # tạo demo/dist/index.html – mở trực tiếp bằng trình duyệt
```

Bản demo dùng chung mã `src/`, thay `next/link` và `next/navigation` bằng bộ định tuyến nhỏ trong `demo/shims/`, và dùng Tailwind CDN.

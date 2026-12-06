// Danh mục nguyên liệu + từ đồng nghĩa để hiểu cách gõ tự nhiên của người dùng.
// Khi nối cơ sở dữ liệu, bảng này có thể chuyển thành bảng `ingredients`.

export interface IngredientInfo {
  key: string;
  label: string;
  category: "Thịt & cá" | "Trứng & đậu" | "Rau củ" | "Gia vị & khác";
  aliases: string[];
  allergen?: string;
}

export const INGREDIENTS: IngredientInfo[] = [
  { key: "trung", label: "Trứng", category: "Trứng & đậu", aliases: ["trung ga", "trung vit", "trung"], allergen: "trung" },
  { key: "dau-hu", label: "Đậu hũ", category: "Trứng & đậu", aliases: ["dau hu", "dau phu", "tau hu", "dau"] },
  { key: "thit-heo", label: "Thịt heo", category: "Thịt & cá", aliases: ["thit heo", "thit lon", "ba chi", "ba roi", "thit nac", "thit", "heo", "lon"] },
  { key: "thit-bam", label: "Thịt băm", category: "Thịt & cá", aliases: ["thit bam", "thit xay", "thit heo xay"] },
  { key: "suon", label: "Sườn heo", category: "Thịt & cá", aliases: ["suon", "suon non", "suon heo"] },
  { key: "thit-bo", label: "Thịt bò", category: "Thịt & cá", aliases: ["thit bo", "bo"] },
  { key: "thit-ga", label: "Thịt gà", category: "Thịt & cá", aliases: ["thit ga", "ga", "uc ga", "dui ga", "canh ga"] },
  { key: "ca", label: "Cá", category: "Thịt & cá", aliases: ["ca loc", "ca basa", "ca dieu hong", "ca thu", "ca"], allergen: "hai-san" },
  { key: "tom", label: "Tôm", category: "Thịt & cá", aliases: ["tom", "tom tuoi", "tom kho"], allergen: "tom" },
  { key: "ca-chua", label: "Cà chua", category: "Rau củ", aliases: ["ca chua"] },
  { key: "hanh-la", label: "Hành lá", category: "Rau củ", aliases: ["hanh la", "hanh"] },
  { key: "rau-muong", label: "Rau muống", category: "Rau củ", aliases: ["rau muong"] },
  { key: "cai-xanh", label: "Cải xanh", category: "Rau củ", aliases: ["cai xanh", "cai ngot", "rau cai", "cai"] },
  { key: "bi-dao", label: "Bí đao", category: "Rau củ", aliases: ["bi dao", "bi xanh"] },
  { key: "khoai-tay", label: "Khoai tây", category: "Rau củ", aliases: ["khoai tay", "khoai"] },
  { key: "ca-rot", label: "Cà rốt", category: "Rau củ", aliases: ["ca rot"] },
  { key: "dua-leo", label: "Dưa leo", category: "Rau củ", aliases: ["dua leo", "dua chuot"] },
  { key: "gia", label: "Giá đỗ", category: "Rau củ", aliases: ["gia", "gia do", "gia dau"] },
  { key: "nam", label: "Nấm", category: "Rau củ", aliases: ["nam", "nam rom", "nam dong co", "nam kim cham"] },
  { key: "rau-thom", label: "Rau thơm", category: "Rau củ", aliases: ["rau thom", "ngo", "rau ngo", "hung que", "rau ram"] },
  { key: "sa", label: "Sả", category: "Rau củ", aliases: ["sa", "cay sa"] },
  { key: "ot", label: "Ớt", category: "Rau củ", aliases: ["ot", "ot hiem", "ot tuoi"] },
  { key: "gung", label: "Gừng", category: "Rau củ", aliases: ["gung"] },
  { key: "chanh", label: "Chanh", category: "Rau củ", aliases: ["chanh"] },
  { key: "dua", label: "Dứa", category: "Rau củ", aliases: ["dua", "thom", "khom"] },
  { key: "com", label: "Cơm nguội / gạo", category: "Gia vị & khác", aliases: ["com", "com nguoi", "gao"] },
  { key: "bun", label: "Bún", category: "Gia vị & khác", aliases: ["bun", "bun tuoi"] },
  { key: "mi", label: "Mì gói", category: "Gia vị & khác", aliases: ["mi", "mi goi", "mi tom"], allergen: "gluten" },
  { key: "banh-pho", label: "Bánh phở", category: "Gia vị & khác", aliases: ["banh pho", "pho"] },
  { key: "dau-phong", label: "Đậu phộng", category: "Gia vị & khác", aliases: ["dau phong", "lac", "dau lac"], allergen: "dau-phong" },
  { key: "nuoc-dua", label: "Nước dừa", category: "Gia vị & khác", aliases: ["nuoc dua", "dua tuoi"] },
  // Gia vị cơ bản
  { key: "nuoc-mam", label: "Nước mắm", category: "Gia vị & khác", aliases: ["nuoc mam"] },
  { key: "duong", label: "Đường", category: "Gia vị & khác", aliases: ["duong"] },
  { key: "muoi", label: "Muối", category: "Gia vị & khác", aliases: ["muoi", "bot nem", "hat nem"] },
  { key: "tieu", label: "Tiêu", category: "Gia vị & khác", aliases: ["tieu", "hat tieu"] },
  { key: "dau-an", label: "Dầu ăn", category: "Gia vị & khác", aliases: ["dau an", "mo"] },
  { key: "toi", label: "Tỏi", category: "Gia vị & khác", aliases: ["toi"] },
  { key: "hanh-tim", label: "Hành tím", category: "Gia vị & khác", aliases: ["hanh tim", "hanh kho"] },
  { key: "xi-dau", label: "Xì dầu", category: "Gia vị & khác", aliases: ["xi dau", "nuoc tuong"], allergen: "gluten" },
];

/** Bỏ dấu tiếng Việt, chữ thường, gọn khoảng trắng */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const byKey = new Map(INGREDIENTS.map((i) => [i.key, i]));

export function ingredientLabel(key: string): string {
  return byKey.get(key)?.label ?? key;
}

/**
 * Đổi chữ người dùng gõ ("Thịt lợn", "trứng gà"…) thành khóa chuẩn.
 * Ưu tiên khớp cụm dài nhất để "thịt bò" không bị hiểu là "thịt heo".
 * Không nhận ra → trả về chính chữ đã chuẩn hoá (vẫn hiển thị được dưới dạng tag).
 */
export function resolveIngredient(raw: string): { key: string; label: string; known: boolean } {
  const n = normalize(raw);
  if (!n) return { key: "", label: "", known: false };
  // "bơ" và "bò" trùng nhau khi bỏ dấu – giữ nguyên chữ gốc để không hiểu nhầm
  const collides = /^bơ(\s|$)/i.test(raw.trim());
  let best: IngredientInfo | undefined;
  let bestLen = 0;
  for (const info of INGREDIENTS) {
    for (const a of info.aliases) {
      if ((n === a || n.startsWith(a + " ") || n.endsWith(" " + a)) && a.length > bestLen) {
        best = info;
        bestLen = a.length;
      }
    }
  }
  if (best && !collides) return { key: best.key, label: best.label, known: true };
  const label = raw.trim().replace(/\s+/g, " ");
  return { key: n.replace(/\s/g, "-"), label: label.charAt(0).toUpperCase() + label.slice(1), known: false };
}

/** Tách chuỗi "trứng, cà chua và thịt heo" thành nhiều nguyên liệu */
export function splitInput(text: string): string[] {
  return text
    .split(/,|;|\+|\n| và | voi | với /i)
    .map((s) => s.trim())
    .filter(Boolean);
}

export const PANTRY_KEYS = ["nuoc-mam", "duong", "muoi", "tieu", "dau-an", "toi", "hanh-tim"];

export const ALLERGEN_OPTIONS = [
  { key: "tom", label: "Tôm" },
  { key: "hai-san", label: "Hải sản / cá" },
  { key: "dau-phong", label: "Đậu phộng" },
  { key: "trung", label: "Trứng" },
  { key: "gluten", label: "Gluten (mì, xì dầu)" },
  { key: "thit-bo", label: "Thịt bò" },
  { key: "thit-heo", label: "Thịt heo" },
];

export const QUICK_PICKS = ["trung", "ca-chua", "thit-heo", "thit-ga", "dau-hu", "rau-muong", "tom", "khoai-tay", "com", "mi"];

export type Region = "bac" | "trung" | "nam";
export type SpiceLevel = 0 | 1 | 2; // 0 không cay, 1 cay nhẹ, 2 cay
export type TimeBucket = "duoi-15" | "15-30" | "tren-30";
export type Difficulty = "Dễ" | "Trung bình" | "Khó";
export type DietTag = "chay" | "it-dau" | "giau-dam" | "khong-sua";

export interface RecipeIngredient {
  /** Khóa chuẩn hoá, khớp với lib/ingredients.ts */
  key: string;
  name: string;
  qty: string;
  /** Gia vị/đồ khô thường có sẵn trong bếp – không tính khi đo độ khớp */
  pantry?: boolean;
  /** Rau thơm, đồ trang trí – có thì ngon hơn, thiếu vẫn nấu được */
  optional?: boolean;
}

export interface RecipeStep {
  text: string;
  /** Thời gian chờ của bước (giây) – Cooking Mode sẽ hiện đồng hồ đếm */
  timer?: number;
}

export interface VideoLink {
  label: string;
  url: string;
  source: "YouTube" | "TikTok";
}

export interface Recipe {
  slug: string;
  name: string;
  description: string;
  image: string;
  /** Hai màu dùng cho ảnh minh hoạ dự phòng khi ảnh thật không tải được */
  palette: [string, string];
  region: Region;
  spice: SpiceLevel;
  prepMinutes: number;
  cookMinutes: number;
  difficulty: Difficulty;
  servings: number;
  /** Chi phí ước tính cho cả công thức (VND) */
  cost: number;
  diet: DietTag[];
  /** Thành phần dễ gây dị ứng: tom, dau-phong, sua, trung, hai-san, gluten… */
  allergens: string[];
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
  tips: string[];
  popular?: boolean;
}

export interface Preferences {
  region: Region | "tat-ca";
  spice: SpiceLevel | "tat-ca";
  time: TimeBucket | "tat-ca";
  /** Ngân sách mỗi bữa (VND), 0 = không giới hạn */
  budget: number;
  servings: number;
  diet: DietTag[];
  /** Nguyên liệu / chất gây dị ứng cần tránh (khóa chuẩn hoá) */
  avoid: string[];
  /** Coi như bếp đã có gia vị cơ bản */
  pantryReady: boolean;
}

export type MatchGroup = "nau-ngay" | "thieu-it" | "can-mua";

export interface RecipeMatch {
  recipe: Recipe;
  /** 0–100 */
  percent: number;
  have: RecipeIngredient[];
  missing: RecipeIngredient[];
  group: MatchGroup;
  /** Chi phí cho số khẩu phần người dùng chọn */
  costForServings: number;
}

export type MealSlot = "trua" | "toi";
export type WeekMenu = Record<string, Partial<Record<MealSlot, string>>>;

import type { Recipe, VideoLink } from "./types";

// Dữ liệu mẫu cho bản MVP. Giá là ước tính chợ dân sinh TP.HCM, có thể khác thực tế.
// Ảnh lấy từ Unsplash (thay bằng ảnh riêng trong /public/images khi có);
// nếu ảnh không tải được, FoodImage sẽ vẽ ảnh minh hoạ theo `palette`.
const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=75`;

export const RECIPES: Recipe[] = [
  {
    slug: "trung-chien-ca-chua",
    name: "Trứng sốt cà chua",
    description: "Món cơm nhà quốc dân: trứng mềm, sốt cà chua chua ngọt, rưới lên cơm nóng là hết nồi.",
    image: u("photo-1525351484163-7529414344d8"),
    palette: ["#E86A3E", "#F6C453"],
    region: "bac", spice: 0, prepMinutes: 5, cookMinutes: 10, difficulty: "Dễ", servings: 2, cost: 25000,
    diet: ["khong-sua"], allergens: ["trung"], popular: true,
    ingredients: [
      { key: "trung", name: "Trứng gà", qty: "4 quả" },
      { key: "ca-chua", name: "Cà chua", qty: "3 quả" },
      { key: "hanh-la", name: "Hành lá", qty: "2 nhánh", optional: true },
      { key: "hanh-tim", name: "Hành tím", qty: "1 củ", pantry: true },
      { key: "nuoc-mam", name: "Nước mắm", qty: "1 thìa canh", pantry: true },
      { key: "duong", name: "Đường", qty: "1 thìa cà phê", pantry: true },
      { key: "dau-an", name: "Dầu ăn", qty: "2 thìa canh", pantry: true },
    ],
    steps: [
      { text: "Đập trứng ra bát, thêm chút nước mắm, đánh tan. Cà chua bổ múi cau, hành lá cắt khúc." },
      { text: "Phi thơm hành tím với dầu, cho trứng vào chiên vàng hai mặt rồi cắt miếng, để riêng.", timer: 180 },
      { text: "Cho cà chua vào chảo, thêm đường và nước mắm, đảo đến khi cà chua mềm nhừ thành sốt.", timer: 300 },
      { text: "Thả trứng vào sốt, đảo nhẹ cho thấm khoảng 1 phút, rắc hành lá rồi tắt bếp.", timer: 60 },
    ],
    tips: ["Thêm nửa thìa tương cà nếu cà chua chưa đủ đỏ.", "Đánh trứng với 1 thìa nước lọc giúp trứng mềm xốp hơn."],
  },
  {
    slug: "thit-kho-trung",
    name: "Thịt kho trứng",
    description: "Ba chỉ mềm rục, trứng thấm màu cánh gián, nước kho dừa ngọt thanh – vị Tết ngày thường.",
    image: u("photo-1623689046286-01d812cc8bad"),
    palette: ["#8B4A2B", "#E0A458"],
    region: "nam", spice: 0, prepMinutes: 15, cookMinutes: 60, difficulty: "Trung bình", servings: 4, cost: 120000,
    diet: ["giau-dam", "khong-sua"], allergens: ["trung"], popular: true,
    ingredients: [
      { key: "thit-heo", name: "Thịt ba chỉ", qty: "500 g" },
      { key: "trung", name: "Trứng vịt hoặc gà", qty: "6 quả" },
      { key: "nuoc-dua", name: "Nước dừa tươi", qty: "500 ml" },
      { key: "hanh-tim", name: "Hành tím", qty: "3 củ", pantry: true },
      { key: "toi", name: "Tỏi", qty: "3 tép", pantry: true },
      { key: "nuoc-mam", name: "Nước mắm", qty: "3 thìa canh", pantry: true },
      { key: "duong", name: "Đường", qty: "2 thìa canh", pantry: true },
    ],
    steps: [
      { text: "Luộc trứng 10 phút, bóc vỏ. Thịt rửa sạch, cắt miếng vuông 3–4 cm." },
      { text: "Ướp thịt với hành tỏi băm, nước mắm, 1 thìa đường trong 15 phút.", timer: 900 },
      { text: "Thắng 1 thìa đường đến màu cánh gián, cho thịt vào đảo săn khoảng 5 phút.", timer: 300 },
      { text: "Đổ nước dừa ngập thịt, cho trứng vào, đun lửa nhỏ, hớt bọt đều tay.", timer: 2700 },
      { text: "Nêm lại vừa ăn khi nước sánh và thịt mềm. Ăn kèm dưa giá hoặc dưa leo." },
    ],
    tips: ["Không đậy kín nắp để nước kho trong.", "Kho hôm trước ăn hôm sau càng đậm vị."],
  },
  {
    slug: "canh-chua-ca",
    name: "Canh chua cá",
    description: "Nồi canh chua miền Tây với cá, dứa, cà chua và giá – chua ngọt, thơm rau ngổ.",
    image: u("photo-1547592180-85f173990554"),
    palette: ["#E9A23B", "#6E9F5B"],
    region: "nam", spice: 1, prepMinutes: 15, cookMinutes: 20, difficulty: "Trung bình", servings: 4, cost: 95000,
    diet: ["it-dau", "khong-sua"], allergens: ["hai-san"], popular: true,
    ingredients: [
      { key: "ca", name: "Cá lóc hoặc cá basa", qty: "500 g" },
      { key: "ca-chua", name: "Cà chua", qty: "2 quả" },
      { key: "dua", name: "Dứa", qty: "1/4 quả" },
      { key: "gia", name: "Giá đỗ", qty: "100 g" },
      { key: "rau-thom", name: "Rau ngổ, ngò gai", qty: "1 nắm" },
      { key: "ot", name: "Ớt", qty: "1 quả", optional: true },
      { key: "nuoc-mam", name: "Nước mắm", qty: "2 thìa canh", pantry: true },
      { key: "duong", name: "Đường", qty: "1 thìa canh", pantry: true },
    ],
    steps: [
      { text: "Cá làm sạch, cắt khúc, ướp chút nước mắm. Dứa, cà chua cắt miếng; rau thơm thái nhỏ." },
      { text: "Đun sôi 1,2 lít nước, cho dứa và cà chua vào nấu cho ra vị chua ngọt.", timer: 300 },
      { text: "Thả cá vào, nấu lửa vừa, hớt bọt cho nước trong.", timer: 600 },
      { text: "Nêm nước mắm, đường cho vừa; cho giá vào rồi tắt bếp ngay, rắc rau thơm và ớt." },
    ],
    tips: ["Có me chua thì dầm lấy nước cho vị chua tròn hơn.", "Cá cho vào khi nước đang sôi mạnh để không tanh."],
  },
  {
    slug: "rau-muong-xao-toi",
    name: "Rau muống xào tỏi",
    description: "Xanh giòn, thơm lừng tỏi phi. Năm phút là có đĩa rau cho bữa cơm.",
    image: u("photo-1512621776951-a57141f2eefd"),
    palette: ["#4E8A3A", "#C7D97A"],
    region: "bac", spice: 0, prepMinutes: 5, cookMinutes: 5, difficulty: "Dễ", servings: 3, cost: 15000,
    diet: ["chay", "khong-sua"], allergens: [],
    ingredients: [
      { key: "rau-muong", name: "Rau muống", qty: "1 bó (400 g)" },
      { key: "toi", name: "Tỏi", qty: "5 tép", pantry: true },
      { key: "muoi", name: "Hạt nêm", qty: "1/2 thìa cà phê", pantry: true },
      { key: "dau-an", name: "Dầu ăn", qty: "2 thìa canh", pantry: true },
    ],
    steps: [
      { text: "Nhặt rau, rửa sạch, để ráo. Tỏi đập dập, băm sơ." },
      { text: "Chần rau qua nước sôi có chút muối khoảng 30 giây rồi vớt ra.", timer: 30 },
      { text: "Phi tỏi vàng thơm, cho rau vào đảo lửa lớn, nêm hạt nêm, xào 1–2 phút là xong.", timer: 90 },
    ],
    tips: ["Lửa thật lớn và đảo nhanh để rau giữ màu xanh.", "Người ăn chay thay hạt nêm thường bằng hạt nêm chay."],
  },
  {
    slug: "com-chien-trung",
    name: "Cơm chiên trứng",
    description: "Giải cứu cơm nguội: hạt cơm tơi vàng, thơm hành, thêm gì cũng hợp.",
    image: u("photo-1512058564366-18510be2db19"),
    palette: ["#E8B64C", "#7FA35B"],
    region: "nam", spice: 0, prepMinutes: 5, cookMinutes: 8, difficulty: "Dễ", servings: 2, cost: 20000,
    diet: ["khong-sua"], allergens: ["trung", "gluten"], popular: true,
    ingredients: [
      { key: "com", name: "Cơm nguội", qty: "2 bát" },
      { key: "trung", name: "Trứng", qty: "2 quả" },
      { key: "hanh-la", name: "Hành lá", qty: "2 nhánh", optional: true },
      { key: "ca-rot", name: "Cà rốt", qty: "1/2 củ", optional: true },
      { key: "xi-dau", name: "Xì dầu", qty: "1 thìa canh", pantry: true },
      { key: "dau-an", name: "Dầu ăn", qty: "2 thìa canh", pantry: true },
      { key: "toi", name: "Tỏi", qty: "2 tép", pantry: true },
    ],
    steps: [
      { text: "Bóp tơi cơm nguội. Cà rốt thái hạt lựu, hành lá thái nhỏ." },
      { text: "Phi tỏi, cho cà rốt vào xào chín tới.", timer: 120 },
      { text: "Cho cơm vào đảo lửa lớn đến khi hạt cơm săn, kêu lách tách.", timer: 180 },
      { text: "Gạt cơm sang một bên, đập trứng vào khuấy rồi trộn đều với cơm, nêm xì dầu, rắc hành.", timer: 120 },
    ],
    tips: ["Cơm để tủ lạnh qua đêm chiên ngon nhất.", "Thêm lạp xưởng hoặc tôm nếu có sẵn."],
  },
  {
    slug: "ga-xao-sa-ot",
    name: "Gà xào sả ớt",
    description: "Gà săn chắc, thơm nồng sả và cay the ớt – đưa cơm cực kỳ.",
    image: u("photo-1598515214211-89d3c73ae83b"),
    palette: ["#C8752F", "#D8C45A"],
    region: "trung", spice: 2, prepMinutes: 15, cookMinutes: 15, difficulty: "Dễ", servings: 3, cost: 85000,
    diet: ["giau-dam", "khong-sua"], allergens: [],
    ingredients: [
      { key: "thit-ga", name: "Đùi gà chặt miếng", qty: "500 g" },
      { key: "sa", name: "Sả", qty: "4 cây" },
      { key: "ot", name: "Ớt", qty: "2–3 quả" },
      { key: "toi", name: "Tỏi", qty: "4 tép", pantry: true },
      { key: "nuoc-mam", name: "Nước mắm", qty: "2 thìa canh", pantry: true },
      { key: "duong", name: "Đường", qty: "1 thìa canh", pantry: true },
      { key: "dau-an", name: "Dầu ăn", qty: "2 thìa canh", pantry: true },
    ],
    steps: [
      { text: "Sả, tỏi, ớt băm nhỏ. Ướp gà với nửa phần sả tỏi, nước mắm, đường trong 15 phút.", timer: 900 },
      { text: "Phi phần sả ớt còn lại đến vàng giòn, vớt ra một nửa để rắc cuối." },
      { text: "Cho gà vào xào lửa lớn cho săn, sau đó hạ lửa, đậy nắp om cho chín.", timer: 600 },
      { text: "Mở nắp, đảo lửa lớn cho gà khô se, rắc sả phi giòn lên trên.", timer: 120 },
    ],
    tips: ["Ăn không cay thì bỏ hạt ớt hoặc dùng ớt sừng.", "Thêm 1 thìa nước màu để gà lên màu đẹp."],
  },
  {
    slug: "canh-bi-dao-tom",
    name: "Canh bí đao nấu tôm",
    description: "Canh thanh mát ngày nóng, ngọt tự nhiên từ tôm tươi.",
    image: u("photo-1604908554007-087b58d2b2cd"),
    palette: ["#8DB580", "#F2A07B"],
    region: "bac", spice: 0, prepMinutes: 10, cookMinutes: 12, difficulty: "Dễ", servings: 3, cost: 60000,
    diet: ["it-dau", "khong-sua"], allergens: ["tom", "hai-san"],
    ingredients: [
      { key: "bi-dao", name: "Bí đao", qty: "500 g" },
      { key: "tom", name: "Tôm tươi", qty: "200 g" },
      { key: "hanh-la", name: "Hành lá", qty: "2 nhánh", optional: true },
      { key: "hanh-tim", name: "Hành tím", qty: "1 củ", pantry: true },
      { key: "muoi", name: "Hạt nêm", qty: "1 thìa cà phê", pantry: true },
    ],
    steps: [
      { text: "Bí gọt vỏ, cắt miếng vừa ăn. Tôm bóc vỏ, bỏ chỉ, băm sơ." },
      { text: "Phi hành tím, cho tôm vào xào thơm, nêm chút hạt nêm.", timer: 90 },
      { text: "Đổ 1 lít nước, đun sôi rồi thả bí vào nấu đến khi bí trong.", timer: 480 },
      { text: "Nêm vừa ăn, rắc hành lá và tiêu." },
    ],
    tips: ["Không nấu bí quá lâu kẻo nát.", "Thay tôm bằng thịt băm nếu nhà có người dị ứng tôm."],
  },
  {
    slug: "dau-hu-sot-ca-chua",
    name: "Đậu hũ sốt cà chua",
    description: "Đậu chiên vàng mềm, thấm sốt cà chua – rẻ, nhanh và chay được.",
    image: u("photo-1546069901-ba9599a7e63c"),
    palette: ["#D9542B", "#F2D7A0"],
    region: "bac", spice: 0, prepMinutes: 5, cookMinutes: 15, difficulty: "Dễ", servings: 3, cost: 25000,
    diet: ["chay", "khong-sua"], allergens: [],
    ingredients: [
      { key: "dau-hu", name: "Đậu hũ", qty: "4 bìa" },
      { key: "ca-chua", name: "Cà chua", qty: "3 quả" },
      { key: "hanh-la", name: "Hành lá", qty: "2 nhánh", optional: true },
      { key: "muoi", name: "Hạt nêm", qty: "1 thìa cà phê", pantry: true },
      { key: "duong", name: "Đường", qty: "1 thìa cà phê", pantry: true },
      { key: "dau-an", name: "Dầu ăn", qty: "3 thìa canh", pantry: true },
    ],
    steps: [
      { text: "Đậu cắt miếng vuông, thấm khô. Cà chua thái hạt lựu." },
      { text: "Chiên đậu vàng đều các mặt, vớt ra.", timer: 360 },
      { text: "Xào cà chua với chút dầu, đường, hạt nêm và vài thìa nước đến khi sệt.", timer: 300 },
      { text: "Cho đậu vào, rim lửa nhỏ để thấm sốt, rắc hành lá.", timer: 180 },
    ],
    tips: ["Chay hoàn toàn: dùng hạt nêm chay, bỏ hành lá nếu ăn chay ngũ vị."],
  },
  {
    slug: "mi-xao-bo",
    name: "Mì xào bò rau cải",
    description: "Từ gói mì quen thuộc thành bữa trưa đủ chất trong 15 phút.",
    image: u("photo-1569718212165-3a8278d5f624"),
    palette: ["#C99A4B", "#5E8C4A"],
    region: "nam", spice: 1, prepMinutes: 5, cookMinutes: 10, difficulty: "Dễ", servings: 2, cost: 55000,
    diet: ["giau-dam", "khong-sua"], allergens: ["gluten"],
    ingredients: [
      { key: "mi", name: "Mì gói", qty: "2 gói" },
      { key: "thit-bo", name: "Thịt bò thái mỏng", qty: "150 g" },
      { key: "cai-xanh", name: "Cải ngọt", qty: "200 g" },
      { key: "toi", name: "Tỏi", qty: "3 tép", pantry: true },
      { key: "xi-dau", name: "Xì dầu", qty: "1 thìa canh", pantry: true },
      { key: "dau-an", name: "Dầu ăn", qty: "2 thìa canh", pantry: true },
    ],
    steps: [
      { text: "Trụng mì vừa chín tới, xả nước lạnh, để ráo. Ướp bò với tỏi băm, chút xì dầu." },
      { text: "Xào bò lửa thật lớn đến tái thì gắp ra.", timer: 60 },
      { text: "Xào cải đến xanh mềm, cho mì vào cùng gói gia vị, đảo đều.", timer: 120 },
      { text: "Trả bò vào, đảo nhanh 30 giây rồi tắt bếp.", timer: 30 },
    ],
    tips: ["Dùng một nửa gói gia vị để đỡ mặn."],
  },
  {
    slug: "suon-ram-man",
    name: "Sườn ram mặn",
    description: "Sườn non ram keo, mặn ngọt, cạnh giòn nhẹ – món của mâm cơm miền Trung.",
    image: u("photo-1544025162-d76694265947"),
    palette: ["#9C4A22", "#E8B26A"],
    region: "trung", spice: 1, prepMinutes: 10, cookMinutes: 35, difficulty: "Trung bình", servings: 3, cost: 110000,
    diet: ["giau-dam", "khong-sua"], allergens: [],
    ingredients: [
      { key: "suon", name: "Sườn non", qty: "500 g" },
      { key: "hanh-tim", name: "Hành tím", qty: "3 củ", pantry: true },
      { key: "toi", name: "Tỏi", qty: "3 tép", pantry: true },
      { key: "ot", name: "Ớt", qty: "1 quả", optional: true },
      { key: "nuoc-mam", name: "Nước mắm", qty: "2 thìa canh", pantry: true },
      { key: "duong", name: "Đường", qty: "2 thìa canh", pantry: true },
    ],
    steps: [
      { text: "Sườn chặt miếng nhỏ, chần sơ cho sạch rồi để ráo." },
      { text: "Chiên sườn vàng các mặt.", timer: 480 },
      { text: "Thắng đường thành nước màu, cho hành tỏi băm và sườn vào đảo đều.", timer: 120 },
      { text: "Thêm nước mắm và nửa chén nước, ram lửa nhỏ đến khi nước sệt bám đều sườn.", timer: 1200 },
    ],
    tips: ["Rắc thêm tiêu và hành phi trước khi tắt bếp."],
  },
  {
    slug: "pho-bo-nhanh",
    name: "Phở bò tái nhanh",
    description: "Phiên bản phở gọn cho bếp nhà: nước dùng gừng nướng, bò tái mềm.",
    image: u("photo-1582878826629-29b7ad1cdc43"),
    palette: ["#B5673A", "#F3E1B9"],
    region: "bac", spice: 0, prepMinutes: 15, cookMinutes: 45, difficulty: "Khó", servings: 4, cost: 180000,
    diet: ["giau-dam", "khong-sua"], allergens: [],
    ingredients: [
      { key: "banh-pho", name: "Bánh phở", qty: "800 g" },
      { key: "thit-bo", name: "Thịt bò (thăn) + xương", qty: "300 g + 500 g" },
      { key: "gung", name: "Gừng", qty: "1 nhánh" },
      { key: "hanh-la", name: "Hành lá, hành tây", qty: "1 bó + 1 củ" },
      { key: "rau-thom", name: "Rau thơm, ngò gai", qty: "1 nắm" },
      { key: "chanh", name: "Chanh", qty: "1 quả" },
      { key: "nuoc-mam", name: "Nước mắm", qty: "3 thìa canh", pantry: true },
      { key: "muoi", name: "Muối", qty: "1 thìa cà phê", pantry: true },
    ],
    steps: [
      { text: "Nướng gừng và hành tây đến cháy cạnh. Xương bò chần sạch." },
      { text: "Hầm xương với gừng, hành nướng, hoa hồi quế (nếu có) lửa nhỏ.", timer: 2400 },
      { text: "Nêm nước mắm, muối. Thăn bò thái thật mỏng." },
      { text: "Trụng bánh phở, xếp bò sống lên, chan nước dùng sôi già, thêm hành rau, vắt chanh." },
    ],
    tips: ["Để thịt vào ngăn đá 20 phút sẽ dễ thái mỏng.", "Dùng nồi áp suất rút thời gian hầm còn 20 phút."],
  },
  {
    slug: "nam-xao-chay",
    name: "Nấm xào cải ngọt",
    description: "Đĩa xào chay ngọt thanh, đầy đặn, 10 phút là xong.",
    image: u("photo-1540420773420-3366772f4999"),
    palette: ["#7A6248", "#8CB369"],
    region: "nam", spice: 0, prepMinutes: 5, cookMinutes: 7, difficulty: "Dễ", servings: 2, cost: 30000,
    diet: ["chay", "it-dau", "khong-sua"], allergens: ["gluten"],
    ingredients: [
      { key: "nam", name: "Nấm rơm hoặc nấm đông cô", qty: "200 g" },
      { key: "cai-xanh", name: "Cải ngọt", qty: "300 g" },
      { key: "ca-rot", name: "Cà rốt", qty: "1/2 củ" },
      { key: "xi-dau", name: "Xì dầu", qty: "1 thìa canh", pantry: true },
      { key: "toi", name: "Tỏi", qty: "2 tép", pantry: true },
      { key: "dau-an", name: "Dầu ăn", qty: "1 thìa canh", pantry: true },
    ],
    steps: [
      { text: "Nấm rửa nhẹ, cắt đôi. Cải cắt khúc, cà rốt thái lát mỏng." },
      { text: "Phi tỏi, xào cà rốt và nấm đến khi nấm ra nước.", timer: 180 },
      { text: "Cho cải vào, nêm xì dầu, đảo lửa lớn đến khi cải chín tới.", timer: 120 },
    ],
    tips: ["Chay ngũ vị: bỏ tỏi, phi với gừng thái sợi."],
  },
  {
    slug: "bun-thit-nuong",
    name: "Bún thịt nướng chảo",
    description: "Thịt nướng sả thơm bằng chảo, bún tươi, rau sống và nước mắm chua ngọt.",
    image: u("photo-1559314809-0d155014e29e"),
    palette: ["#B86B3A", "#9CC26B"],
    region: "nam", spice: 1, prepMinutes: 25, cookMinutes: 15, difficulty: "Trung bình", servings: 3, cost: 105000,
    diet: ["giau-dam", "khong-sua"], allergens: ["dau-phong"],
    ingredients: [
      { key: "bun", name: "Bún tươi", qty: "600 g" },
      { key: "thit-heo", name: "Thịt nạc vai", qty: "400 g" },
      { key: "sa", name: "Sả", qty: "2 cây" },
      { key: "dua-leo", name: "Dưa leo", qty: "1 quả" },
      { key: "rau-thom", name: "Rau sống các loại", qty: "1 rổ nhỏ" },
      { key: "dau-phong", name: "Đậu phộng rang", qty: "2 thìa canh" },
      { key: "chanh", name: "Chanh", qty: "1 quả" },
      { key: "nuoc-mam", name: "Nước mắm", qty: "4 thìa canh", pantry: true },
      { key: "duong", name: "Đường", qty: "3 thìa canh", pantry: true },
      { key: "toi", name: "Tỏi", qty: "3 tép", pantry: true },
    ],
    steps: [
      { text: "Thịt thái mỏng, ướp sả tỏi băm, nước mắm, đường, chút dầu trong 20 phút.", timer: 1200 },
      { text: "Pha nước mắm: 2 nước mắm, 2 đường, 1 chanh, 4 nước, thêm tỏi ớt." },
      { text: "Áp chảo thịt lửa vừa đến khi xém cạnh và chín.", timer: 480 },
      { text: "Xếp bún, rau, dưa leo, thịt vào tô, rắc đậu phộng, chan nước mắm." },
    ],
    tips: ["Dùng nồi chiên không dầu 200°C khoảng 12 phút cũng rất ngon."],
  },
  {
    slug: "trung-hap-thit",
    name: "Trứng hấp thịt băm",
    description: "Mềm mịn, ngọt thịt, rất hợp cho bé và người lớn tuổi.",
    image: u("photo-1482049016688-2d3e1b311543"),
    palette: ["#F0C35A", "#B9793E"],
    region: "bac", spice: 0, prepMinutes: 10, cookMinutes: 20, difficulty: "Dễ", servings: 3, cost: 40000,
    diet: ["giau-dam", "it-dau", "khong-sua"], allergens: ["trung"],
    ingredients: [
      { key: "trung", name: "Trứng", qty: "4 quả" },
      { key: "thit-bam", name: "Thịt băm", qty: "200 g" },
      { key: "hanh-la", name: "Hành lá", qty: "2 nhánh", optional: true },
      { key: "nam", name: "Mộc nhĩ / nấm", qty: "1 ít", optional: true },
      { key: "nuoc-mam", name: "Nước mắm", qty: "1 thìa canh", pantry: true },
      { key: "tieu", name: "Tiêu", qty: "1 ít", pantry: true },
    ],
    steps: [
      { text: "Trộn đều thịt băm, trứng, hành lá, nấm thái nhỏ, nước mắm và tiêu." },
      { text: "Đổ vào bát chịu nhiệt, hấp cách thủy lửa vừa.", timer: 1200 },
      { text: "Lấy tăm xiên thử, không còn nước đục là chín. Rắc thêm hành lá." },
    ],
    tips: ["Lót khăn trên nắp nồi hấp để hơi nước không nhỏ xuống mặt trứng."],
  },
];

export function getRecipe(slug: string): Recipe | undefined {
  return RECIPES.find((r) => r.slug === slug);
}

export function totalMinutes(r: Recipe): number {
  return r.prepMinutes + r.cookMinutes;
}

export const REGION_LABEL = { bac: "Miền Bắc", trung: "Miền Trung", nam: "Miền Nam" } as const;
export const SPICE_LABEL = ["Không cay", "Cay nhẹ", "Cay"] as const;
export const DIET_LABEL = { chay: "Món chay", "it-dau": "Ít dầu mỡ", "giau-dam": "Giàu đạm", "khong-sua": "Không sữa" } as const;

/** Liên kết tìm video thật trên YouTube/TikTok – không giả mạo video cụ thể */
export function videoLinks(r: Recipe): VideoLink[] {
  const q = encodeURIComponent(`cách làm ${r.name.toLowerCase()}`);
  return [
    { source: "YouTube", label: `Video hướng dẫn “${r.name}” trên YouTube`, url: `https://www.youtube.com/results?search_query=${q}` },
    { source: "TikTok", label: `Mẹo nhanh “${r.name}” trên TikTok`, url: `https://www.tiktok.com/search?q=${q}` },
  ];
}

export function formatVND(n: number): string {
  if (n >= 1000) return `${Math.round(n / 1000).toLocaleString("vi-VN")}k`;
  return `${n.toLocaleString("vi-VN")}đ`;
}

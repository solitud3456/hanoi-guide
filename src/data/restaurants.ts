import type { Restaurant } from "./types";
import { foods } from "./foods";

/**
 * Restaurants.
 *
 * Verified, dish-matched Hà Nội eateries: every food in foods.ts links to at
 * least four of these, and each is matched to the specific dish it is actually
 * known for (eel specialists under miến lươn, ngan specialists under bún ngan,
 * home-style cơm Bắc / cơm niêu places under the rice braises, and so on).
 *
 * Fields are real: name, area (district), address (street), description (the
 * one-line note), tags (1 to 3 short flags derived from the note), and mapLink
 * (the exact Google Maps search URL; RestaurantCard opens it in a new tab).
 *
 * relatedFoodSlugs is NOT authored here. It is derived as the inverse of
 * foods.ts (a restaurant relates to a food when that food lists this restaurant
 * in its restaurantSlugs), keeping the food <-> restaurant wiring in one place.
 * To change what a restaurant serves, edit the relevant food's restaurantSlugs.
 *
 * Restaurants shared across dishes (e.g. Bún Chả Hương Liên under bún chả and
 * nem rán, Xôi Yến under both xôi dishes, the cơm niêu places under cá kho tộ
 * and thịt kho tàu) appear once here under their first dish. No em dashes.
 */

type RestaurantSeed = Omit<Restaurant, "relatedFoodSlugs" | "image">;

const seeds: RestaurantSeed[] = [
  // ---- Phở Bò ----
  {
    name: "Phở Gia Truyền Bát Đàn",
    slug: "pho-gia-truyen-bat-dan",
    area: "Hoàn Kiếm",
    address: "49 Bát Đàn, Cửa Đông",
    description:
      "70+ year institution, queue and pay-yourself, clear MSG-free broth.",
    tags: ["70+ years", "queue early", "clear broth"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Ph%E1%BB%9F%20Gia%20Truy%E1%BB%81n%20B%C3%A1t%20%C4%90%C3%A0n%2049%20B%C3%A1t%20%C4%90%C3%A0n%20Ho%C3%A0n%20Ki%E1%BA%BFm",
  },
  {
    name: "Phở Thìn Lò Đúc",
    slug: "pho-thin-lo-duc",
    area: "Hai Bà Trưng",
    address: "13 Lò Đúc",
    description:
      "Famous phở tái lăn, beef stir-fried with garlic before serving, rich broth.",
    tags: ["phở tái lăn", "rich broth"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Ph%E1%BB%9F%20Th%C3%ACn%2013%20L%C3%B2%20%C4%90%C3%BAc",
  },
  {
    name: "Phở 10 Lý Quốc Sư",
    slug: "pho-10-ly-quoc-su",
    area: "Hoàn Kiếm",
    address: "10 Lý Quốc Sư",
    description: "Clear sweet broth, beautifully sliced beef, the original branch.",
    tags: ["clear broth", "original branch"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Ph%E1%BB%9F%2010%20L%C3%BD%20Qu%E1%BB%91c%20S%C6%B0",
  },
  {
    name: "Phở Sướng",
    slug: "pho-suong",
    area: "Hoàn Kiếm",
    address: "24B ngõ Trung Yên",
    description: "Traditional Hanoi flavor, prized tender beef.",
    tags: ["traditional", "tender beef"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Ph%E1%BB%9F%20S%C6%B0%E1%BB%9Bng%20Trung%20Y%C3%AAn",
  },
  {
    name: "Phở Gánh Hàng Chiếu",
    slug: "pho-ganh-hang-chieu",
    area: "Hoàn Kiếm",
    address: "ngã tư Hàng Chiếu / Hàng Đường",
    description: "Pre-dawn street phở, roughly 3am to 7am.",
    tags: ["pre-dawn", "street phở"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Ph%E1%BB%9F%20G%C3%A1nh%20H%C3%A0ng%20Chi%E1%BA%BFu",
  },

  // ---- Bún Chả (bun-cha-huong-lien and bun-cha-dac-kim also serve nem rán) ----
  {
    name: "Bún Chả Hương Liên",
    slug: "bun-cha-huong-lien",
    area: "Hai Bà Trưng",
    address: "24 Lê Văn Hưu",
    description:
      "The Obama and Bourdain spot (2016), Michelin Selected, the Combo Obama.",
    tags: ["Obama & Bourdain", "Michelin Selected"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20Ch%E1%BA%A3%20H%C6%B0%C6%A1ng%20Li%C3%AAn%2024%20L%C3%AA%20V%C4%83n%20H%C6%B0u",
  },
  {
    name: "Bún Chả Đắc Kim",
    slug: "bun-cha-dac-kim",
    area: "Hoàn Kiếm",
    address: "1 Hàng Mành",
    description: "Since 1966, Michelin Selected, big chả viên and nem cua bể.",
    tags: ["since 1966", "Michelin Selected", "nem cua bể"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20Ch%E1%BA%A3%20%C4%90%E1%BA%AFc%20Kim%201%20H%C3%A0ng%20M%C3%A0nh",
  },
  {
    name: "Bún Chả Ngõ 74 Hàng Quạt",
    slug: "bun-cha-74-hang-quat",
    area: "Hoàn Kiếm",
    address: "74 Hàng Quạt",
    description: "Hand-fanned charcoal grilling in a narrow lane, 20+ years.",
    tags: ["charcoal grilled", "20+ years"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20Ch%E1%BA%A3%2074%20H%C3%A0ng%20Qu%E1%BA%A1t",
  },
  {
    name: "Bún Chả Tuyết 34 Hàng Than",
    slug: "bun-cha-tuyet-34-hang-than",
    area: "Ba Đình",
    address: "34 Hàng Than",
    description: "Michelin Bib Gourmand, also chả xương sông.",
    tags: ["Bib Gourmand", "chả xương sông"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20Ch%E1%BA%A3%20Tuy%E1%BA%BFt%2034%20H%C3%A0ng%20Than",
  },
  {
    name: "Bún Chả Ta",
    slug: "bun-cha-ta",
    area: "Hoàn Kiếm",
    address: "21 Nguyễn Hữu Huân",
    description: "Michelin guide listed, popular for nem rán.",
    tags: ["Michelin guide", "nem rán"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20Ch%E1%BA%A3%20Ta%2021%20Nguy%E1%BB%85n%20H%E1%BB%AFu%20Hu%C3%A2n",
  },

  // ---- Chả Cá ----
  {
    name: "Chả Cá Lã Vọng",
    slug: "cha-ca-la-vong",
    area: "Hoàn Kiếm",
    address: "14 phố Chả Cá",
    description:
      "Opened 1871, original family across five generations, the street is named after it.",
    tags: ["opened 1871", "five generations"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Ch%E1%BA%A3%20C%C3%A1%20L%C3%A3%20V%E1%BB%8Dng%2014%20Ch%E1%BA%A3%20C%C3%A1",
  },
  {
    name: "Chả Cá Thăng Long",
    slug: "cha-ca-thang-long",
    area: "Hoàn Kiếm",
    address: "19 and 21 Đường Thành",
    description: "Since 1998, fresh cá lăng cooked at the table.",
    tags: ["since 1998", "cá lăng"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Ch%E1%BA%A3%20C%C3%A1%20Th%C4%83ng%20Long%2019%20%C4%90%C6%B0%E1%BB%9Dng%20Th%C3%A0nh",
  },
  {
    name: "Chả Cá Lão Ngư",
    slug: "cha-ca-lao-ngu",
    area: "Đống Đa",
    address: "171 Thái Hà",
    description: "Refined space, reasonable price, focused chả cá menu.",
    tags: ["refined", "good value"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Ch%E1%BA%A3%20C%C3%A1%20L%C3%A3o%20Ng%C6%B0%20171%20Th%C3%A1i%20H%C3%A0",
  },
  {
    name: "Chả Cá Ông Già",
    slug: "cha-ca-ong-gia",
    area: "Hoàn Kiếm",
    address: "tầng 9, 18 Lý Thường Kiệt",
    description: "High-floor views, family recipe, mắm tôm dipping.",
    tags: ["high-floor views", "family recipe"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Ch%E1%BA%A3%20C%C3%A1%20%C3%94ng%20Gi%C3%A0%2018%20L%C3%BD%20Th%C6%B0%E1%BB%9Dng%20Ki%E1%BB%87t",
  },

  // ---- Bún Thang ----
  {
    name: "Bún Thang Bà Đức",
    slug: "bun-thang-ba-duc",
    area: "Hoàn Kiếm",
    address: "48 Cầu Gỗ",
    description: "30+ years, clear sweet broth, up to 500 bowls a day.",
    tags: ["30+ years", "clear broth"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20Thang%20B%C3%A0%20%C4%90%E1%BB%A9c%2048%20C%E1%BA%A7u%20G%E1%BB%97",
  },
  {
    name: "Bún Thang 29 Hàng Hành",
    slug: "bun-thang-29-hang-hanh",
    area: "Hoàn Kiếm",
    address: "29 Hàng Hành",
    description: "Near the lake, dried-shrimp broth, busiest mid-morning.",
    tags: ["near the lake", "dried-shrimp broth"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20Thang%2029%20H%C3%A0ng%20H%C3%A0nh",
  },
  {
    name: "Bún Thang Lãn Ông",
    slug: "bun-thang-lan-ong",
    area: "Hoàn Kiếm",
    address: "16 Lãn Ông",
    description: "Spacious, crystal-clear carefully skimmed chicken broth.",
    tags: ["spacious", "clear broth"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20Thang%20L%C3%A3n%20%C3%94ng%2016%20L%C3%A3n%20%C3%94ng",
  },
  {
    name: "Quán Cũ Bún Thang",
    slug: "quan-cu-bun-thang",
    area: "Ba Đình",
    address: "Phan Đình Phùng",
    description: "Traditional, well-presented bún thang.",
    tags: ["traditional", "well presented"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Qu%C3%A1n%20C%C5%A9%20b%C3%Ban%20thang%20Phan%20%C4%90%C3%ACnh%20Ph%C3%B9ng",
  },

  // ---- Bún Riêu Cua ----
  {
    name: "Bún Riêu Cua Cầu Gỗ",
    slug: "bun-rieu-cua-cau-go",
    area: "Hoàn Kiếm",
    address: "42 Cầu Gỗ",
    description: "Old Quarter favorite, loaded toppings, open late.",
    tags: ["Old Quarter", "open late"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20Ri%C3%AAu%20Cua%2042%20C%E1%BA%A7u%20G%E1%BB%97",
  },
  {
    name: "Bún Riêu Cô Hoàn",
    slug: "bun-rieu-co-hoan",
    area: "Hoàn Kiếm",
    address: "14 Hàng Lược",
    description: "Featured in Le Figaro, strong crab flavor.",
    tags: ["Le Figaro", "strong crab"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20Ri%C3%AAu%20C%C3%B4%20Ho%C3%A0n%2014%20H%C3%A0ng%20L%C6%B0%E1%BB%A3c",
  },
  {
    name: "Bún Riêu Huyền Thu",
    slug: "bun-rieu-huyen-thu",
    area: "Hoàn Kiếm",
    address: "2F Quang Trung",
    description: "30+ years, many toppings (ốc, bò, giò tai).",
    tags: ["30+ years", "many toppings"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20Ri%C3%AAu%20Huy%E1%BB%81n%20Thu%202F%20Quang%20Trung",
  },
  {
    name: "Bún Riêu Thu ngõ Thọ Xương",
    slug: "bun-rieu-thu-tho-xuong",
    area: "Hoàn Kiếm",
    address: "ngõ Thọ Xương, near Nhà Thờ Lớn",
    description: "Featured on CNN.",
    tags: ["on CNN", "near the cathedral"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20Ri%C3%AAu%20Thu%20ng%C3%B5%20Th%E1%BB%8D%20X%C6%B0%C6%A1ng",
  },

  // ---- Miến Lươn ----
  {
    name: "Miến Lươn Đông Thịnh",
    slug: "mien-luon-dong-thinh",
    area: "Hoàn Kiếm",
    address: "87 Hàng Điếu, Cửa Đông",
    description: "Michelin Bib Gourmand 2024, opened 1984, eel-only menu.",
    tags: ["Bib Gourmand 2024", "since 1984", "eel only"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Mi%E1%BA%BFn%20L%C6%B0%C6%A1n%20%C4%90%C3%B4ng%20Th%E1%BB%8Bnh%2087%20H%C3%A0ng%20%C4%90i%E1%BA%BFu",
  },
  {
    name: "Miến Lươn Chân Cầm",
    slug: "mien-luon-chan-cam",
    area: "Hoàn Kiếm",
    address: "phố Chân Cầm",
    description: "Michelin Bib Gourmand 2025, founded 1987, up to 300 bowls a day.",
    tags: ["Bib Gourmand 2025", "since 1987"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Mi%E1%BA%BFn%20L%C6%B0%C6%A1n%20Ch%C3%A2n%20C%E1%BA%A7m",
  },
  {
    name: "Miến Lươn 42 Thái Hà",
    slug: "mien-luon-42-thai-ha",
    area: "Đống Đa",
    address: "42 Thái Hà",
    description: "Rich, fragrant field-eel, open all day.",
    tags: ["field eel", "open all day"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Mi%E1%BA%BFn%20L%C6%B0%C6%A1n%2042%20Th%C3%A1i%20H%C3%A0",
  },
  {
    name: "Miến Lươn 9 Nguyễn Chế Nghĩa",
    slug: "mien-luon-9-nguyen-che-nghia",
    area: "Hoàn Kiếm",
    address: "9 Nguyễn Chế Nghĩa",
    description: "Morning-only, sells out by 9am.",
    tags: ["morning only", "sells out by 9am"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Mi%E1%BA%BFn%20L%C6%B0%C6%A1n%209%20Nguy%E1%BB%85n%20Ch%E1%BA%BF%20Ngh%C4%A9a",
  },

  // ---- Bún Mọc ----
  {
    name: "Bún Mọc Thủy",
    slug: "bun-moc-thuy",
    area: "Hoàn Kiếm",
    address: "10C ngõ Đào Duy Từ",
    description: "Often called Hanoi's best bún mọc, mọc made on-site.",
    tags: ["best bún mọc", "made on-site"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20M%E1%BB%8Dc%20Th%E1%BB%A7y%2010C%20%C4%90%C3%A0o%20Duy%20T%E1%BB%AB",
  },
  {
    name: "Bún Mọc Hàng Lược",
    slug: "bun-moc-hang-luoc",
    area: "Hoàn Kiếm",
    address: "57 Hàng Lược",
    description: "Operating since 1986, traditional flavor.",
    tags: ["since 1986", "traditional"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20M%E1%BB%8Dc%20H%C3%A0ng%20L%C6%B0%E1%BB%A3c%2057%20H%C3%A0ng%20L%C6%B0%E1%BB%A3c",
  },
  {
    name: "Bún Mọc Hàng Trống",
    slug: "bun-moc-hang-trong",
    area: "Hoàn Kiếm",
    address: "11 Hàng Trống",
    description: "Distinctive with chicken and bamboo shoots.",
    tags: ["chicken & bamboo"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20M%E1%BB%8Dc%20H%C3%A0ng%20Tr%E1%BB%91ng%2011%20H%C3%A0ng%20Tr%E1%BB%91ng",
  },
  {
    name: "Bún Mọc Xã Đàn",
    slug: "bun-moc-xa-dan",
    area: "Đống Đa",
    address: "63 Xã Đàn",
    description: "Sour-broth bún mọc sườn with móng giò.",
    tags: ["sour broth", "móng giò"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20M%E1%BB%8Dc%20X%C3%A3%20%C4%90%C3%A0n%2063%20X%C3%A3%20%C4%90%C3%A0n",
  },

  // ---- Bún Ốc ----
  {
    name: "Bún Ốc Cô Huệ",
    slug: "bun-oc-co-hue",
    area: "Hoàn Kiếm",
    address: "43 Nguyễn Siêu",
    description: "30+ years, both hot and cold bún ốc.",
    tags: ["30+ years", "hot & cold"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20%E1%BB%90c%20C%C3%B4%20Hu%E1%BB%87%2043%20Nguy%E1%BB%85n%20Si%C3%AAu",
  },
  {
    name: "Bún Ốc Bà Lương",
    slug: "bun-oc-ba-luong",
    area: "Đống Đa",
    address: "ngõ 191 Khương Thượng",
    description: "40+ years, renowned cold bún ốc nguội.",
    tags: ["40+ years", "cold bún ốc"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20%E1%BB%90c%20B%C3%A0%20L%C6%B0%C6%A1ng%20191%20Kh%C6%B0%C6%A1ng%20Th%C6%B0%E1%BB%A3ng",
  },
  {
    name: "Bún Ốc Nguội Ô Quan Chưởng",
    slug: "bun-oc-nguoi-o-quan-chuong",
    area: "Hoàn Kiếm",
    address: "1 Hàng Chiếu",
    description: "Famous old-style cold bún ốc.",
    tags: ["old-style", "cold bún ốc"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20%E1%BB%90c%20Ngu%E1%BB%99i%20%C3%94%20Quan%20Ch%C6%B0%E1%BB%9Fng%201%20H%C3%A0ng%20Chi%E1%BA%BFu",
  },
  {
    name: "Bún Ốc Cô Huê Đặng Dung",
    slug: "bun-oc-co-hue-dang-dung",
    area: "Ba Đình",
    address: "26 Đặng Dung",
    description: "Simple, elegant old-Hanoi style, hot and cold.",
    tags: ["old-Hanoi style", "hot & cold"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20%E1%BB%90c%20C%C3%B4%20Hu%C3%AA%2026%20%C4%90%E1%BA%B7ng%20Dung",
  },

  // ---- Bún Ngan ----
  {
    name: "Bún Ngan Nhàn",
    slug: "bun-ngan-nhan",
    area: "Hoàn Kiếm",
    address: "14 ngõ Trung Yên",
    description: "Famous ngan stall, sweet broth, firm duck, hand-made mọc.",
    tags: ["famous stall", "firm duck"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20Ngan%20Nh%C3%A0n%20ng%C3%B5%20Trung%20Y%C3%AAn",
  },
  {
    name: "Bún Ngan Huyền Anh",
    slug: "bun-ngan-huyen-anh",
    area: "Hai Bà Trưng",
    address: "39B Nguyễn Du",
    description: "Generous bowls, popular with visitors.",
    tags: ["generous bowls", "visitor favorite"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20Ngan%20Huy%E1%BB%81n%20Anh%2039B%20Nguy%E1%BB%85n%20Du",
  },
  {
    name: "Hạnh Ngan Dé",
    slug: "hanh-ngan-de",
    area: "Ba Đình",
    address: "72 Cửa Bắc",
    description: "Known for giant bún ngan and ngan cháy tỏi.",
    tags: ["giant bún ngan", "ngan cháy tỏi"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=H%E1%BA%A1nh%20Ngan%20D%C3%A9%2072%20C%E1%BB%ADa%20B%E1%BA%AFc",
  },
  {
    name: "Bún Ngan Bà Hằng",
    slug: "bun-ngan-ba-hang",
    area: "Cầu Giấy",
    address: "Ki ốt 3, chợ Nghĩa Tân",
    description: "Famous for bún and miến ngan trộn (dry style).",
    tags: ["dry-style trộn", "market stall"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20Ngan%20B%C3%A0%20H%E1%BA%B1ng%20ch%E1%BB%A3%20Ngh%C4%A9a%20T%C3%A2n",
  },

  // ---- Bún Cá ----
  {
    name: "Bún Cá Sâm Cây Si",
    slug: "bun-ca-sam-cay-si",
    area: "Hoàn Kiếm",
    address: "5 ngõ Trung Yên",
    description: "20+ years, signature cá cuốn thịt.",
    tags: ["20+ years", "cá cuốn thịt"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20C%C3%A1%20S%C3%A2m%20C%C3%A2y%20Si%205%20ng%C3%B5%20Trung%20Y%C3%AAn",
  },
  {
    name: "Bún Cá Văn",
    slug: "bun-ca-van",
    area: "Ba Đình",
    address: "phố Quán Thánh",
    description: "Featured on CNN, crisp fried fish.",
    tags: ["on CNN", "crisp fish"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20C%C3%A1%20V%C4%83n%20Qu%C3%A1n%20Th%C3%A1nh",
  },
  {
    name: "Bún Cá Lam",
    slug: "bun-ca-lam",
    area: "Hoàn Kiếm",
    address: "15 Hàng Chiếu",
    description: "Crisp chả cá, also lẩu cá măng cay.",
    tags: ["crisp chả cá", "lẩu cá"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20C%C3%A1%20Lam%2015%20H%C3%A0ng%20Chi%E1%BA%BFu",
  },
  {
    name: "Bún Cá Cay Hải Phòng",
    slug: "bun-ca-cay-hai-phong",
    area: "Ba Đình",
    address: "101 c6 Trần Huy Liệu",
    description: "Hải Phòng-style spicy fish noodle with tôm tít.",
    tags: ["Hải Phòng style", "spicy", "tôm tít"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%BAn%20C%C3%A1%20Cay%20H%E1%BA%A3i%20Ph%C3%B2ng%20101%20Tr%E1%BA%A7n%20Huy%20Li%E1%BB%87u",
  },

  // ---- Bánh Cuốn ----
  {
    name: "Bánh Cuốn Bà Hoành",
    slug: "banh-cuon-ba-hoanh",
    area: "Hai Bà Trưng",
    address: "66 Tô Hiến Thành",
    description: "Hundred-year Thanh Trì recipe, optional cà cuống in the sauce.",
    tags: ["hundred-year recipe", "cà cuống"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20Cu%E1%BB%91n%20B%C3%A0%20Ho%C3%A0nh%2066%20T%C3%B4%20Hi%E1%BA%BFn%20Th%C3%A0nh",
  },
  {
    name: "Bánh Cuốn Thanh Vân",
    slug: "banh-cuon-thanh-van",
    area: "Hoàn Kiếm",
    address: "12 to 14 Hàng Gà",
    description: "Hot, freshly steamed rolls.",
    tags: ["freshly steamed"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20Cu%E1%BB%91n%20Thanh%20V%C3%A2n%2014%20H%C3%A0ng%20G%C3%A0",
  },
  {
    name: "Bánh Cuốn Cô Lan",
    slug: "banh-cuon-co-lan",
    area: "Hoàn Kiếm",
    address: "26B Thọ Xương",
    description: "Praised Thanh Trì-style, clean and spacious.",
    tags: ["Thanh Trì style", "spacious"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20Cu%E1%BB%91n%20C%C3%B4%20Lan%2026B%20Th%E1%BB%8D%20X%C6%B0%C6%A1ng",
  },
  {
    name: "Bánh Cuốn Bà Xuân",
    slug: "banh-cuon-ba-xuan",
    area: "Ba Đình",
    address: "Dốc Hòe Nhai",
    description: "House-made chả lụa and chả chiên.",
    tags: ["house-made chả"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20Cu%E1%BB%91n%20B%C3%A0%20Xu%C3%A2n%20H%C3%B2e%20Nhai",
  },

  // ---- Bánh Giò ----
  {
    name: "Bánh Giò 33 Đông Các",
    slug: "banh-gio-33-dong-cac",
    area: "Đống Đa",
    address: "33 Đông Các",
    description: "The gold standard, rich toppings (giò, chả cốm, dưa góp).",
    tags: ["gold standard", "chả cốm"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20Gi%C3%B2%2033%20%C4%90%C3%B4ng%20C%C3%A1c",
  },
  {
    name: "Bánh Giò Cô Béo",
    slug: "banh-gio-co-beo",
    area: "Tây Hồ",
    address: "5 Thụy Khuê",
    description: "Oversized bánh giò, generous dưa góp.",
    tags: ["oversized", "generous dưa góp"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20Gi%C3%B2%20C%C3%B4%20B%C3%A9o%205%20Th%E1%BB%A5y%20Khu%C3%AA",
  },
  {
    name: "Bánh Giò Ngô Thì Nhậm",
    slug: "banh-gio-ngo-thi-nham",
    area: "Hai Bà Trưng",
    address: "58 Ngô Thì Nhậm",
    description: "About 50 years old, eaten with giò lụa and chả cốm.",
    tags: ["~50 years", "giò & chả cốm"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20Gi%C3%B2%20Ng%C3%B4%20Th%C3%AC%20Nh%E1%BA%ADm%2058",
  },
  {
    name: "Bánh Giò Bà Lũy",
    slug: "banh-gio-ba-luy",
    area: "Hai Bà Trưng",
    address: "54 Trần Xuân Soạn",
    description: "No signboard but always packed, mostly takeaway.",
    tags: ["always packed", "takeaway"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20Gi%C3%B2%20B%C3%A0%20L%C5%A9y%2054%20Tr%E1%BA%A7n%20Xu%C3%A2n%20So%E1%BA%A1n",
  },

  // ---- Bánh Đúc Nóng ----
  {
    name: "Bánh Đúc Nóng Lê Ngọc Hân",
    slug: "banh-duc-nong-le-ngoc-han",
    area: "Hai Bà Trưng",
    address: "8 ngõ 8B Lê Ngọc Hân",
    description: "30+ years, four generations, fried-tofu topping.",
    tags: ["30+ years", "four generations"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20%C4%90%C3%BAc%20N%C3%B3ng%20L%C3%AA%20Ng%E1%BB%8Dc%20H%C3%A2n",
  },
  {
    name: "Bánh Đúc Nóng Hàng Bè",
    slug: "banh-duc-nong-hang-be",
    area: "Hoàn Kiếm",
    address: "28 Hàng Bè",
    description: "Old Quarter favorite, also bánh đúc nộm.",
    tags: ["Old Quarter", "bánh đúc nộm"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20%C4%90%C3%BAc%20N%C3%B3ng%2028%20H%C3%A0ng%20B%C3%A8",
  },
  {
    name: "Bánh Đúc Nóng 249 Đội Cấn",
    slug: "banh-duc-nong-249-doi-can",
    area: "Ba Đình",
    address: "249 Đội Cấn",
    description: "Serves both hot and cold bánh đúc.",
    tags: ["hot & cold"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20%C4%90%C3%BAc%20N%C3%B3ng%20249%20%C4%90%E1%BB%99i%20C%E1%BA%A5n",
  },
  {
    name: "Bánh Đúc Nóng Chợ Châu Long",
    slug: "banh-duc-nong-cho-chau-long",
    area: "Ba Đình",
    address: "chợ Châu Long",
    description: "Often queued, steaming bowls topped with pork and mộc nhĩ.",
    tags: ["often queued", "pork & mộc nhĩ"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20%C4%90%C3%BAc%20N%C3%B3ng%20ch%E1%BB%A3%20Ch%C3%A2u%20Long",
  },

  // ---- Bánh Tôm Hồ Tây ----
  {
    name: "Nhà hàng Bánh Tôm Hồ Tây",
    slug: "banh-tom-ho-tay-nha-hang",
    area: "Tây Hồ",
    address: "1 Thanh Niên",
    description: "Iconic lakeside restaurant opposite Trấn Quốc Pagoda.",
    tags: ["iconic", "lakeside"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20T%C3%B4m%20H%E1%BB%93%20T%C3%A2y%201%20Thanh%20Ni%C3%AAn",
  },
  {
    name: "Bánh Tôm Bà Lộc",
    slug: "banh-tom-ba-loc",
    area: "Tây Hồ",
    address: "69 ngõ 50 Đặng Thai Mai",
    description: "Crispy, generously shrimp-filled, rich dipping sauce.",
    tags: ["crispy", "shrimp-filled"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20T%C3%B4m%20B%C3%A0%20L%E1%BB%99c%2069%20%C4%90%E1%BA%B7ng%20Thai%20Mai",
  },
  {
    name: "Bánh Tôm Cô Ầm",
    slug: "banh-tom-co-am",
    area: "Hoàn Kiếm",
    address: "ngõ Đồng Xuân",
    description: "Distinctive sweet-potato batter, not greasy.",
    tags: ["sweet-potato batter", "not greasy"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20T%C3%B4m%20C%C3%B4%20%E1%BA%A4m%20ng%C3%B5%20%C4%90%E1%BB%93ng%20Xu%C3%A2n",
  },
  {
    name: "Bánh Tôm 15 Hàng Tre",
    slug: "banh-tom-15-hang-tre",
    area: "Hoàn Kiếm",
    address: "15 Hàng Tre",
    description: "Sweet-potato crispy crust, also famous bánh gối.",
    tags: ["crispy crust", "also bánh gối"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20T%C3%B4m%2015%20H%C3%A0ng%20Tre",
  },

  // ---- Bánh Gối ----
  {
    name: "Bánh Gối Lý Quốc Sư",
    slug: "banh-goi-ly-quoc-su",
    area: "Hoàn Kiếm",
    address: "52 Lý Quốc Sư",
    description: "The famous spot near the cathedral under the banyan tree.",
    tags: ["by the cathedral", "banyan tree"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20G%E1%BB%91i%2052%20L%C3%BD%20Qu%E1%BB%91c%20S%C6%B0",
  },
  {
    name: "Bánh Gối Hiền Hảo",
    slug: "banh-goi-hien-hao",
    area: "Ba Đình",
    address: "ngõ 9 Hòe Nhai",
    description: "Full filling with thịt băm and quail egg, crisp shell.",
    tags: ["quail egg", "crisp shell"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20G%E1%BB%91i%20Hi%E1%BB%81n%20H%E1%BA%A3o%20H%C3%B2e%20Nhai",
  },
  {
    name: "Bánh Gối Cô Bông",
    slug: "banh-goi-co-bong",
    area: "Hai Bà Trưng",
    address: "khu tập thể Bách Khoa",
    description: "Bánh gối that often sells out at peak hours.",
    tags: ["sells out fast"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20G%E1%BB%91i%20C%C3%B4%20B%C3%B4ng%20B%C3%A1ch%20Khoa",
  },
  {
    name: "Bánh Gối Cô Nga",
    slug: "banh-goi-co-nga",
    area: "Ba Đình",
    address: "285 Đội Cấn",
    description: "Thin crisp shell, full filling, not greasy.",
    tags: ["thin crisp shell", "not greasy"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20G%E1%BB%91i%20C%C3%B4%20Nga%20285%20%C4%90%E1%BB%99i%20C%E1%BA%A5n",
  },

  // ---- Xôi Xéo (xoi-yen also serves xôi gà) ----
  {
    name: "Xôi Yến",
    slug: "xoi-yen",
    area: "Hoàn Kiếm",
    address: "35B Nguyễn Hữu Huân",
    description:
      "Iconic since 1997, xôi xéo with thịt kho, gà xào nấm, trứng kho; the city's best-known xôi mặn shop.",
    tags: ["since 1997", "xôi mặn icon"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=X%C3%B4i%20Y%E1%BA%BFn%2035B%20Nguy%E1%BB%85n%20H%E1%BB%AFu%20Hu%C3%A2n",
  },
  {
    name: "Xôi Cát Lâm",
    slug: "xoi-cat-lam",
    area: "Hoàn Kiếm",
    address: "24B Đường Thành",
    description: "About 30 years, generous house-made fried shallots.",
    tags: ["~30 years", "house-made shallots"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=X%C3%B4i%20C%C3%A1t%20L%C3%A2m%2024B%20%C4%90%C6%B0%E1%BB%9Dng%20Th%C3%A0nh",
  },
  {
    name: "Xôi Xéo Cô Tuyết",
    slug: "xoi-xeo-co-tuyet",
    area: "Thanh Xuân",
    address: "ngõ Cự Lộc",
    description: "About 30 years, true Tương Mai village style, sells out by 8:30.",
    tags: ["~30 years", "Tương Mai style"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=X%C3%B4i%20X%C3%A9o%20C%C3%B4%20Tuy%E1%BA%BFt%20ng%C3%B5%20C%E1%BB%B1%20L%E1%BB%99c",
  },
  {
    name: "Xôi Xéo Oanh Oanh",
    slug: "xoi-xeo-oanh-oanh",
    area: "Ba Đình",
    address: "573 Đê La Thành",
    description: "20+ years, loaded toppings (pâté, lạp xưởng, gà xào nấm).",
    tags: ["20+ years", "loaded toppings"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=X%C3%B4i%20X%C3%A9o%20Oanh%20Oanh%20573%20%C4%90%C3%AA%20La%20Th%C3%A0nh",
  },

  // ---- Xôi Gà (served at xôi mặn shops; Xôi Yến above is the marquee pick) ----
  {
    name: "Xôi Hiệp Hòa",
    slug: "xoi-hiep-hoa",
    area: "Đống Đa",
    address: "415 Đê La Thành",
    description: "Known for xôi gà nấm and xôi thập cẩm.",
    tags: ["xôi gà nấm", "thập cẩm"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=X%C3%B4i%20Hi%E1%BB%87p%20H%C3%B2a%20415%20%C4%90%C3%AA%20La%20Th%C3%A0nh",
  },
  {
    name: "Xôi Gà Nấm 6A Ô Chợ Dừa",
    slug: "xoi-ga-nam-6a-o-cho-dua",
    area: "Đống Đa",
    address: "6A Ô Chợ Dừa",
    description: "Specializes in grilled chicken-thigh and mushroom xôi.",
    tags: ["grilled chicken thigh", "mushroom xôi"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=X%C3%B4i%20g%C3%A0%20n%E1%BA%A5m%206A%20%C3%94%20Ch%E1%BB%A3%20D%E1%BB%ABa",
  },
  {
    name: "Xôi Chị Em",
    slug: "xoi-chi-em",
    area: "Ba Đình",
    address: "152 Đội Cấn",
    description: "Popular xôi mặn including xôi gà.",
    tags: ["popular xôi mặn"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=X%C3%B4i%20Ch%E1%BB%8B%20Em%20152%20%C4%90%E1%BB%99i%20C%E1%BA%A5n",
  },

  // ---- Cháo Sườn ----
  {
    name: "Cháo Sườn Cô Là",
    slug: "chao-suon-co-la",
    area: "Hoàn Kiếm",
    address: "2A Lý Quốc Sư",
    description: "Legendary silky sidewalk cháo sườn quẩy.",
    tags: ["legendary", "silky"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Ch%C3%A1o%20S%C6%B0%E1%BB%9Dn%20C%C3%B4%20L%C3%A0%202A%20L%C3%BD%20Qu%E1%BB%91c%20S%C6%B0",
  },
  {
    name: "Cháo Sườn Sụn Huyền Anh",
    slug: "chao-suon-sun-huyen-anh",
    area: "Hoàn Kiếm",
    address: "14 Đồng Xuân",
    description: "Famous from the Đồng Xuân market lane, smooth porridge.",
    tags: ["Đồng Xuân lane", "smooth"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Ch%C3%A1o%20S%C6%B0%E1%BB%9Dn%20Huy%E1%BB%81n%20Anh%2014%20%C4%90%E1%BB%93ng%20Xu%C3%A2n",
  },
  {
    name: "Cháo Sườn Bà Lợi",
    slug: "chao-suon-ba-loi",
    area: "Hoàn Kiếm",
    address: "39 Hàng Điếu",
    description: "Topping-loaded bowls (sườn sụn, quẩy, ruốc, tía tô).",
    tags: ["loaded toppings"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Ch%C3%A1o%20S%C6%B0%E1%BB%9Dn%20H%C3%A0ng%20%C4%90i%E1%BA%BFu%2039",
  },
  {
    name: "Cháo Sườn Ngõ Huyện",
    slug: "chao-suon-ngo-huyen",
    area: "Hoàn Kiếm",
    address: "đầu Ngõ Huyện",
    description: "Classic near the cathedral, bowl with quẩy and ruốc.",
    tags: ["by the cathedral", "quẩy & ruốc"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Ch%C3%A1o%20S%C6%B0%E1%BB%9Dn%20Ng%C3%B5%20Huy%E1%BB%87n",
  },

  // ---- Phở Cuốn ----
  {
    name: "Phở Cuốn Hương Mai",
    slug: "pho-cuon-huong-mai",
    area: "Ba Đình",
    address: "25 Ngũ Xã, Trúc Bạch",
    description: "Three-generation family in Ngũ Xã, the birthplace of phở cuốn.",
    tags: ["three generations", "Ngũ Xã"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Ph%E1%BB%9F%20Cu%E1%BB%91n%20H%C6%B0%C6%A1ng%20Mai%2025%20Ng%C5%A9%20X%C3%A3",
  },
  {
    name: "Phở Cuốn Hưng Bền",
    slug: "pho-cuon-hung-ben",
    area: "Ba Đình",
    address: "Ngũ Xã, Trúc Bạch",
    description: "Long-loved Ngũ Xã favorite, phở cuốn and phở chiên phồng.",
    tags: ["Ngũ Xã favorite", "phở chiên phồng"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Ph%E1%BB%9F%20Cu%E1%BB%91n%20H%C6%B0ng%20B%E1%BB%81n%20Ng%C5%A9%20X%C3%A3",
  },
  {
    name: "Phở Cuốn 31 Ngũ Xã",
    slug: "pho-cuon-31-ngu-xa",
    area: "Ba Đình",
    address: "31 Ngũ Xã",
    description: "Generous beef filling, clean and spacious.",
    tags: ["generous beef", "spacious"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Ph%E1%BB%9F%20Cu%E1%BB%91n%2031%20Ng%C5%A9%20X%C3%A3",
  },
  {
    name: "Phở Cuốn Chinh Thắng",
    slug: "pho-cuon-chinh-thang",
    area: "Ba Đình",
    address: "29B Ngũ Xã, Trúc Bạch",
    description: "Marinated stir-fried beef, signature sweet-sour sauce.",
    tags: ["stir-fried beef", "sweet-sour sauce"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Ph%E1%BB%9F%20Cu%E1%BB%91n%20Chinh%20Th%E1%BA%AFng%2029B%20Ng%C5%A9%20X%C3%A3",
  },

  // ---- Cơm Rang Dưa Bò ----
  {
    name: "Cơm Rang Dưa Bò ngõ Tràng Tiền",
    slug: "com-rang-dua-bo-trang-tien",
    area: "Hoàn Kiếm",
    address: "8 ngõ Tràng Tiền",
    description: "The most iconic, tiny locals' spot.",
    tags: ["most iconic", "locals' spot"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=C%C6%A1m%20Rang%20D%C6%B0a%20B%C3%B2%208%20ng%C3%B5%20Tr%C3%A0ng%20Ti%E1%BB%81n",
  },
  {
    name: "Cơm Rang Đức Hạnh",
    slug: "com-rang-duc-hanh",
    area: "Hoàn Kiếm",
    address: "38 Mã Mây",
    description: "Old Quarter signature, fresh beef, golden rice, open late.",
    tags: ["Old Quarter", "open late"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=C%C6%A1m%20Rang%20%C4%90%E1%BB%A9c%20H%E1%BA%A1nh%2038%20M%C3%A3%20M%C3%A2y",
  },
  {
    name: "Cơm Rang Duy Nhất",
    slug: "com-rang-duy-nhat",
    area: "Hai Bà Trưng",
    address: "ngõ 121 Lê Thanh Nghị",
    description: "Student and office favorite.",
    tags: ["student favorite"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=C%C6%A1m%20Rang%20Duy%20Nh%E1%BA%A5t%20121%20L%C3%AA%20Thanh%20Ngh%E1%BB%8B",
  },
  {
    name: "Cơm Rang Khải Béo",
    slug: "com-rang-khai-beo",
    area: "Ba Đình",
    address: "12 Vạn Phúc",
    description: "Spacious, air-conditioned.",
    tags: ["spacious", "air-conditioned"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=C%C6%A1m%20Rang%20Kh%E1%BA%A3i%20B%C3%A9o%2012%20V%E1%BA%A1n%20Ph%C3%BAc",
  },

  // ---- Cơm Bắc Gia Đình (tiem-com-pho-co + com-vinh-thu also serve thịt kho tàu) ----
  {
    name: "Tầm Vị",
    slug: "tam-vi",
    area: "Ba Đình",
    address: "4B Yên Thế",
    description: "One Michelin Star, northern home cooking, chả ốc and crab soup.",
    tags: ["One Michelin Star", "northern home cooking"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=T%E1%BA%A7m%20V%E1%BB%8B%204B%20Y%C3%AAn%20Th%E1%BA%BF",
  },
  {
    name: "Tiệm Cơm Phố Cổ",
    slug: "tiem-com-pho-co",
    area: "Hoàn Kiếm",
    address: "16 Nguyễn Siêu",
    description:
      "Rustic courtyard, classic Việt dishes, thịt kho trứng on the daily tray.",
    tags: ["rustic courtyard", "classic Việt"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=C%C6%A1m%20Ph%E1%BB%91%20C%E1%BB%95%2016%20Nguy%E1%BB%85n%20Si%C3%AAu",
  },
  {
    name: "Cơm Vinh Thu",
    slug: "com-vinh-thu",
    area: "Hoàn Kiếm",
    address: "14 Lý Thường Kiệt",
    description:
      "20+ years of northern home cooking, thịt kho tàu a signature here.",
    tags: ["20+ years", "northern home cooking"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=C%C6%A1m%20Vinh%20Thu%2014%20L%C3%BD%20Th%C6%B0%E1%BB%9Dng%20Ki%E1%BB%87t",
  },
  {
    name: "Cơm Một Ngày Mới",
    slug: "com-mot-ngay-moi",
    area: "Hoàn Kiếm",
    address: "phố Mã Mây",
    description: "About 20 years on Mã Mây, popular with locals and visitors.",
    tags: ["~20 years", "Mã Mây"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=C%C6%A1m%20M%E1%BB%99t%20Ng%C3%A0y%20M%E1%BB%9Bi%20M%C3%A3%20M%C3%A2y",
  },

  // ---- Cá Kho Tộ (com-nieu-mai-hac-de + com-nieu-co-hai also serve thịt kho tàu) ----
  {
    name: "Cơm niêu Vương Phi",
    slug: "com-nieu-vuong-phi",
    area: "Hai Bà Trưng",
    address: "24 Hoa Lư",
    description: "Bắc Bộ village decor, cơm niêu with cá kho tộ and thịt kho tàu.",
    tags: ["village decor", "cơm niêu"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=C%C6%A1m%20ni%C3%AAu%20V%C6%B0%C6%A1ng%20Phi%2024%20Hoa%20L%C6%B0",
  },
  {
    name: "Cơm Nhà Lê",
    slug: "com-nha-le",
    area: "Đống Đa",
    address: "90 Hào Nam",
    description: "Home-style, claypot fish (cá trắm, cá bông lau).",
    tags: ["home-style", "claypot fish"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=C%C6%A1m%20Nh%C3%A0%20L%C3%AA%2090%20H%C3%A0o%20Nam",
  },
  {
    name: "Cơm niêu Mai Hắc Đế",
    slug: "com-nieu-mai-hac-de",
    area: "Hai Bà Trưng",
    address: "122 Mai Hắc Đế",
    description: "30+ years, three-region menu including cá kho tộ and thịt kho.",
    tags: ["30+ years", "three-region menu"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=C%C6%A1m%20ni%C3%AAu%20122%20Mai%20H%E1%BA%AFc%20%C4%90%E1%BA%BF",
  },
  {
    name: "Cơm niêu Cô Hai",
    slug: "com-nieu-co-hai",
    area: "Hai Bà Trưng",
    address: "18 Thể Giao",
    description: "Country-style, ba chỉ kho, cá kho tộ, sườn nướng.",
    tags: ["country-style", "claypot"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=C%C6%A1m%20ni%C3%AAu%20C%C3%B4%20Hai%2018%20Th%E1%BB%83%20Giao",
  },

  // ---- Nem Rán (Bún Chả Hương Liên + Đắc Kim, listed under bún chả, also famous here) ----
  {
    name: "Nem Cua Bể Hải Lý",
    slug: "nem-cua-be-hai-ly",
    area: "Hoàn Kiếm",
    address: "9 Hàng Bè",
    description: "Old Quarter meal-style nem rán and nem cua bể.",
    tags: ["meal-style nem", "nem cua bể"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Nem%20cua%20b%E1%BB%83%20H%E1%BA%A3i%20L%C3%BD%209%20H%C3%A0ng%20B%C3%A8",
  },
  {
    name: "Hương Lâm",
    slug: "huong-lam",
    area: "Hoàn Kiếm",
    address: "5 Hàng Bè",
    description: "Classic nem rán and nem cua bể eatery.",
    tags: ["classic nem rán", "nem cua bể"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=H%C6%B0%C6%A1ng%20L%C3%A2m%205%20H%C3%A0ng%20B%C3%A8",
  },

  // ---- Nộm Bò Khô ----
  {
    name: "Long Vi Dung",
    slug: "long-vi-dung",
    area: "Hoàn Kiếm",
    address: "23 Hồ Hoàn Kiếm",
    description: "The famous lakeside nộm, húng-lìu beef, gan, gân.",
    tags: ["lakeside", "húng-lìu beef"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Long%20Vi%20Dung%2023%20H%E1%BB%93%20Ho%C3%A0n%20Ki%E1%BA%BFm",
  },
  {
    name: "Nộm Bò Khô Mai Nga",
    slug: "nom-bo-kho-mai-nga",
    area: "Hoàn Kiếm",
    address: "25 Hàm Long",
    description: "Opposite Hàm Long church, sidewalk stall, always busy.",
    tags: ["by Hàm Long church", "always busy"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=N%E1%BB%99m%20B%C3%B2%20Kh%C3%B4%20Mai%20Nga%2025%20H%C3%A0m%20Long",
  },
  {
    name: "Nộm Bò Khô Tuyết Béo",
    slug: "nom-bo-kho-tuyet-beo",
    area: "Ba Đình",
    address: "3 Nguyễn Thiếp",
    description: "Near chợ Đồng Xuân, tóp mỡ and offal toppings.",
    tags: ["near Đồng Xuân", "offal toppings"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=N%E1%BB%99m%20B%C3%B2%20Kh%C3%B4%20Tuy%E1%BA%BFt%20B%C3%A9o%203%20Nguy%E1%BB%85n%20Thi%E1%BA%BFp",
  },
  {
    name: "Nộm Bò Khô Hải Sinh",
    slug: "nom-bo-kho-hai-sinh",
    area: "Hoàn Kiếm",
    address: "Hoàn Kiếm",
    description: "Well-marinated spicy dried beef.",
    tags: ["spicy dried beef"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=N%E1%BB%99m%20B%C3%B2%20Kh%C3%B4%20H%E1%BA%A3i%20Sinh%20Ho%C3%A0n%20Ki%E1%BA%BFm",
  },

  // ---- Bánh Mì Hà Nội ----
  {
    name: "Bánh Mì 25",
    slug: "banh-mi-25",
    area: "Hoàn Kiếm",
    address: "25 Hàng Cá",
    description: "Old Quarter icon, hugely popular, seating across the street.",
    tags: ["Old Quarter icon", "hugely popular"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20M%C3%AC%2025%2025%20H%C3%A0ng%20C%C3%A1",
  },
  {
    name: "Bánh Mì Phố Huế (Pateco)",
    slug: "banh-mi-pho-hue",
    area: "Hai Bà Trưng",
    address: "Phố Huế",
    description: "Long-running Hanoi-style banh mi.",
    tags: ["long-running", "Hanoi style"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20M%C3%AC%20Ph%E1%BB%91%20Hu%E1%BA%BF%20Pateco",
  },
  {
    name: "Bánh Mì Bà Lê",
    slug: "banh-mi-ba-le",
    area: "Hoàn Kiếm",
    address: "118 Cầu Gỗ",
    description: "Popular Old Quarter banh mi.",
    tags: ["Old Quarter favorite"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=B%C3%A1nh%20M%C3%AC%20B%C3%A0%20L%C3%AA%20C%E1%BA%A7u%20G%E1%BB%97",
  },
  {
    name: "Madame Hiền",
    slug: "madame-hien",
    area: "Hoàn Kiếm",
    address: "Chân Cầm",
    description: "Higher-end banh mi with quality ingredients.",
    tags: ["higher-end", "quality ingredients"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Madame%20Hi%E1%BB%81n%20Ch%C3%A2n%20C%E1%BA%A7m",
  },

  // ---- Nem Chua Rán ----
  {
    name: "Nem Chua Rán Cô Phượng",
    slug: "nem-chua-ran-co-phuong",
    area: "Hoàn Kiếm",
    address: "10 Ấu Triệu",
    description: "Iconic, only one genuine location, imitators exist.",
    tags: ["iconic", "one genuine spot"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Nem%20Chua%20R%C3%A1n%20C%C3%B4%20Ph%C6%B0%E1%BB%A3ng%2010%20%E1%BA%A4u%20Tri%E1%BB%87u",
  },
  {
    name: "Nem Chua Rán ngõ Tạm Thương",
    slug: "nem-chua-ran-tam-thuong",
    area: "Hoàn Kiếm",
    address: "36 Tạm Thương",
    description: "The lane of adjacent stalls.",
    tags: ["lane of stalls"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Nem%20Chua%20R%C3%A1n%20Ng%C3%B5%20T%E1%BA%A1m%20Th%C6%B0%C6%A1ng%2036",
  },
  {
    name: "Nem Chua Rán Tạ Hiện",
    slug: "nem-chua-ran-ta-hien",
    area: "Hoàn Kiếm",
    address: "29 Tạ Hiện",
    description: "On the beer street, battered (chiên xù) style.",
    tags: ["beer street", "chiên xù"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Nem%20Chua%20R%C3%A1n%2029%20T%E1%BA%A1%20Hi%E1%BB%87n",
  },
  {
    name: "Nem Chua Rán Trần Công Châu",
    slug: "nem-chua-ran-tran-cong-chau",
    area: "Hai Bà Trưng",
    address: "8 Trần Xuân Soạn",
    description: "Renowned producer and wholesale supplier.",
    tags: ["renowned producer", "wholesale"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Nem%20Chua%20R%C3%A1n%20Tr%E1%BA%A7n%20C%C3%B4ng%20Ch%C3%A2u%208%20Tr%E1%BA%A7n%20Xu%C3%A2n%20So%E1%BA%A1n",
  },

  // ---- Chè ----
  {
    name: "Chè Bốn Mùa",
    slug: "che-bon-mua",
    area: "Hoàn Kiếm",
    address: "4 Hàng Cân",
    description: "45+ years, benchmark traditional chè.",
    tags: ["45+ years", "benchmark chè"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Ch%C3%A8%20B%E1%BB%91n%20M%C3%B9a%204%20H%C3%A0ng%20C%C3%A2n",
  },
  {
    name: "Chè 16 Ngô Thì Nhậm",
    slug: "che-16-ngo-thi-nham",
    area: "Hai Bà Trưng",
    address: "16 Ngô Thì Nhậm",
    description: "Long-loved, seasonal chè and bánh trôi tàu.",
    tags: ["long-loved", "bánh trôi tàu"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Ch%C3%A8%2016%20Ng%C3%B4%20Th%C3%AC%20Nh%E1%BA%ADm",
  },
  {
    name: "Xôi Chè Bà Thìn",
    slug: "xoi-che-ba-thin",
    area: "Hoàn Kiếm",
    address: "1 Bát Đàn",
    description: "Near-century-old, three generations, famous xôi chè.",
    tags: ["near-century-old", "three generations"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=X%C3%B4i%20Ch%C3%A8%20B%C3%A0%20Th%C3%ACn%201%20B%C3%A1t%20%C4%90%C3%A0n",
  },
  {
    name: "Chè Dung",
    slug: "che-dung",
    area: "Hoàn Kiếm",
    address: "95 Hàng Bạc",
    description: "Long-running Old Quarter chè, less crowded.",
    tags: ["Old Quarter", "less crowded"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Ch%C3%A8%20Dung%2095%20H%C3%A0ng%20B%E1%BA%A1c",
  },

  // ---- Cà Phê Trứng (ca-phe-dinh also serves cà phê sữa đá) ----
  {
    name: "Cà Phê Giảng",
    slug: "ca-phe-giang",
    area: "Hoàn Kiếm",
    address: "39 Nguyễn Hữu Huân",
    description: "Egg coffee was invented here in 1946, the birthplace.",
    tags: ["invented 1946", "the birthplace"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=C%C3%A0%20Ph%C3%AA%20Gi%E1%BA%A3ng%2039%20Nguy%E1%BB%85n%20H%E1%BB%AFu%20Hu%C3%A2n",
  },
  {
    name: "Cà Phê Đinh",
    slug: "ca-phe-dinh",
    area: "Hoàn Kiếm",
    address: "13 Đinh Tiên Hoàng, 2nd floor",
    description: "Run by the founder's daughter, tiny balcony over the lake.",
    tags: ["founder's daughter", "lake balcony"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=C%C3%A0%20Ph%C3%AA%20%C4%90inh%2013%20%C4%90inh%20Ti%C3%AAn%20Ho%C3%A0ng",
  },
  {
    name: "Cafe Phố Cổ",
    slug: "cafe-pho-co",
    area: "Hoàn Kiếm",
    address: "11 Hàng Gai",
    description: "Hidden courtyard with a lake view, fluffy egg cream.",
    tags: ["hidden courtyard", "lake view"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Cafe%20Ph%E1%BB%91%20C%E1%BB%95%2011%20H%C3%A0ng%20Gai",
  },
  {
    name: "Cà Phê Giảng Yên Phụ",
    slug: "ca-phe-giang-yen-phu",
    area: "Tây Hồ",
    address: "106 Yên Phụ",
    description: "Sister branch run by the founder's other son, near West Lake.",
    tags: ["sister branch", "near West Lake"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=C%C3%A0%20Ph%C3%AA%20Gi%E1%BA%A3ng%20106%20Y%C3%AAn%20Ph%E1%BB%A5",
  },

  // ---- Cà Phê Sữa Đá (Cà Phê Đinh, listed above, also serves it) ----
  {
    name: "Cà Phê Nhân",
    slug: "ca-phe-nhan",
    area: "Hoàn Kiếm",
    address: "39D Hàng Hành",
    description: "Since 1946, one of Hanoi's oldest, dark aromatic coffee.",
    tags: ["since 1946", "one of the oldest"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=C%C3%A0%20Ph%C3%AA%20Nh%C3%A2n%2039D%20H%C3%A0ng%20H%C3%A0nh",
  },
  {
    name: "Cà Phê Năng",
    slug: "ca-phe-nang",
    area: "Hoàn Kiếm",
    address: "6 Hàng Bạc",
    description: "50 to 60 years, very strong dense brews.",
    tags: ["50+ years", "strong & dense"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=C%C3%A0%20Ph%C3%AA%20N%C4%83ng%206%20H%C3%A0ng%20B%E1%BA%A1c",
  },
  {
    name: "Cà Phê Lâm",
    slug: "ca-phe-lam",
    area: "Hoàn Kiếm",
    address: "60 Nguyễn Hữu Huân",
    description: "Since 1952, walls hung with paintings by famous artists.",
    tags: ["since 1952", "artist paintings"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=C%C3%A0%20Ph%C3%AA%20L%C3%A2m%2060%20Nguy%E1%BB%85n%20H%E1%BB%AFu%20Hu%C3%A2n",
  },

  // ---- Bia Hơi Hà Nội ----
  {
    name: "Bia Hơi Tạ Hiện",
    slug: "bia-hoi-ta-hien",
    area: "Hoàn Kiếm",
    address: "ngã tư Tạ Hiện / Lương Ngọc Quyến",
    description: "The famous Old Quarter beer corner, packed nightly.",
    tags: ["beer corner", "packed nightly"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Bia%20H%C6%A1i%20T%E1%BA%A1%20Hi%E1%BB%87n%20Ho%C3%A0n%20Ki%E1%BA%BFm",
  },
  {
    name: "Bia Hơi Hải Xồm",
    slug: "bia-hoi-hai-xom",
    area: "Cầu Giấy",
    address: "91 Hoàng Quốc Việt",
    description: "30+ years, spacious, many branches.",
    tags: ["30+ years", "many branches"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Bia%20H%C6%A1i%20H%E1%BA%A3i%20X%E1%BB%93m%2091%20Ho%C3%A0ng%20Qu%E1%BB%91c%20Vi%E1%BB%87t",
  },
  {
    name: "Bia Hơi Vân Hồ",
    slug: "bia-hoi-van-ho",
    area: "Hai Bà Trưng",
    address: "51 Lê Đại Hành",
    description: "Founded 1991, old-Hanoi atmosphere, well-kept draft.",
    tags: ["founded 1991", "old-Hanoi"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Bia%20H%C6%A1i%20V%C3%A2n%20H%E1%BB%93%2051%20L%C3%AA%20%C4%90%E1%BA%A1i%20H%C3%A0nh",
  },
  {
    name: "Bia Hơi Cường Hói",
    slug: "bia-hoi-cuong-hoi",
    area: "Tây Hồ",
    address: "Trích Sài",
    description: "Lakeside beer spot with West Lake views.",
    tags: ["lakeside", "West Lake views"],
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=Bia%20H%C6%A1i%20C%C6%B0%E1%BB%9Dng%20H%C3%B3i%20Tr%C3%ADch%20S%C3%A0i",
  },
];

export const restaurants: Restaurant[] = seeds.map((seed) => ({
  ...seed,
  image: `/images/restaurants/${seed.slug}.jpg`,
  relatedFoodSlugs: foods
    .filter((food) => food.restaurantSlugs.includes(seed.slug))
    .map((food) => food.slug),
}));

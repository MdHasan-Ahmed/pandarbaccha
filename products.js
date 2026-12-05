// =====================================================================
// Shob product ekhane. Notun product add korte shudhu ei file edit koro.
// Shop page, product details page, cart, checkout, shob ekhan theke chole.
//
// EI FILE E "TODO" LEKHA JAYGA GULO EKTA EKTA KORE ASOL TOTHYO DIYE BODLAO.
// VS Code e Ctrl + F diye "TODO" khojo. Kono TODO baki thakle site e push korio na.
//
// ZARURI (must):
//   id     unique number. Purono product er id kokhono bodlio na.
//   name   product er nam
//   cat    "toys" | "clothing" | "accessories"
//   price  taka (number)
//   emoji  photo na thakle eta dekhabe
//   tint   photo na thakle background color
//
// OPTIONAL (na dile oi section product page e dekhabe na, line ta delete korle-i hobe):
//   old      ager dam (dile discount % dekhabe)
//   badge    "New" | "Sale"
//   stock    false dile "স্টক শেষ" dekhabe, kena jabe na
//   img      shop card e main photo, e.g. "images/products/bear.jpg"
//   images   product page er gallery, e.g. ["images/products/bear-1.jpg", "images/products/bear-2.jpg"]
//   age      boyosh, e.g. "০–৩ বছর"  (product page e "বয়স" hishebe dekhabe)
//   short    ek line er poricoy (nam er niche)
//   desc     bistarito bornona. Notun line (\n) dile alada paragraph hobe
//   features ["...", "..."]  bullet list (✓ chinho shoho)
//   specs    { "উপাদান": "কটন", "সাইজ": "২৫ সেমি" }  table
//   best     true  dile home page er "বেস্ট সেলার" section e dekhabe (max 4 ta)
//   related  [5, 3, 2]  "আরও পছন্দ হতে পারে" e ei id er product gulo dekhabe (max 8)
//
// COMMA: prottek product er pore comma (,) thakbe, shudhu shesh product e thakbe na.
// =====================================================================
const PRODUCTS = [

  // ---------- TOYS ----------
  {
    id: 1, name: "প্লাশ টেডি বেয়ার", cat: "toys", price: 850, old: 1100, emoji: "🧸", tint: "#fbe3d3", badge: "Sale",
    age: "TODO বয়স (যেমন ০–৫ বছর)",
    short: "নরম ও আদুরে টেডি বেয়ার, ০–৫ বছরের জন্য",
    desc: "TODO পণ্যের বিবরণ, প্রথম প্যারা।\nTODO দ্বিতীয় প্যারা (না লাগলে এই লাইন ও আগের \\n মুছে দিন)।",
    features: ["TODO বিশেষত্ব ১", "TODO বিশেষত্ব ২", "TODO বিশেষত্ব ৩"],
    specs: { "উপাদান": "TODO", "আকার": "TODO (যেমন ২৫ সেমি)", "ধোয়ার নিয়ম": "TODO" },
    related: [5, 3, 2],
    best: true
    // photo dite: img: "images/products/bear.jpg",  images: ["images/products/bear-1.jpg", "images/products/bear-2.jpg"],
    // best seller banate: best: true,    stock shesh hole: stock: false,
  },
  {
    id: 2, name: "ওয়ুডেন ব্লক সেট", cat: "toys", price: 720, emoji: "🧩", tint: "#eef6c8", badge: "New",
    age: "TODO বয়স",
    short: "TODO এক লাইনের পরিচয়",
    desc: "TODO পণ্যের বিবরণ।",
    features: ["TODO বিশেষত্ব ১", "TODO বিশেষত্ব ২", "TODO বিশেষত্ব ৩"],
    specs: { "উপাদান": "TODO", "ব্লকের সংখ্যা": "TODO", "আকার": "TODO" }
  },
  {
    id: 3, name: "রেইনবো স্ট্যাকিং রিং", cat: "toys", price: 450, emoji: "🌈", tint: "#fbf5d7",
    age: "TODO বয়স",
    short: "TODO এক লাইনের পরিচয়",
    desc: "TODO পণ্যের বিবরণ।",
    features: ["TODO বিশেষত্ব ১", "TODO বিশেষত্ব ২", "TODO বিশেষত্ব ৩"],
    specs: { "উপাদান": "TODO", "রিংয়ের সংখ্যা": "TODO", "উচ্চতা": "TODO" },
    best: true
  },
  {
    id: 4, name: "পুল-ব্যাক খেলনা গাড়ি", cat: "toys", price: 390, emoji: "🚗", tint: "#fde4d2",
    age: "TODO বয়স",
    short: "TODO এক লাইনের পরিচয়",
    desc: "TODO পণ্যের বিবরণ।",
    features: ["TODO বিশেষত্ব ১", "TODO বিশেষত্ব ২", "TODO বিশেষত্ব ৩"],
    specs: { "উপাদান": "TODO", "দৈর্ঘ্য": "TODO", "ব্যাটারি": "TODO (লাগে/লাগে না)" },
    best: true
  },
  {
    id: 5, name: "পান্ডা প্লাশ খেলনা", cat: "toys", price: 950, emoji: "🐼", tint: "#f1ede6", badge: "New",
    age: "TODO বয়স",
    short: "TODO এক লাইনের পরিচয়",
    desc: "TODO পণ্যের বিবরণ।",
    features: ["TODO বিশেষত্ব ১", "TODO বিশেষত্ব ২", "TODO বিশেষত্ব ৩"],
    specs: { "উপাদান": "TODO", "আকার": "TODO", "ধোয়ার নিয়ম": "TODO" },
    best: true
  },

  // ---------- CLOTHING (সাইজ চার্ট এখানে specs-এ দিন) ----------
  {
    id: 6, name: "কটন রোম্পার", cat: "clothing", price: 620, emoji: "👶", tint: "#fbf5d7",
    age: "TODO বয়স (যেমন ৬ মাস – ২ বছর)",
    short: "TODO এক লাইনের পরিচয়",
    desc: "TODO পণ্যের বিবরণ।\nসাইজ নিয়ে সন্দেহ থাকলে ফোন করে জেনে নিন, আমরা সাইজ বেছে দেব।",
    features: ["TODO বিশেষত্ব ১", "TODO বিশেষত্ব ২", "TODO বিশেষত্ব ৩"],
    specs: {
      "উপাদান": "TODO",
      "সাইজ": "TODO (যেমন ০–৬ মাস, ৬–১২ মাস, ১–২ বছর)",
      "বুকের মাপ": "TODO (সাইজ অনুযায়ী ইঞ্চি)",
      "দৈর্ঘ্য": "TODO (সাইজ অনুযায়ী ইঞ্চি)",
      "ধোয়ার নিয়ম": "TODO"
    }
  },
  {
    id: 7, name: "পান্ডা প্রিন্ট টি-শার্ট", cat: "clothing", price: 480, old: 600, emoji: "👕", tint: "#eef6c8", badge: "Sale",
    age: "TODO বয়স",
    short: "TODO এক লাইনের পরিচয়",
    desc: "TODO পণ্যের বিবরণ।",
    features: ["TODO বিশেষত্ব ১", "TODO বিশেষত্ব ২", "TODO বিশেষত্ব ৩"],
    specs: {
      "উপাদান": "TODO",
      "সাইজ": "TODO",
      "বুকের মাপ": "TODO (সাইজ অনুযায়ী ইঞ্চি)",
      "দৈর্ঘ্য": "TODO (সাইজ অনুযায়ী ইঞ্চি)",
      "ধোয়ার নিয়ম": "TODO"
    }
  },
  {
    id: 8, name: "নরম উলের সোয়েটার", cat: "clothing", price: 890, emoji: "🧥", tint: "#fbe3d3",
    age: "TODO বয়স",
    short: "TODO এক লাইনের পরিচয়",
    desc: "TODO পণ্যের বিবরণ।",
    features: ["TODO বিশেষত্ব ১", "TODO বিশেষত্ব ২", "TODO বিশেষত্ব ৩"],
    specs: {
      "উপাদান": "TODO",
      "সাইজ": "TODO",
      "বুকের মাপ": "TODO (সাইজ অনুযায়ী ইঞ্চি)",
      "দৈর্ঘ্য": "TODO (সাইজ অনুযায়ী ইঞ্চি)",
      "ধোয়ার নিয়ম": "TODO"
    }
  },
  {
    id: 9, name: "ফ্রিল ফ্রক", cat: "clothing", price: 760, emoji: "👗", tint: "#fde4d2", badge: "New",
    age: "TODO বয়স",
    short: "TODO এক লাইনের পরিচয়",
    desc: "TODO পণ্যের বিবরণ।",
    features: ["TODO বিশেষত্ব ১", "TODO বিশেষত্ব ২", "TODO বিশেষত্ব ৩"],
    specs: {
      "উপাদান": "TODO",
      "সাইজ": "TODO",
      "বুকের মাপ": "TODO (সাইজ অনুযায়ী ইঞ্চি)",
      "দৈর্ঘ্য": "TODO (সাইজ অনুযায়ী ইঞ্চি)",
      "ধোয়ার নিয়ম": "TODO"
    }
  },

  // ---------- ACCESSORIES ----------
  {
    id: 10, name: "সানহ্যাট", cat: "accessories", price: 320, emoji: "👒", tint: "#fbf5d7",
    age: "TODO বয়স",
    short: "TODO এক লাইনের পরিচয়",
    desc: "TODO পণ্যের বিবরণ।",
    features: ["TODO বিশেষত্ব ১", "TODO বিশেষত্ব ২", "TODO বিশেষত্ব ৩"],
    specs: { "উপাদান": "TODO", "সাইজ": "TODO (যেমন মাথার মাপ ইঞ্চি)" }
  },
  {
    id: 11, name: "মিনি ব্যাকপ্যাক", cat: "accessories", price: 680, emoji: "🎒", tint: "#eef6c8",
    age: "TODO বয়স",
    short: "TODO এক লাইনের পরিচয়",
    desc: "TODO পণ্যের বিবরণ।",
    features: ["TODO বিশেষত্ব ১", "TODO বিশেষত্ব ২", "TODO বিশেষত্ব ৩"],
    specs: { "উপাদান": "TODO", "আকার": "TODO (উচ্চতা × প্রস্থ, ইঞ্চি)", "চেইন/পকেট": "TODO" }
  },
  {
    id: 12, name: "কার্টুন মোজা (৩ জোড়া)", cat: "accessories", price: 280, old: 450, emoji: "🧦", tint: "#fbe3d3", badge: "Sale",
    age: "TODO বয়স",
    short: "TODO এক লাইনের পরিচয়",
    desc: "TODO পণ্যের বিবরণ।",
    features: ["TODO বিশেষত্ব ১", "TODO বিশেষত্ব ২", "TODO বিশেষত্ব ৩"],
    specs: { "জোড়া": "৩ জোড়া", "উপাদান": "TODO", "সাইজ": "TODO" }
  },

    {
    id: 13, name: "Pinky Cute Teddy Bear – Little Girls' Best Friend", cat: "toys", price: 280, old: 450, emoji: "🧦", tint: "#fbe3d3", badge: "New",
    age: "৩-৮ বছর",
    short: "TODO এক লাইনের পরিচয়",
    desc: "আপনার ছোট্ট রাজকন্যার জন্য নিয়ে আসুন এই adorable Pink Teddy Bear! 💕 নরম ও fluffy ফার দিয়ে তৈরি এই কিউট টেডি বেয়ারটি ৩–৮ বছর বয়সী শিশুদের জন্য দারুণ একটি উপহার। খেলাধুলা, ঘুমের সঙ্গী কিংবা আদরের বন্ধু—সবকিছুর জন্যই পারফেক্ট।",
    features: ["সুন্দর পিঙ্ক কালার", "Soft & Cuddly", "শিশুদের জন্য কিউট গিফট"],
    specs: { "পরিমান": "১", "উপাদান": "কটন", "সাইজ": "L" }
  },
  {
    id: 14,
    name: "রেইনবো টেডি",
    cat: "toys",
    price: 550,
    old: 700,
    emoji: "🧸",
    tint: "#fbe3d3",
    badge: "Sale",
    img: "images/products/teddybearpink.jpg",
    images: ["images/products/teddybearpink.jpg"],
    age: "০–৫ বছর",
    short: "নরম ও আদুরে টেডি",
    desc: "সোনামণির প্রিয় সঙ্গী হবে এই নরম টেডি।",
    features: ["নরম কাপড়","ধোয়া যায়","নিরাপদ"]
  }
];

// ---- Dummy photos: pore asol photo dile shudhu ei block bodlao ----
// id: [prothom photo (shop card e dekhabe), baki photo (product page gallery)]
const PRODUCT_IMAGES = {
  1:  ["images/products/toys1.jpg", "images/products/toys2.jpg"],
  2:  ["images/products/toys8.jpg"],
  3:  ["images/products/toys4.jpg"],
  4:  ["images/products/toys8.jpg"],
  5:  ["images/products/toys2.jpg"],
  6:  ["images/products/clothing1.jpg"],
  7:  ["images/products/clothing2.jpg"],
  8:  ["images/products/clothing1.jpg"],
  9:  ["images/products/clothing.jpg", "images/products/clothing2.jpg"],
  10: ["images/products/accessories.jpg"],
  11: ["images/products/toys4.jpg"],
  12: ["images/products/toys5.jpg"],
  13: ["images/products/teddybearpink.jpg"]
};
PRODUCTS.forEach((p) => {
  const im = PRODUCT_IMAGES[p.id];
  if (im && im.length) { p.images = im; p.img = im[0]; }
});
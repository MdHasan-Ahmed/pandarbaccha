// =====================================================================
// Shob product ekhane. Notun product add korte shudhu ei file edit koro.
// Shop page, product details page, cart, checkout, shob ekhan theke chole.
//
// ZARURI (must):
//   id     unique number. Purono product er id kokhono bodlio na.
//   name   product er nam
//   cat    "toys" | "clothing" | "accessories"
//   price  taka (number)
//   emoji  photo na thakle eta dekhabe
//   tint   photo na thakle background color
//
// OPTIONAL (na dile oi section product page e dekhabe na):
//   old      ager dam (dile discount % dekhabe)
//   badge    "New" | "Sale"
//   stock    false dile "স্টক শেষ" dekhabe, kena jabe na
//   img      shop card e main photo, e.g. "images/products/bear.jpg"
//   images   product page er gallery, e.g. ["images/products/bear-1.jpg", "images/products/bear-2.jpg"]
//   age      boyosh, e.g. "০–৩ বছর"
//   short    ek line er poricoy (nam er niche)
//   desc     bistarito bornona. Notun line (\n) dile alada paragraph hobe
//   features ["...", "..."]  bullet list (✓ chinho shoho)
//   specs    { "উপাদান": "কটন", "সাইজ": "২৫ সেমি" }  table
//   best     true  dile home page er "বেস্ট সেলার" section e dekhabe (max 4 ta). Kono product e na dile section hide thake
//   related  [5, 3, 2]  "আরও পছন্দ হতে পারে" e ei id er product gulo dekhabe (max 8).
//            na dile: age same category er product, tarpor onno category (4 ta)
// =====================================================================
const PRODUCTS = [
  {
    id: 1, name: "প্লাশ টেডি বেয়ার", cat: "toys", price: 850, old: 1100, emoji: "🧸", tint: "#fbe3d3", badge: "Sale",
    age: "০–৫ বছর",
    short: "নরম, আদুরে টেডি বেয়ার, সোনামণির ঘুমের সঙ্গী।",
    desc: "সোনামণির সবচেয়ে কাছের বন্ধু হয়ে উঠবে এই নরম টেডি বেয়ার।\nজড়িয়ে ধরে ঘুমাতে বা খেলতে, দুই কাজেই মানানসই।",
    features: ["ছোট হাতে ধরার মতো নরম আকার", "সহজে ধুয়ে পরিষ্কার রাখা যায়", "উপহার দেওয়ার জন্য দারুণ"],
    specs: { "বয়স": "০–৫ বছর", "ধরন": "প্লাশ খেলনা" },
    related: [5, 3, 2, 13]
  },
  { id: 2,  name: "ওয়ুডেন ব্লক সেট",         cat: "toys",        price: 720,  emoji: "🧩", tint: "#eef6c8", badge: "New" },
  { id: 3,  name: "রেইনবো স্ট্যাকিং রিং",    cat: "toys",        price: 450,  emoji: "🌈", tint: "#fbf5d7" },
  { id: 4,  name: "পুল-ব্যাক খেলনা গাড়ি",   cat: "toys",        price: 390,  emoji: "🚗", tint: "#fde4d2" },
  { id: 5,  name: "পান্ডা প্লাশ খেলনা",      cat: "toys",        price: 950,  emoji: "🐼", tint: "#f1ede6", badge: "New" },
  {
    id: 6, name: "কটন রোম্পার", cat: "clothing", price: 620, emoji: "👶", tint: "#fbf5d7",
    age: "৬ মাস – ২ বছর",
    short: "সারাদিন পরে থাকার মতো আরামদায়ক রোম্পার।",
    desc: "নরম কাপড়ে তৈরি এই রোম্পার সোনামণির ত্বকে আরাম দেয়।\nসাইজ নিয়ে সন্দেহ থাকলে ফোন করে জেনে নিন, আমরা সাইজ বেছে দেব।",
    features: ["নরম কাপড়", "সহজে পরানো ও খোলা যায়", "প্রতিদিন পরার জন্য উপযোগী"],
    specs: { "বয়স": "৬ মাস – ২ বছর", "ধরন": "রোম্পার" }
  },
  { id: 7,  name: "পান্ডা প্রিন্ট টি-শার্ট",  cat: "clothing",    price: 480,  old: 600, emoji: "👕", tint: "#eef6c8", badge: "Sale",best: true },
  { id: 8,  name: "নরম উলের সোয়েটার",        cat: "clothing",    price: 890,  emoji: "🧥", tint: "#fbe3d3",best: true },
  { id: 9,  name: "ফ্রিল ফ্রক",              cat: "clothing",    price: 760,  emoji: "👗", tint: "#fde4d2", badge: "New" },
  { id: 10, name: "সানহ্যাট",                 cat: "accessories", price: 320,  emoji: "👒", tint: "#fbf5d7" ,best: true},
  { id: 11, name: "মিনি ব্যাকপ্যাক",         cat: "accessories", price: 680,  emoji: "🎒", tint: "#eef6c8",best: true },
  { id: 12, name: "কার্টুন মোজা (৩ জোড়া)",   cat: "accessories", price: 280,  old: 450, emoji: "🧦", tint: "#fbe3d3", badge: "Sale" },
  { id: 13, name: "Rainbow Ball", cat: "toys", price: 500, emoji: "⚽", tint: "#fbf5d7",best: true }
];

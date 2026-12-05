/* ============================================================
   এই ফাইলটাই সাইটের "ডেটাবেস"। দাম, নাম, ছবি এখান থেকেই বদলান।
   price: null রাখলে সাইটে "দাম জানতে যোগাযোগ করুন" দেখাবে।
   image: images/ ফোল্ডারে ওই নামে ছবি রাখুন।
   ============================================================ */

const SITE = {
  name: "Native Natural Food",
  tagline: "প্রকৃতির ছোঁয়ায়, সুস্থতার সাথে",
  phone: "01911664929",
  whatsapp: "8801911664929",   // দেশকোডসহ, + ছাড়া
  address: "দক্ষিণ খান, চেয়ারম্যান বাড়ি মসজিদের অপজিট সাইড",
  logo: "images/logo.png",
  // ডেলিভারি চার্জ — নিজেদের হিসাব অনুযায়ী বদলান
  shipping: {
    inside: { label: "ঢাকার ভিতরে", fee: 70 },
    outside: { label: "ঢাকার বাইরে", fee: 130 }
  }
};

const CATEGORIES = [
  { id: "all", name: "সব পণ্য" },
  { id: "gur", name: "খেজুরের গুড়", image: "images/premium-patali.jpg" },
  { id: "ros", name: "খেজুরের রস", image: "images/khejur-ros.jpg" },
  { id: "modhu", name: "মধু", image: "images/khalisha-modhu.jpg" },
  { id: "ghee", name: "ঘি", image: "images/gawa-ghee.jpg" }
];

const PRODUCTS = [
  {
    id: "gol-patali",
    name: "গোল পাটালী গুড়",
    category: "gur",
    image: "images/gol-patali.jpg",
    price: 350,
    unit: "কেজি",
    badge: "নাটোরের সেরা মান",
    desc: "নাটোরের সেরা মানের গোল পাটালী, ১০০% খাঁটি।",
    emoji: "🟤"
  },
  {
    id: "patali-box",
    name: "প্রিমিয়াম খেজুরের পাটালি গুড় (বক্স)",
    category: "gur",
    image: "images/patali-box.jpg",
    price: null,
    unit: "বক্স",
    badge: "১০০% অর্গানিক",
    desc: "বক্স প্যাকে প্রিমিয়াম খেজুরের পাটালি গুড়।",
    emoji: "🟫"
  },
  {
    id: "foil-patali",
    name: "খেজুরের ফয়েল পাটালি গুড়",
    category: "gur",
    image: "images/foil-patali.jpg",
    price: null,
    unit: "ফয়েল",
    badge: "জনপ্রিয়",
    desc: "ফয়েল প্যাকে নরম পাটালি গুড়, পিঠার সাথে অতুলনীয়। এর স্বাদ কোনভাবেই ভোলার নয়।",
    emoji: "🍯"
  },
  {
    id: "chocolate-gur",
    name: "চকোলেট গুড়",
    category: "gur",
    image: "images/chocolate-gur.jpg",
    price: null,
    unit: "কন্টেইনার",
    badge: "সেরা গুড়",
    desc: "খেজুরের সকল গুড়ের মধ্যে সেরা গুড়।",
    emoji: "🍫"
  },
  {
    id: "jhola-gur",
    name: "ঝোলা গুড় (খেজুরের পারার)",
    category: "gur",
    image: "images/jhola-gur.jpg",
    price: null,
    unit: "জার",
    badge: "",
    desc: "খেজুরের পারার খাঁটি ঝোলা গুড়, মিষ্টি স্মৃতি ফিরিয়ে আনে।",
    emoji: "🍯"
  },
  {
    id: "liquid-gur",
    name: "লিকুইড গুড়",
    category: "gur",
    image: "images/liquid-gur.jpg",
    price: null,
    unit: "বোতল",
    badge: "",
    desc: "বোতলজাত খাঁটি খেজুরের লিকুইড গুড়।",
    emoji: "🧴"
  },
  {
    id: "khejur-ros",
    name: "খেজুরের রস",
    category: "ros",
    image: "images/khejur-ros.jpg",
    price: null,
    unit: "বোতল",
    badge: "১০০% প্রাকৃতিক",
    desc: "১০০% প্রাকৃতিক ও খাঁটি খেজুরের রস, কোনো ভেজাল নেই। সারা বাংলাদেশে হোম ডেলিভারি।",
    emoji: "🥤"
  },
  {
    id: "sorisha-modhu",
    name: "সরিষা ফুলের মধু",
    category: "modhu",
    image: "images/sorisha-modhu.jpg",
    price: null,
    unit: "বোতল",
    badge: "",
    desc: "সকাল শুরু হোক মধুর উষ্ণতায়।",
    emoji: "🌼"
  },
  {
    id: "khalisha-modhu",
    name: "সুন্দরবনের খলিশা ফুলের মধু",
    category: "modhu",
    image: "images/khalisha-modhu.jpg",
    price: null,
    unit: "বোতল",
    badge: "সুন্দরবন",
    desc: "চায়ের কাপে চিনি নয়, থাকুক মধুর ছোঁয়া।",
    emoji: "🍯"
  },
  {
    id: "kalojira-modhu",
    name: "কালোজিরা ফুলের মধু",
    category: "modhu",
    image: "images/kalojira-modhu.jpg",
    price: null,
    unit: "বোতল",
    badge: "",
    desc: "প্রতিদিনের স্বাস্থ্যে প্রাকৃতিক শেফা।",
    emoji: "🌸"
  },
  {
    id: "gawa-ghee",
    name: "প্রিমিয়াম খাঁটি গাওয়া ঘি",
    category: "ghee",
    image: "images/gawa-ghee.jpg",
    price: null,
    unit: "৫০০ গ্রাম",
    badge: "প্রিমিয়াম",
    desc: "থাকুক আপনার প্রতিদিনের খাদ্য তালিকায়।",
    emoji: "🧈"
  }
];

/* ============================================================
   হোমপেজের স্লাইডার। এখান থেকে স্লাইড যোগ/বাদ/বদলান।
   image: ছবির পাথ  |  cat: বাটনে চাপলে কোন ক্যাটাগরি খুলবে (all/gur/ros/modhu/ghee)
   brand: true হলে ছবির বদলে লোগোসহ সবুজ স্লাইড দেখায়
   ============================================================ */
const SLIDES = [
  { brand: true,
    title: "খাঁটি স্বাদ, প্রাকৃতিক উপাদান",
    text: "খেজুরের গুড়, মধু, ঘি ও আরও অনেক কিছু — সরাসরি আপনার দরজায়।",
    cta: "সব পণ্য দেখুন", cat: "all", image: "images/logo.png" },
  { title: "খেজুরের পাটালি ও গুড়",
    text: "দেশি স্বাদের খাঁটি গুড়, ১০০% প্রাকৃতিক ও রাসায়নিকমুক্ত।",
    cta: "গুড় দেখুন", cat: "gur", image: "images/premium-patali.jpg" },
  { title: "চকোলেট গুড়",
    text: "খেজুরের সকল গুড়ের মধ্যে সেরা গুড়।",
    cta: "অর্ডার করুন", cat: "gur", image: "images/chocolate-gur.jpg" },
  { title: "খাঁটি মধুর সংগ্রহ",
    text: "সরিষা, সুন্দরবনের খলিশা ও কালোজিরা ফুলের মধু। চায়ের কাপে চিনি নয়, থাকুক মধুর ছোঁয়া।",
    cta: "মধু দেখুন", cat: "modhu", image: "images/khalisha-modhu.jpg" },
  { title: "প্রিমিয়াম গাওয়া ঘি",
    text: "থাকুক আপনার প্রতিদিনের খাদ্য তালিকায়।",
    cta: "ঘি দেখুন", cat: "ghee", image: "images/gawa-ghee.jpg" },
  { title: "খেজুরের রস",
    text: "১০০% প্রাকৃতিক ও খাঁটি রস, বরফে প্যাক করে সারা বাংলাদেশে হোম ডেলিভারি।",
    cta: "রস দেখুন", cat: "ros", image: "images/khejur-ros.jpg" }
];

import React, { createContext, useContext, useEffect, useState } from "react";

// ==========================================
// 1. LANGUAGE CONTEXT
// ==========================================

const LanguageContext = createContext(null);

const translations = {
  kh: {
    banner: 'បញ្ចុះតម្លៃពិសេស! ប្រើកូដ "DEC4OFF"',
    men: "បុរស",
    women: "នារី",
    beauty: "សម្រស់",
    kids: "កុមារ",
    lifestyle: "របៀបរស់នៅ",
    search: "ស្វែងរក...",
    shopByBrand: "ទិញតាមម៉ាក",
    newArrivals: "ទំនិញចូលថ្មី",
    clothing: "សម្លៀកបំពាក់",
    accessories: "គ្រឿងតុបតែង",
    shoes: "ស្បែកជើង",
    sizeGuide: "ទិញតាមទំហំ",
    sale: "បញ្ចុះតម្លៃ",
    loginTitle: "ចូលគណនី",
    loginDesc: "សូមបញ្ចូលព័ត៌មានគណនីរបស់អ្នក។",
    email: "អ៊ីមែល",
    password: "ពាក្យសម្ងាត់",
    remember: "ចងចាំខ្ញុំ",
    forgot: "ភ្លេចពាក្យសម្ងាត់?",
    loginBtn: "ចូលគណនី",
    noAccount: "មិនទាន់មានគណនីមែនទេ?",
    createAccount: "បង្កើតគណនី",
    cartTitle: "កាបូបទំនិញរបស់អ្នក",
    cartEmpty: "កាបូបទំនិញរបស់អ្នកមិនទាន់មានទំនិញទេ។",
    cartDesc: "សូមស្វែងរកផលិតផលដែលអ្នកចូលចិត្ត។",
    cartSubtotal: "សរុប",
    cartCheckout: "បន្តទៅការទូទាត់",
    continueShopping: "បន្តការទិញទំនិញ",
    home: "ទំព័រដើម",
    about: "អំពីយើង",
    contact: "ទំនាក់ទំនង",
    language: "ភាសា",
    notifications: "ការជូនដំណឹង",
    noNotifications: "មិនទាន់មានការជូនដំណឹងទេ។",
    shipping: "តម្លៃដឹកជញ្ជូនគណនានៅពេលទូទាត់",
    viewAll: "មើលទាំងអស់",
    featured: "ផលិតផលពេញនិយម",
    trending: "កំពុងពេញនិយម",
    collections: "បណ្ដុំផលិតផល",
    brands: "ម៉ាកផលិតផល",
    latest: "ផលិតផលថ្មីៗ",
    popular: "ពេញនិយម",
    tops: "អាវ",
    bottoms: "ខោ និងសំពត់",
    dresses: "រ៉ូប",
    outerwear: "អាវក្រៅ",
    bags: "កាបូប",
    jewelry: "គ្រឿងអលង្ការ",
    watches: "នាឡិកា",
    sneakers: "ស្បែកជើងកីឡា",
    sandals: "ស្បែកជើងផ្ទាត់",
    formalShoes: "ស្បែកជើងផ្លូវការ",
    saleWomen: "បញ្ចុះតម្លៃសម្រាប់នារី",
    saleMen: "បញ្ចុះតម្លៃសម្រាប់បុរស",
    saleBeauty: "បញ្ចុះតម្លៃផលិតផលសម្រស់",
    sizeXS: "ទំហំ XS",
    sizeS: "ទំហំ S",
    sizeM: "ទំហំ M",
    sizeL: "ទំហំ L",
    sizeXL: "ទំហំ XL",
    makeup: "គ្រឿងសម្អាង",
    skincare: "ថែរក្សាស្បែក",
    fragrance: "ទឹកអប់",
    haircare: "ថែរក្សាសក់",
    menCollection: "បណ្ដុំសម្លៀកបំពាក់បុរស",
    womenCollection: "បណ្ដុំសម្លៀកបំពាក់នារី",
    kidsCollection: "បណ្ដុំសម្លៀកបំពាក់កុមារ",
    menu: "ម៉ឺនុយ",
    selected: "អ្នកកំពុងមើល",
    searchResults: "លទ្ធផលស្វែងរក",
    noResults: "មិនមានលទ្ធផលទេ",
    collectionLabel: "បណ្ដុំផលិតផល ZANDO",
    discoverMore: "ស្វែងយល់បន្ថែម",
    shop: "ទិញទំនិញ",
    items: "ទំនិញ",
    close: "បិទ",
    toggleMenu: "បើកម៉ឺនុយ",
    size: "ទំហំ",
    color: "ពណ៌",
    remove: "លុបចេញ",
  },

  en: {
    banner: 'Special offer! Use code "DEC4OFF"',
    men: "MEN",
    women: "WOMEN",
    beauty: "BEAUTY",
    kids: "KIDS",
    lifestyle: "LIFESTYLE",
    search: "Search...",
    shopByBrand: "Shop By Brand",
    newArrivals: "New Arrivals",
    clothing: "Clothing",
    accessories: "Accessories",
    shoes: "Shoes",
    sizeGuide: "Shop by Size",
    sale: "Sale",
    loginTitle: "Welcome Back",
    loginDesc: "Please enter your account details.",
    email: "Email Address",
    password: "Password",
    remember: "Remember me",
    forgot: "Forgot password?",
    loginBtn: "SIGN IN",
    noAccount: "Don't have an account?",
    createAccount: "Create Account",
    cartTitle: "Shopping Bag",
    cartEmpty: "Your shopping bag is empty.",
    cartDesc: "Discover something you will love.",
    cartSubtotal: "Subtotal",
    cartCheckout: "PROCEED TO CHECKOUT",
    continueShopping: "CONTINUE SHOPPING",
    home: "Home",
    about: "About",
    contact: "Contact",
    language: "Language",
    notifications: "Notifications",
    noNotifications: "No notifications yet.",
    shipping: "Shipping calculated at checkout",
    viewAll: "View All",
    featured: "Featured Products",
    trending: "Trending Products",
    collections: "Collections",
    brands: "Brands",
    latest: "Latest Products",
    popular: "Popular",
    tops: "Tops",
    bottoms: "Bottoms",
    dresses: "Dresses",
    outerwear: "Outerwear",
    bags: "Bags",
    jewelry: "Jewelry",
    watches: "Watches",
    sneakers: "Sneakers",
    sandals: "Sandals",
    formalShoes: "Formal Shoes",
    saleWomen: "Sale for Women",
    saleMen: "Sale for Men",
    saleBeauty: "Beauty Sale",
    sizeXS: "Size XS",
    sizeS: "Size S",
    sizeM: "Size M",
    sizeL: "Size L",
    sizeXL: "Size XL",
    makeup: "Makeup",
    skincare: "Skincare",
    fragrance: "Fragrance",
    haircare: "Haircare",
    menCollection: "Men's Collection",
    womenCollection: "Women's Collection",
    kidsCollection: "Kids' Collection",
    menu: "MENU",
    selected: "Currently viewing",
    searchResults: "Search Results",
    noResults: "No results found",
    collectionLabel: "ZANDO COLLECTION",
    discoverMore: "DISCOVER MORE",
    shop: "SHOP",
    items: "ITEMS",
    close: "Close",
    toggleMenu: "Toggle menu",
    size: "Size",
    color: "Color",
    remove: "Remove",
  },

  zh: {
    banner: "特别优惠！使用优惠代码 DEC4OFF",
    men: "男装",
    women: "女装",
    beauty: "美妆",
    kids: "童装",
    lifestyle: "生活方式",
    search: "搜索...",
    shopByBrand: "按品牌购物",
    newArrivals: "新品上架",
    clothing: "服装",
    accessories: "配饰",
    shoes: "鞋履",
    sizeGuide: "按尺码购物",
    sale: "促销",
    loginTitle: "欢迎回来",
    loginDesc: "请输入您的账户信息。",
    email: "电子邮箱",
    password: "密码",
    remember: "记住我",
    forgot: "忘记密码？",
    loginBtn: "登录",
    noAccount: "还没有账户？",
    createAccount: "创建账户",
    cartTitle: "购物袋",
    cartEmpty: "您的购物袋是空的。",
    cartDesc: "发现您喜欢的商品。",
    cartSubtotal: "小计",
    cartCheckout: "继续结账",
    continueShopping: "继续购物",
    home: "首页",
    about: "关于我们",
    contact: "联系我们",
    language: "语言",
    notifications: "通知",
    noNotifications: "暂无通知。",
    shipping: "运费将在结账时计算",
    viewAll: "查看全部",
    featured: "精选产品",
    trending: "热门产品",
    collections: "产品系列",
    brands: "品牌",
    latest: "最新产品",
    popular: "热门",
    tops: "上衣",
    bottoms: "裤子和裙子",
    dresses: "连衣裙",
    outerwear: "外套",
    bags: "包包",
    jewelry: "珠宝",
    watches: "手表",
    sneakers: "运动鞋",
    sandals: "凉鞋",
    formalShoes: "正装鞋",
    saleWomen: "女士优惠",
    saleMen: "男士优惠",
    saleBeauty: "美妆优惠",
    sizeXS: "尺码 XS",
    sizeS: "尺码 S",
    sizeM: "尺码 M",
    sizeL: "尺码 L",
    sizeXL: "尺码 XL",
    makeup: "化妆品",
    skincare: "护肤品",
    fragrance: "香水",
    haircare: "护发产品",
    menCollection: "男士系列",
    womenCollection: "女士系列",
    kidsCollection: "儿童系列",
    menu: "菜单",
    selected: "当前浏览",
    searchResults: "搜索结果",
    noResults: "没有找到结果",
    collectionLabel: "ZANDO 产品系列",
    discoverMore: "探索更多",
    shop: "购物",
    items: "件商品",
    close: "关闭",
    toggleMenu: "打开菜单",
    size: "尺码",
    color: "颜色",
    remove: "删除",
  },
};

// ==========================================
// 2. LANGUAGE PROVIDER
// ==========================================

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem("zando-language");
      return ["kh", "en", "zh"].includes(saved) ? saved : "kh";
    } catch {
      return "kh";
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;

    document.documentElement.classList.toggle("font-khmer", lang === "kh");

    try {
      localStorage.setItem("zando-language", lang);
    } catch {
      // Local storage may be unavailable.
    }
  }, [lang]);

  const t = (key) => translations[lang]?.[key] ?? translations.en[key] ?? key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be inside LanguageProvider");
  }

  return context;
}

// ==========================================
// 3. LANGUAGE OPTIONS
// ==========================================

const languages = [
  {
    code: "kh",
    name: "ខ្មែរ",
    flag: "https://flagcdn.com/w80/kh.png",
  },
  {
    code: "en",
    name: "English",
    flag: "https://flagcdn.com/w80/gb.png",
  },
  {
    code: "zh",
    name: "中文",
    flag: "https://flagcdn.com/w80/cn.png",
  },
];

// ==========================================
// 4. NAVIGATION DATA
// ==========================================

const categories = [
  { key: "women" },
  { key: "men" },
  { key: "beauty" },
  { key: "kids" },
  { key: "lifestyle" },
];

const subMenuKeys = [
  "shopByBrand",
  "newArrivals",
  "clothing",
  "accessories",
  "shoes",
  "sizeGuide",
  "sale",
];

const dropdownContent = {
  shopByBrand: [
    { heading: "brands", links: ["popular", "featured", "latest"] },
    {
      heading: "collections",
      links: ["womenCollection", "menCollection", "kidsCollection"],
    },
    { heading: "featured", links: ["trending", "viewAll"] },
  ],

  newArrivals: [
    {
      heading: "latest",
      links: ["womenCollection", "menCollection", "kidsCollection"],
    },
    { heading: "featured", links: ["tops", "dresses", "bags"] },
    { heading: "trending", links: ["sneakers", "jewelry", "watches"] },
  ],

  clothing: [
    { heading: "women", links: ["tops", "bottoms", "dresses", "outerwear"] },
    { heading: "men", links: ["tops", "bottoms", "outerwear"] },
    { heading: "kids", links: ["tops", "bottoms", "dresses"] },
  ],

  accessories: [
    { heading: "featured", links: ["bags", "jewelry", "watches"] },
    { heading: "women", links: ["bags", "jewelry"] },
    { heading: "men", links: ["watches", "bags"] },
  ],

  shoes: [
    { heading: "women", links: ["sneakers", "sandals", "formalShoes"] },
    { heading: "men", links: ["sneakers", "sandals", "formalShoes"] },
    { heading: "featured", links: ["popular", "latest"] },
  ],

  sizeGuide: [
    {
      heading: "women",
      links: ["sizeXS", "sizeS", "sizeM", "sizeL", "sizeXL"],
    },
    {
      heading: "men",
      links: ["sizeXS", "sizeS", "sizeM", "sizeL", "sizeXL"],
    },
    { heading: "kids", links: ["sizeS", "sizeM", "sizeL"] },
  ],

  sale: [
    { heading: "collections", links: ["saleWomen", "saleMen", "saleBeauty"] },
    { heading: "featured", links: ["popular", "trending", "viewAll"] },
  ],
};

// ==========================================
// 5. ICONS
// ==========================================

function MenuIcon({ close = false }) {
  return (
    <svg
      className="w-6 h-6"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      {close ? (
        <path
          strokeWidth="1.8"
          strokeLinecap="round"
          d="M6 18 18 6M6 6l12 12"
        />
      ) : (
        <path
          strokeWidth="1.8"
          strokeLinecap="round"
          d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
        />
      )}
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      className="w-5 h-5 shrink-0"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <circle cx="10.8" cy="10.8" r="6.8" strokeWidth="1.5" />
      <path d="m16 16 5 5" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg
      className="w-6 h-6"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
      />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg
      className="w-6 h-6"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4"
      />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg
      className="w-6 h-6"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      className="w-6 h-6"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path strokeWidth="1.8" strokeLinecap="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
  );
}

// ==========================================
// 6. NAVBAR
// ==========================================

function Navbar({
  onCategoryChange,
  onSearch,
  cartItems = [],
  onUpdateQuantity,
  onRemoveItem,
}) {
  const { lang, setLang, t } = useLanguage();

  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("beauty");
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isSubNavVisible, setIsSubNavVisible] = useState(true);

  const currentLanguage =
    languages.find((item) => item.code === lang) || languages[0];

  // =====================================
  // CART CALCULATIONS
  // =====================================

  const cartCount = cartItems.reduce(
    (total, item) => total + (Number(item.quantity) || 1),
    0,
  );

  const getPrice = (price) => {
    return Number(String(price ?? 0).replace(/[^0-9.]/g, "")) || 0;
  };

  const cartSubtotal = cartItems.reduce(
    (total, item) =>
      total + getPrice(item.price) * (Number(item.quantity) || 1),
    0,
  );

  const getLocalizedValue = (value) => {
    if (typeof value === "string") return value;

    if (value && typeof value === "object") {
      return value[lang] || value.en || value.kh || "";
    }

    return "";
  };

  const getCartImage = (item) => {
    return (
      item.selectedColor?.image ||
      item.selectedColor?.img ||
      item.images?.[0] ||
      item.image ||
      ""
    );
  };

  // =====================================
  // CLOSE MENUS WITH ESCAPE
  // =====================================

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        setIsLoginOpen(false);
        setIsCartOpen(false);
        setIsLangOpen(false);
        setIsNotificationOpen(false);
        setActiveDropdown(null);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  // =====================================
  // LOCK BODY SCROLL
  // =====================================

  useEffect(() => {
    document.body.style.overflow = isLoginOpen || isCartOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isLoginOpen, isCartOpen]);

  // =====================================
  // HIDE SUB NAV ON SCROLL DOWN
  // =====================================

  useEffect(() => {
    let previousScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 10 || currentScrollY < previousScrollY) {
        setIsSubNavVisible(true);
      } else if (currentScrollY > previousScrollY && currentScrollY > 80) {
        setIsSubNavVisible(false);
      }

      previousScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // =====================================
  // LANGUAGE
  // =====================================

  const changeLanguage = (code) => {
    setLang(code);
    setIsLangOpen(false);
  };

  // =====================================
  // CATEGORY
  // =====================================

  const handleCategoryClick = (item) => {
    setActiveCategory(item.key);
    setSelectedItem(null);
    setIsMenuOpen(false);
    setActiveDropdown(null);
    onCategoryChange?.(item.key);
  };

  // =====================================
  // DROPDOWN
  // =====================================

  const handleDropdownClick = (key) => {
    setActiveDropdown((current) => (current === key ? null : key));

    setIsLangOpen(false);
    setIsNotificationOpen(false);
  };

  const handleDropdownLink = (key) => {
    setSelectedItem(key);
    setActiveDropdown(null);
    setIsMenuOpen(false);
    onCategoryChange?.(key);
  };

  // =====================================
  // SEARCH
  // =====================================

  const handleSearch = (event) => {
    event.preventDefault();

    const query = searchQuery.trim();

    if (!query) return;

    setSelectedItem("searchResults");
    setActiveDropdown(null);
    setIsMenuOpen(false);

    onSearch?.(query);

    window.dispatchEvent(
      new CustomEvent("local-store-search", {
        detail: { query },
      }),
    );
  };

  // =====================================
  // HOME
  // =====================================

  const goHome = () => {
    setActiveCategory("beauty");
    setSelectedItem(null);
    setActiveDropdown(null);
    setIsMenuOpen(false);

    onCategoryChange?.("home");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="fixed top-0 left-0 z-[60] w-full bg-white border-b border-gray-200">
      <style>{`
        @keyframes smoothModal {
          from { opacity: 0; transform: translateY(25px) scale(.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @keyframes smoothDropdown {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .login-overlay { animation: fadeIn .25s ease forwards; }
        .login-modal { animation: smoothModal .35s ease forwards; }
        .smooth-dropdown { animation: smoothDropdown .2s ease forwards; }

        .category-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          white-space: nowrap;
          transition: color .2s ease;
        }

        .category-link::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: -9px;
          height: 2px;
          background: #ec4899;
          transform: scaleX(0);
          transition: transform .25s ease;
        }

        .category-link:hover,
        .category-link.active,
        .category-link.beauty-fixed {
          color: #ec4899;
        }

        .category-link.active::after {
          transform: scaleX(1);
        }

        .header-icon {
          width: 36px;
          height: 36px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: color .2s ease, transform .2s ease;
        }

        .header-icon:hover {
          color: #ec4899;
          transform: scale(1.08);
        }

        .mega-menu-link {
          display: block;
          width: fit-content;
          padding: 7px 0;
          color: #555;
          font-size: 13px;
          transition: color .2s ease;
          text-align: left;
        }

        .mega-menu-link:hover { color: #ec4899; }

        .mega-menu-heading {
          font-size: 12px;
          font-weight: 700;
          color: #111;
          margin-bottom: 12px;
          text-transform: uppercase;
          letter-spacing: .08em;
        }

        .desktop-subnav {
          overflow: hidden;
          max-height: 60px;
          opacity: 1;
          transform: translateY(0);
          transition: max-height .35s ease, padding .35s ease,
            opacity .25s ease, transform .35s ease;
        }

        .desktop-subnav.subnav-hidden {
          max-height: 0;
          padding-top: 0;
          padding-bottom: 0;
          opacity: 0;
          transform: translateY(-10px);
          pointer-events: none;
          border-top-color: transparent;
        }

        .cart-scrollbar::-webkit-scrollbar {
          width: 4px;
        }

        .cart-scrollbar::-webkit-scrollbar-thumb {
          background: #d1d5db;
          border-radius: 10px;
        }

        @media (prefers-reduced-motion: reduce) {
          .login-overlay, .login-modal, .smooth-dropdown,
          .desktop-subnav {
            animation: none;
            transition: none;
          }
        }
      `}</style>

      {/* TOP BANNER */}
      <div className="bg-black text-white text-[12px] md:text-[13px] py-2 flex justify-center items-center gap-2 px-3">
        <span>💸</span>
        <span className="text-center">{t("banner")}</span>
        <span>💸</span>
      </div>

      {/* MAIN HEADER */}
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 px-4 md:px-8 py-3">
        {/* LEFT */}
        <div className="flex items-center min-w-0">
          <button
            onClick={() => {
              setIsMenuOpen(!isMenuOpen);
              setActiveDropdown(null);
            }}
            className="lg:hidden flex items-center justify-center"
            aria-label={t("toggleMenu")}
          >
            <MenuIcon close={isMenuOpen} />
          </button>

          <nav className="hidden lg:flex items-center gap-3 xl:gap-5 2xl:gap-6">
            {categories.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => handleCategoryClick(item)}
                className={`category-link font-bold text-xs xl:text-sm tracking-wide ${
                  item.key === "beauty"
                    ? "beauty-fixed"
                    : activeCategory === item.key
                      ? "active"
                      : ""
                }`}
              >
                {t(item.key)}
              </button>
            ))}
          </nav>
        </div>

        {/* LOGO */}
        <div className="flex items-center justify-center">
          <button type="button" onClick={goHome} aria-label="Go home">
            <img
              src="https://mail.zandokh.com/images/ZANDO-NEW-LOGO-2025.png"
              alt="ZANDO"
              className="w-[105px] md:w-[130px] h-auto object-contain"
            />
          </button>
        </div>

        {/* RIGHT ACTIONS */}
        <div className="flex items-center justify-end gap-1 sm:gap-2 md:gap-3 min-w-0">
          {/* LANGUAGE */}
          <div className="relative flex items-center shrink-0">
            <button
              onClick={() => {
                setIsLangOpen(!isLangOpen);
                setIsNotificationOpen(false);
                setActiveDropdown(null);
              }}
              className="flex items-center gap-1.5 h-9"
              aria-label={t("language")}
            >
              <img
                src={currentLanguage.flag}
                alt={currentLanguage.name}
                className="w-7 h-5 object-cover rounded-[2px] border border-gray-200"
              />

              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {isLangOpen && (
              <div className="smooth-dropdown absolute right-0 top-full mt-3 w-36 bg-white border border-gray-200 shadow-lg z-[80] rounded-sm overflow-hidden">
                <div className="px-3 py-2 border-b text-xs text-gray-400">
                  {t("language")}
                </div>

                {languages.map((item) => (
                  <button
                    key={item.code}
                    onClick={() => changeLanguage(item.code)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-gray-100 ${
                      lang === item.code ? "font-bold bg-gray-50" : ""
                    }`}
                  >
                    <img
                      src={item.flag}
                      alt={item.name}
                      className="w-6 h-4 object-cover border border-gray-200"
                    />
                    <span>{item.name}</span>
                    {lang === item.code && (
                      <span className="ml-auto text-pink-500">✓</span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* SEARCH */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex items-center border border-gray-300 rounded-md px-2 lg:px-3 h-9 w-36 lg:w-52 xl:w-64 bg-gray-50 focus-within:border-black transition-colors"
          >
            <SearchIcon />
            <input
              type="search"
              placeholder={t("search")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none outline-none w-full min-w-0 text-sm placeholder-gray-400 ml-2"
            />
          </form>

          {/* LOGIN */}
          <button
            onClick={() => {
              setIsLoginOpen(true);
              setIsNotificationOpen(false);
              setIsLangOpen(false);
              setActiveDropdown(null);
            }}
            className="header-icon"
            aria-label="Login"
          >
            <UserIcon />
          </button>

          {/* NOTIFICATIONS */}
          <div className="relative flex items-center">
            <button
              onClick={() => {
                setIsNotificationOpen(!isNotificationOpen);
                setIsLangOpen(false);
                setActiveDropdown(null);
              }}
              className="header-icon relative"
              aria-label={t("notifications")}
            >
              <BellIcon />
              <span className="absolute top-[5px] right-[4px] bg-pink-500 w-2 h-2 rounded-full border border-white" />
            </button>

            {isNotificationOpen && (
              <div className="smooth-dropdown absolute right-0 top-full mt-3 w-64 sm:w-72 bg-white border border-gray-200 shadow-xl z-[80] rounded-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-gray-100 text-sm font-semibold">
                  {t("notifications")}
                </div>

                <div className="px-4 py-10 text-center text-sm text-gray-400">
                  <div className="flex justify-center">
                    <BellIcon />
                  </div>
                  <p className="mt-3">{t("noNotifications")}</p>
                </div>
              </div>
            )}
          </div>

          {/* CART */}
          <button
            onClick={() => {
              setIsCartOpen(true);
              setIsLangOpen(false);
              setIsNotificationOpen(false);
              setActiveDropdown(null);
            }}
            className="header-icon relative"
            aria-label={t("cartTitle")}
          >
            <BagIcon />

            <span className="absolute top-[2px] right-[1px] bg-pink-500 text-white text-[10px] font-bold h-4 min-w-4 px-1 rounded-full flex items-center justify-center">
              {cartCount > 99 ? "99+" : cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* DESKTOP SUB NAVBAR */}
      <div
        className={`desktop-subnav hidden md:flex bg-white px-4 md:px-8 py-2 border-t border-gray-100 items-center gap-5 lg:gap-7 text-sm text-gray-700 relative z-40 ${
          isSubNavVisible ? "" : "subnav-hidden"
        }`}
      >
        {subMenuKeys.map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => handleDropdownClick(key)}
            className={`flex items-center gap-1.5 whitespace-nowrap transition ${
              key === "sale"
                ? "text-red-500 font-medium"
                : activeDropdown === key
                  ? "text-pink-500"
                  : "hover:text-pink-500"
            }`}
          >
            <span>{t(key)}</span>

            <svg
              className={`w-3.5 h-3.5 transition-transform ${
                activeDropdown === key ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        ))}
      </div>

      {/* MEGA MENU */}
      {activeDropdown && (
        <div className="hidden md:block absolute left-0 top-full w-full bg-white border-t border-gray-100 shadow-xl z-50 smooth-dropdown">
          <div className="max-w-[1400px] mx-auto px-8 lg:px-12 py-8">
            <div className="flex items-center justify-between mb-7">
              <div>
                <p className="text-[11px] text-gray-400 uppercase tracking-[.2em] mb-2">
                  {t("collectionLabel")}
                </p>

                <h2 className="text-xl font-bold text-gray-900">
                  {t(activeDropdown)}
                </h2>
              </div>

              <button
                onClick={() => setActiveDropdown(null)}
                className="text-gray-400 hover:text-black transition"
                aria-label={t("close")}
              >
                <CloseIcon />
              </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
              {dropdownContent[activeDropdown]?.map((column, index) => (
                <div key={index}>
                  <h3 className="mega-menu-heading">{t(column.heading)}</h3>

                  {column.links.map((link) => (
                    <button
                      key={link}
                      type="button"
                      onClick={() => handleDropdownLink(link)}
                      className="mega-menu-link"
                    >
                      {t(link)}
                    </button>
                  ))}
                </div>
              ))}

              <div className="hidden xl:flex flex-col justify-center bg-gray-50 p-7 min-h-[180px]">
                <p className="text-[10px] tracking-[.2em] text-gray-400 mb-3">
                  {t("discoverMore")}
                </p>

                <h3 className="text-2xl font-bold mb-4">{t("featured")}</h3>

                <button
                  onClick={() => handleDropdownLink("viewAll")}
                  className="text-left text-xs font-bold underline underline-offset-4 hover:text-pink-500"
                >
                  {t("viewAll")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white z-50 border-t border-gray-200 shadow-lg smooth-dropdown max-h-[85vh] overflow-y-auto">
          <div className="p-4 border-b border-gray-100">
            <form
              onSubmit={handleSearch}
              className="flex items-center border border-gray-300 rounded-md px-3 py-2 bg-gray-50"
            >
              <SearchIcon />

              <input
                type="search"
                placeholder={t("search")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent outline-none w-full text-sm ml-2"
              />
            </form>
          </div>

          <div className="px-5 py-3">
            <p className="text-[11px] text-gray-400 tracking-widest mb-2">
              {t("menu")}
            </p>

            {categories.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => handleCategoryClick(item)}
                className={`w-full flex items-center justify-between py-3 border-b border-gray-100 text-sm font-semibold ${
                  item.key === "beauty" || activeCategory === item.key
                    ? "text-pink-500"
                    : "text-gray-700"
                }`}
              >
                {t(item.key)}

                {activeCategory === item.key && (
                  <span className="text-pink-500">✓</span>
                )}
              </button>
            ))}
          </div>

          <div className="bg-gray-50 px-5 py-4">
            <p className="text-[11px] text-gray-400 tracking-widest mb-3">
              {t("shop")}
            </p>

            {subMenuKeys.map((key) => (
              <div key={key} className="border-b border-gray-200">
                <button
                  onClick={() => handleDropdownClick(key)}
                  className={`flex justify-between items-center w-full py-3 text-sm font-medium ${
                    key === "sale"
                      ? "text-red-500"
                      : activeDropdown === key
                        ? "text-pink-500"
                        : "text-gray-700"
                  }`}
                >
                  {t(key)}

                  <svg
                    className={`w-4 h-4 transition-transform ${
                      activeDropdown === key ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {activeDropdown === key && (
                  <div className="pb-4 pl-3 smooth-dropdown">
                    {dropdownContent[key]?.map((column, index) => (
                      <div key={index} className="mb-4">
                        <p className="text-[11px] uppercase tracking-wider font-bold text-gray-400 mb-2">
                          {t(column.heading)}
                        </p>

                        {column.links.map((link) => (
                          <button
                            key={link}
                            onClick={() => handleDropdownLink(link)}
                            className="block w-full text-left py-2 text-sm text-gray-600 hover:text-pink-500"
                          >
                            {t(link)}
                          </button>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="px-5 py-4 flex gap-5 text-sm border-t border-gray-100">
            <button onClick={goHome}>{t("home")}</button>

            <button onClick={() => handleDropdownLink("about")}>
              {t("about")}
            </button>

            <button onClick={() => handleDropdownLink("contact")}>
              {t("contact")}
            </button>
          </div>

          <div className="px-5 py-4 border-t border-gray-100">
            <p className="text-[11px] text-gray-400 tracking-widest mb-3">
              {t("language")}
            </p>

            <div className="flex flex-wrap gap-5">
              {languages.map((item) => (
                <button
                  key={item.code}
                  onClick={() => changeLanguage(item.code)}
                  className={`flex items-center gap-2 text-xs ${
                    lang === item.code
                      ? "text-pink-500 font-bold"
                      : "text-gray-500"
                  }`}
                >
                  <img
                    src={item.flag}
                    alt={item.name}
                    className="w-6 h-4 object-cover"
                  />
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* LOGIN MODAL */}
      {isLoginOpen && (
        <div
          className="login-overlay fixed inset-0 bg-black/50 backdrop-blur-[2px] z-[100] flex items-center justify-center px-4 py-6"
          onClick={() => setIsLoginOpen(false)}
        >
          <div
            className="login-modal bg-white w-full max-w-md relative shadow-2xl rounded-sm overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsLoginOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black transition"
              aria-label={t("close")}
            >
              <CloseIcon />
            </button>

            <div className="px-7 py-10 md:px-10">
              <div className="text-center mb-8">
                <div className="flex justify-center mb-4">
                  <UserIcon />
                </div>

                <h2 className="text-2xl font-bold tracking-wide">
                  {t("loginTitle")}
                </h2>

                <p className="text-sm text-gray-500 mt-2">{t("loginDesc")}</p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setIsLoginOpen(false);
                }}
              >
                <div className="mb-5">
                  <label className="block text-sm font-medium mb-2">
                    {t("email")}
                  </label>

                  <input
                    type="email"
                    required
                    placeholder="example@email.com"
                    className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black transition"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">
                    {t("password")}
                  </label>

                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    className="w-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black transition"
                  />
                </div>

                <div className="flex items-center justify-between gap-3 text-xs mb-7">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="accent-black" />
                    <span>{t("remember")}</span>
                  </label>

                  <button
                    type="button"
                    className="underline hover:text-gray-500"
                  >
                    {t("forgot")}
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full bg-black text-white py-3 text-sm font-semibold tracking-widest hover:bg-gray-800 active:scale-[.99] transition-all duration-200"
                >
                  {t("loginBtn")}
                </button>
              </form>

              <div className="text-center mt-7 text-sm">
                <span className="text-gray-500">{t("noAccount")}</span>

                <button
                  onClick={() => setIsLoginOpen(false)}
                  className="ml-1 font-semibold underline hover:text-gray-500"
                >
                  {t("createAccount")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================
          CART DRAWER
      ===================================== */}

      {isCartOpen && (
        <>
          {/* OVERLAY */}
          <div
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/50 z-[100] transition-opacity duration-300"
          />

          {/* DRAWER */}
          <div
            className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white shadow-2xl z-[101] flex flex-col"
            style={{ animation: "cartSlideIn .3s ease forwards" }}
          >
            <style>{`
              @keyframes cartSlideIn {
                from { transform: translateX(100%); }
                to { transform: translateX(0); }
              }
            `}</style>

            {/* HEADER */}
            <div className="flex justify-between items-center px-6 py-5 border-b border-gray-200">
              <div>
                <h2 className="text-xl font-bold tracking-wide">
                  {t("cartTitle")}
                </h2>

                <p className="text-xs text-gray-500 mt-1">
                  {cartCount} {t("items")}
                </p>
              </div>

              <button
                onClick={() => setIsCartOpen(false)}
                className="text-gray-500 hover:text-black transition"
                aria-label={t("close")}
              >
                <CloseIcon />
              </button>
            </div>

            {/* PROMOTION */}
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
              <p className="text-xs text-gray-600 text-center">{t("banner")}</p>
            </div>

            {/* EMPTY CART */}
            {cartItems.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
                <div className="text-gray-300 mb-6">
                  <BagIcon />
                </div>

                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {t("cartEmpty")}
                </h3>

                <p className="text-sm text-gray-500 leading-6 mb-7">
                  {t("cartDesc")}
                </p>

                <button
                  onClick={() => setIsCartOpen(false)}
                  className="bg-black text-white px-8 py-3 text-xs font-semibold tracking-widest hover:bg-gray-800 transition"
                >
                  {t("continueShopping")}
                </button>
              </div>
            ) : (
              /* CART PRODUCTS */
              <div className="flex-1 overflow-y-auto cart-scrollbar px-5 py-5">
                <div className="space-y-5">
                  {cartItems.map((item) => {
                    const productName =
                      getLocalizedValue(item.name) ||
                      getLocalizedValue(item.title) ||
                      "Product";

                    const productImage = getCartImage(item);
                    const itemPrice = getPrice(item.price);
                    const quantity = Number(item.quantity) || 1;

                    const colorName =
                      getLocalizedValue(item.selectedColor?.name) ||
                      getLocalizedValue(item.selectedColor?.color) ||
                      "";

                    return (
                      <div
                        key={item.cartKey}
                        className="flex gap-4 pb-5 border-b border-gray-100"
                      >
                        {/* IMAGE */}
                        <div className="w-24 h-28 bg-gray-100 shrink-0 overflow-hidden">
                          {productImage ? (
                            <img
                              src={productImage}
                              alt={productName}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                              No image
                            </div>
                          )}
                        </div>

                        {/* DETAILS */}
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between gap-2">
                            <h3 className="text-sm font-semibold text-gray-900 line-clamp-2">
                              {productName}
                            </h3>

                            <button
                              type="button"
                              onClick={() => onRemoveItem?.(item.cartKey)}
                              className="text-gray-400 hover:text-red-500 text-xs shrink-0"
                              aria-label={t("remove")}
                            >
                              ✕
                            </button>
                          </div>

                          <p className="text-sm font-semibold mt-2">
                            ${itemPrice.toFixed(2)}
                          </p>

                          {item.selectedSize && (
                            <p className="text-xs text-gray-500 mt-2">
                              {t("size")}: {item.selectedSize}
                            </p>
                          )}

                          {colorName && (
                            <p className="text-xs text-gray-500 mt-1">
                              {t("color")}: {colorName}
                            </p>
                          )}

                          {/* QUANTITY */}
                          <div className="flex items-center justify-between mt-4">
                            <div className="flex items-center border border-gray-300">
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateQuantity?.(item.cartKey, quantity - 1)
                                }
                                className="w-8 h-8 flex items-center justify-center hover:bg-gray-100"
                                aria-label="Decrease quantity"
                              >
                                −
                              </button>

                              <span className="w-8 text-center text-xs">
                                {quantity}
                              </span>

                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateQuantity?.(item.cartKey, quantity + 1)
                                }
                                className="w-8 h-8 flex items-center justify-center hover:bg-gray-100"
                                aria-label="Increase quantity"
                              >
                                +
                              </button>
                            </div>

                            <span className="text-sm font-bold">
                              ${(itemPrice * quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* FOOTER */}
            <div className="border-t border-gray-200 px-6 py-5">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">{t("cartSubtotal")}</span>

                <span className="text-base font-bold">
                  ${cartSubtotal.toFixed(2)}
                </span>
              </div>

              <p className="text-[11px] text-gray-400 mb-5">{t("shipping")}</p>

              <button
                type="button"
                disabled={cartItems.length === 0}
                className={`w-full py-3 text-xs font-semibold tracking-widest transition ${
                  cartItems.length > 0
                    ? "bg-black text-white hover:bg-gray-800"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                {t("cartCheckout")}
              </button>

              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="w-full mt-3 border border-gray-300 py-3 text-xs font-semibold tracking-widest hover:border-black transition"
              >
                {t("continueShopping")}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Navbar;

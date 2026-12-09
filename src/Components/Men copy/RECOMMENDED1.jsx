
import React from "react";
import { useLanguage } from "./Navbar";

// ==========================================
// 1. COLLECTION DATA
// ==========================================

const collections = [
  {
    id: 1,
    image:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Collection%20Banner/Nov/Women%207th.png",
  },
  {
    id: 2,
    image:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Collection%20Banner/Nov/MEN-GATONI.png",
  },
  {
    id: 3,
    image:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Collection%20Banner/Nov/Women%20361.png",
  },
];

// ==========================================
// 2. TRANSLATIONS
// ==========================================

const translations = {
  en: {
    title: "RECOMMENDED COLLECTIONS",
    description: "",
    backTop: "BACK TO TOP",
    collections: "03 COLLECTIONS",
  },

  kh: {
    title: "បណ្ដុំផលិតផលដែលបានណែនាំ",
    description: "",
    backTop: "ត្រឡប់ទៅលើ",
    collections: "បណ្ដុំផលិតផល ០៣",
  },

  zh: {
    title: "精选推荐系列",
    description: "探索我们的独家精选系列",
    backTop: "返回顶部",
    collections: "03 个系列",
  },
};

// ==========================================
// 3. RECOMMENDED COMPONENT
// ==========================================

function Recommended() {
  const { lang } = useLanguage();

  const t = translations[lang] || translations.en;

  // ========================================
  // SCROLL TO TOP
  // ========================================

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ========================================
  // RENDER
  // ========================================

  return (
    <section className="w-full bg-white">

      <div className="relative mx-auto max-w-[1400px] px-10 py-10 max-md:px-6 max-sm:px-4">

        {/* ==================================
            HEADER
        ================================== */}

        <div className="mb-8">

          <p
            className={`mb-2 text-[11px] font-semibold tracking-[2px] text-gray-400 ${
              lang === "kh" ? "font-khmer tracking-normal" : ""
            }`}
          >
            {t.description}
          </p>

          <h1
            className={`text-[36px] font-extrabold leading-tight tracking-[-0.5px] text-black max-md:text-[30px] max-sm:text-[25px] ${
              lang === "kh"
                ? "font-khmer tracking-normal"
                : ""
            }`}
          >
            {t.title}
          </h1>

        </div>

        {/* ==================================
            COLLECTIONS
            DESKTOP: GRID
            MOBILE: CAROUSEL
        ================================== */}

        <div
          className="
            grid grid-cols-3 gap-5

            max-lg:grid-cols-2

            max-sm:flex
            max-sm:gap-4
            max-sm:overflow-x-auto
            max-sm:overflow-y-hidden
            max-sm:snap-x
            max-sm:snap-mandatory
            max-sm:scroll-smooth
            max-sm:pb-3
            max-sm:-mx-4
            max-sm:px-4
            max-sm:[scrollbar-width:none]
            max-sm:[&::-webkit-scrollbar]:hidden
          "
        >

          {collections.map((item) => (

            <div
              key={item.id}
              className="
                group relative aspect-[1.1/1]
                cursor-pointer overflow-hidden
                rounded-xl bg-gray-100

                max-sm:aspect-[0.95/1]
                max-sm:min-w-[85%]
                max-sm:shrink-0
                max-sm:snap-center
              "
            >

              {/* IMAGE ONLY */}

              <img
                src={item.image}
                alt={`Collection ${item.id}`}
                loading="lazy"
                draggable="false"
                className="
                  absolute inset-0
                  h-full w-full
                  object-cover
                  transition-transform
                  duration-700
                  ease-in-out
                 
                "
              />

            </div>

          ))}

        </div>

        {/* ==================================
            BOTTOM SECTION
        ================================== */}

        <div className="mt-6 flex items-center justify-between">

          <div className="h-[1px] flex-1 bg-gray-200" />

          <span
            className={`px-5 text-[10px] font-semibold tracking-[2px] text-gray-400 ${
              lang === "kh" ? "font-khmer tracking-normal" : ""
            }`}
          >
            {t.collections}
          </span>

          <div className="h-[1px] flex-1 bg-gray-200" />

        </div>

        {/* ==================================
            SCROLL TO TOP BUTTON
        ================================== */}

        <div className="mt-5 flex justify-end">

          <button
            type="button"
            onClick={scrollToTop}
            title={t.backTop}
            aria-label={t.backTop}
            className="
              flex h-8 w-8
              items-center justify-center
              rounded-full border border-gray-300
              bg-white text-black
              transition-all duration-300
              hover:-translate-y-1
              hover:border-black
              hover:bg-black
              hover:text-white
            "
          >

            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 15l-6-6-6 6" />
            </svg>

          </button>

        </div>

      </div>

    </section>
  );
}

export default Recommended;

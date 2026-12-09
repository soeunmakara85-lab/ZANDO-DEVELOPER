
import React from "react";
import { useLanguage } from "./Navbar";

// ==========================================
// 1. COLLECTION DATA
// ==========================================

const collections = [
  {
    id: 1,
    image:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Merchant/Updated%20banner%20no%20promotion/Nov/Popular%20brands/Mary%20Bondol.png",

    title: {
      en: "MARY BONDOL",
      kh: "MARY BONDOL",
      zh: "MARY BONDOL",
    },
  },

  {
    id: 2,
    image:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Merchant/Updated%20banner%20no%20promotion/Nov/Popular%20brands/Elysian%20(1).png",

    title: {
      en: "ELYSIAN",
      kh: "ELYSIAN",
      zh: "ELYSIAN",
    },
  },

  {
    id: 3,
    image:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Merchant/Updated%20banner%20no%20promotion/Nov/Popular%20brands/Tuoori.png",

    title: {
      en: "TUOORI",
      kh: "TUOORI",
      zh: "TUOORI",
    },
  },
  {
    id: 3,
    image:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Merchant/Updated%20banner%20no%20promotion/Nov/Popular%20brands/Phka.png",

    title: {
      en: "PHKA",
      kh: "PHKA",
      zh: "PHKA",
    },
  },
  {
    id: 3,
    image:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Merchant/Updated%20banner%20no%20promotion/Nov/Popular%20brands/Slique.png",

    title: {
      en: "SLIQUE Beauty",
      kh: "SLIQUE Beauty",
      zh: "SLIQUE Beauty",
    },
  },
  {
    id: 3,
    image:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Merchant/Updated%20banner%20no%20promotion/Nov/Popular%20brands/Meaki.png",

    title: {
      en: "MEAKI",
      kh: "MEAKI",
      zh: "MEAKI",
    },
  },
];

// ==========================================
// 2. TRANSLATIONS
// ==========================================

const translations = {
  en: {
    title: "MOST POPULAR BRANDS",
    description: "",
  },

  kh: {
    title: "ម៉ាកល្បីៗបំផុត",
    description: "",
  },

  zh: {
    title: "精选推荐系列",
    description: "探索我们的独家精选系列",
  },
};

// ==========================================
// 3. RECOMMENDED COMPONENT
// ==========================================

function MORE_TO_DISCOVER2() {
  const { lang } = useLanguage();

  const t = translations[lang] || translations.en;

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
                group min-w-0
                cursor-pointer

                max-sm:min-w-[85%]
                max-sm:shrink-0
                max-sm:snap-center
              "
            >

              {/* IMAGE */}

              <div
                className="
                  relative aspect-[1.1/1]
                  overflow-hidden

                  max-sm:aspect-[0.95/1]
                "
              >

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

              {/* TEXT BELOW IMAGE */}

              <p
                className={`
                  mt-5
                  text-center
                  text-[17px]
                  font-bold
                  tracking-[1.5px]
                  text-black
                  transition-colors
                  duration-300
                  group-hover:text-gray-500

                  max-sm:text-[16px]

                  ${
                    lang === "kh"
                      ? "font-khmer tracking-normal"
                      : ""
                  }
                `}
              >
                {item.title[lang] || item.title.en}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default MORE_TO_DISCOVER2;

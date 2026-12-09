
import React from "react";
import { useLanguage } from "./Navbar";

// ==========================================
// 1. COLLECTION DATA
// ==========================================

const collections = [
  {
    id: 1,
    image:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Category%20iconsss/Lifestyle/1%20(5).png",
    title: {
      en: "Home & Living",
      kh: "Home & Living",
      zh: "Home & Living",
    },
  },
  {
    id: 2,
    image:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Category%20iconsss/Lifestyle/1%20(2).png",
    title: {
      en: "Kitchen & Dining",
      kh: "Kitchen & Dining",
      zh: "Kitchen & Dining",
    },
  },
  {
    id: 3,
    image:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Category%20iconsss/Lifestyle/1%20(6).png",
    title: {
      en: "Fragrance & Personal Care",
      kh: "Fragrance & Personal Care",
      zh: "TUOORIFragrance & Personal Care",
    },
  },
  {
    id: 4,
    image:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Category%20iconsss/Lifestyle/1.png",
    title: {
      en: "Stationery",
      kh: "Stationery",
      zh: "Stationery",
    },
  },
  {
    id: 5,
    image:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Category%20iconsss/Lifestyle/1%20(3).png",
    title: {
      en: "Toys & Collectibles",
      kh: "Toys & Collectibles",
      zh: "Toys & Collectibles",
    },
  },
  {
    id: 6,
    image:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Category%20iconsss/Lifestyle/1%20(4).png",
    title: {
      en: "Travel & Outdoor",
      kh: "Travel & Outdoor",
      zh: "MEAKI",
    },
  },
];

// ==========================================
// 2. TRANSLATIONS
// ==========================================

const translations = {
  en: {
    title: "LIFESTYLE PICKS",
  },
  kh: {
    title: "ជម្រើសរបៀបរស់នៅ",
  },
  zh: {
    title: "精选推荐系列",
  },
};

// ==========================================
// 3. BANNER 5 COMPONENT
// ==========================================

function Banner5() {
  const { lang } = useLanguage();

  const t = translations[lang] || translations.en;

  return (
    <section className="w-full bg-white">

      <div className="mx-auto max-w-[1400px] px-10 py-12 max-md:px-6 max-sm:px-4">

        {/* HEADER */}

        <div className="mb-8">

          <h1
            className={`
              text-[36px]
              font-extrabold
              leading-tight
              tracking-[-0.8px]
              text-black
              max-md:text-[30px]
              max-sm:text-[25px]
              ${lang === "kh" ? "font-khmer tracking-normal" : ""}
            `}
          >
            {t.title}
          </h1>

        </div>

        {/* COLLECTION GRID */}

        <div
          className="
            grid
            grid-cols-3
            gap-x-5
            gap-y-10

            max-md:grid-cols-2

            max-sm:flex
            max-sm:gap-4
            max-sm:overflow-x-auto
            max-sm:overflow-y-hidden
            max-sm:snap-x
            max-sm:snap-mandatory
            max-sm:scroll-smooth
            max-sm:pb-4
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
                group
                min-w-0
                cursor-pointer

                max-sm:w-[85%]
                max-sm:min-w-[85%]
                max-sm:shrink-0
                max-sm:snap-center
              "
            >

              {/* IMAGE - 1144 x 759 */}

              <div
                className="
                  relative
                  aspect-[1144/759]
                  w-full
                  overflow-hidden
                  bg-gray-100
                "
              >

                <img
                  src={item.image}
                  alt={item.title.en}
                  loading="lazy"
                  draggable="false"
                  className="
                    absolute
                    inset-0
                    h-full
                    w-full
                    object-cover
                    transition-transform
                    duration-700
                    ease-in-out
                    group-hover:scale-[1.035]
                  "
                />

              </div>

              {/* BRAND NAME */}

              <p
                className={`
                  mt-5
                  text-[19px]
                  font-bold
                  tracking-[1.5px]
                  text-black
                  transition-colors
                  duration-300
                  group-hover:text-gray-500

                  max-md:text-[17px]
                  max-sm:mt-4
                  max-sm:text-[17px]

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

export default Banner5;

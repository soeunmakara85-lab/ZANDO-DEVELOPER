
import React, { useRef } from "react";
import { useLanguage } from "./Navbar";

// =====================================
// CATEGORY DATA
// =====================================

const categories = [
  {
    id: 1,
    key: "makeup",
    imgSrc:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Icon%20Category/Beauty/Update/Makeup_Web.png",
  },
  {
    id: 2,
    key: "skincare",
    imgSrc:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Icon%20Category/Beauty/Update/Skincare_Web.png",
  },
  {
    id: 3,
    key: "fragrance",
    imgSrc:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Icon%20Category/Beauty/Update/Perfume_Web%20(6).png",
  },
  {
    id: 4,
    key: "personalCare",
    imgSrc:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Icon%20Category/Beauty/Update/PersonalCare_Web.png",
  },
  {
    id: 5,
    key: "haircare",
    imgSrc:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Icon%20Category/Beauty/Update/HairProduct_Web.p.png",
  },
  {
    id: 6,
    key: "bathBodyCare",
    imgSrc:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Icon%20Category/Beauty/Update/Bath&Body_Web.png",
  },
];

// =====================================
// LOCAL TRANSLATIONS
// =====================================

const localTranslations = {
  en: {
    title: "SHOP BY CATEGORY",
    makeup: "Makeup",
    skincare: "Skincare",
    fragrance: "Fragrance",
    personalCare: "Personal Care",
    haircare: "Hair Care",
    bathBodyCare: "Bath & Body Care",
  },

  kh: {
    title: "ទិញទំនិញតាមប្រភេទ",
    makeup: "គ្រឿងសម្អាង",
    skincare: "ថែរក្សាស្បែក",
    fragrance: "ទឹកអប់",
    personalCare: "ការថែរក្សាផ្ទាល់ខ្លួន",
    haircare: "ថែរក្សាសក់",
    bathBodyCare: "ផលិតផលងូតទឹក និងថែរក្សារាងកាយ",
  },

  zh: {
    title: "按类别购物",
    makeup: "化妆品",
    skincare: "护肤品",
    fragrance: "香水",
    personalCare: "个人护理",
    haircare: "护发产品",
    bathBodyCare: "沐浴与身体护理",
  },
};

// =====================================
// CATEGORY COMPONENT
// =====================================

function CATEGORY2() {
  const { lang, t } = useLanguage();
  const carouselRef = useRef(null);

  const isKhmer = lang === "kh";

  // =====================================
  // TRANSLATION
  // =====================================

  const translate = (key) => {
    return (
      localTranslations[lang]?.[key] ||
      (typeof t === "function" ? t(key) : null) ||
      key
    );
  };

  // =====================================
  // MOBILE CAROUSEL
  // =====================================

  const scrollCarousel = (direction) => {
    const container = carouselRef.current;
    if (!container) return;

    container.scrollBy({
      left: direction * container.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Kantumruy+Pro:wght@400;500;600;700;800&display=swap');

        .category-khmer {
          font-family: 'Kantumruy Pro', sans-serif;
        }

        .category-scrollbar::-webkit-scrollbar {
          display: none;
        }

        .category-scrollbar {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        @keyframes categoryFadeUp {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .category-heading {
          animation: categoryFadeUp 0.8s ease both;
        }

        .category-card {
          animation: categoryFadeUp 0.7s ease both;
        }

        .category-image {
          transition:
            transform 0.65s cubic-bezier(0.2, 0.7, 0.2, 1),
            filter 0.4s ease;
        }

        .category-card:hover .category-image {
          transform: scale(1.08);
        }

        .category-card:active .category-image {
          transform: scale(1.03);
        }

        @media (prefers-reduced-motion: reduce) {
          .category-card,
          .category-heading {
            animation: none;
          }

          .category-image {
            transition: none;
          }
        }
      `}</style>

      <section
        lang={lang}
        className={`
          w-full
          bg-white
          py-10
          sm:py-12
          md:py-16
          overflow-hidden
          ${isKhmer ? "category-khmer" : "font-sans"}
        `}
      >
        {/* =====================================
            SECTION TITLE
            NO UNDERLINE
        ===================================== */}

        <div className="
          category-heading
          text-center
          px-4
          mb-8
          sm:mb-10
          md:mb-12
        ">
          <h2
            className={`
              text-xl
              sm:text-2xl
              md:text-3xl
              font-black
              text-black
              tracking-wide
              ${isKhmer ? "leading-relaxed" : "uppercase"}
            `}
          >
            {translate("title")}
          </h2>
        </div>

        {/* =====================================
            MOBILE CAROUSEL CONTROLS
        ===================================== */}

        <div className="
          flex
          justify-end
          items-center
          gap-2
          px-5
          mb-4
          sm:hidden
        ">

          <button
            type="button"
            onClick={() => scrollCarousel(-1)}
            aria-label="Previous categories"
            className="
              w-9 h-9
              rounded-full
              border border-gray-200
              flex items-center justify-center
              text-black
              hover:bg-black hover:text-white
              transition-all duration-300
            "
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                d="M15 18l-6-6 6-6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => scrollCarousel(1)}
            aria-label="Next categories"
            className="
              w-9 h-9
              rounded-full
              border border-gray-200
              flex items-center justify-center
              text-black
              hover:bg-black hover:text-white
              transition-all duration-300
            "
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                d="M9 18l6-6-6-6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

        </div>

        {/* =====================================
            MOBILE CAROUSEL
            2 ITEMS PER VIEW
        ===================================== */}

        <div
          ref={carouselRef}
          className="
            category-scrollbar
            sm:hidden
            flex
            gap-3
            overflow-x-auto
            scroll-smooth
            snap-x
            snap-mandatory
            px-4
            pb-5
          "
        >
          {categories.map((category, index) => (

            <div
              key={category.id}
              className="
                category-card
                group
                flex-shrink-0
                w-[calc((100%-12px)/2)]
                snap-start
                text-center
                cursor-pointer
              "
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >

              <div className="
                w-full
                aspect-square
                overflow-hidden
                flex
                items-center
                justify-center
                mb-3
              ">
                <img
                  src={category.imgSrc}
                  alt={translate(category.key)}
                  loading="lazy"
                  draggable="false"
                  className="
                    category-image
                    w-full
                    h-full
                    object-contain
                  "
                  onError={(e) => {
                    e.currentTarget.style.opacity = "0";
                  }}
                />
              </div>

              <h3 className={`
                text-xs
                font-semibold
                text-black
                leading-relaxed
                transition-colors
                duration-300
                group-hover:text-gray-500
                ${isKhmer ? "text-[13px]" : ""}
              `}>
                {translate(category.key)}
              </h3>

            </div>

          ))}
        </div>

        {/* =====================================
            TABLET + DESKTOP GRID
        ===================================== */}

        <div className="
          hidden
          sm:grid
          w-full
          max-w-[1500px]
          mx-auto
          px-6
          lg:px-10
          grid-cols-3
          lg:grid-cols-6
          gap-x-6
          lg:gap-x-7
          gap-y-10
          lg:gap-y-12
        ">
          {categories.map((category, index) => (

            <div
              key={category.id}
              className="
                category-card
                group
                min-w-0
                flex
                flex-col
                items-center
                text-center
                cursor-pointer
              "
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >

              <div className="
                w-full
                aspect-square
                flex
                items-center
                justify-center
                overflow-hidden
                mb-4
              ">
                <img
                  src={category.imgSrc}
                  alt={translate(category.key)}
                  loading="lazy"
                  draggable="false"
                  className="
                    category-image
                    w-full
                    h-full
                    object-contain
                  "
                  onError={(e) => {
                    e.currentTarget.style.opacity = "0";
                  }}
                />
              </div>

              <h3 className={`
                text-sm
                md:text-base
                lg:text-[17px]
                text-black
                font-semibold
                tracking-tight
                leading-relaxed
                transition-colors
                duration-300
                group-hover:text-gray-500
                ${isKhmer ? "category-khmer" : ""}
              `}>
                {translate(category.key)}
              </h3>

            </div>

          ))}
        </div>

      </section>
    </>
  );
}

export default CATEGORY2;

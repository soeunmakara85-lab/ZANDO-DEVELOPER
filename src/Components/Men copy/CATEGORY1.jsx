import React, { useRef, useState } from "react";
import { useLanguage } from "./Navbar";

function CATEGORY1() {
  const { lang } = useLanguage();

  // ==========================================
  // 1. CATEGORY DATA
  // ==========================================
  const categories = [
    {
      id: 1,
      name: {
        en: "SMART CASUAL",
        kh: "សម្លៀកបំពាក់ស្ទីលសាមញ្ញ",
        zh: "休闲时尚",
      },
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Icon%20Category/Nov/21.png",
    },
    {
      id: 2,
      name: {
        en: "FALL/WINTER",
        kh: "រដូវស្លឹកឈើជ្រុះ និងរដូវរងា",
        zh: "秋冬系列",
      },
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Icon%20Category/Nov/18.png",
    },
    {
      id: 3,
      name: {
        en: "SPORTSWEAR",
        kh: "សម្លៀកបំពាក់កីឡា",
        zh: "运动服饰",
      },
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Icon%20Category/Nov/16.png",
    },
    {
      id: 4,
      name: {
        en: "COLLECTIONS",
        kh: "បណ្តុំសម្លៀកបំពាក់",
        zh: "精选系列",
      },
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Icon%20Category/Nov/17.png",
    },
    {
      id: 5,
      name: {
        en: "COLLECTIONS",
        kh: "បណ្តុំសម្លៀកបំពាក់",
        zh: "精选系列",
      },
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Icon%20Category/Nov/23.png",
    },
    {
      id: 6,
      name: {
        en: "COLLECTIONS",
        kh: "បណ្តុំសម្លៀកបំពាក់",
        zh: "精选系列",
      },
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Icon%20Category/Nov/20.png",
    },
  ];

  // ==========================================
  // 2. TRANSLATIONS
  // ==========================================
  const translations = {
    en: {
      title: "SHOP BY CATEGORY",
      previous: "Previous categories",
      next: "Next categories",
    },
    kh: {
      title: "ទិញតាមប្រភេទ",
      previous: "ប្រភេទមុន",
      next: "ប្រភេទបន្ទាប់",
    },
    zh: {
      title: "按类别选购",
      previous: "上一个类别",
      next: "下一个类别",
    },
  };

  const currentText = translations[lang] || translations.en;

  // ==========================================
  // 3. CAROUSEL STATES
  // ==========================================
  const sliderRef = useRef(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Update arrow states
  const updateButtons = () => {
    const slider = sliderRef.current;

    if (!slider) return;

    setCanScrollLeft(slider.scrollLeft > 5);

    setCanScrollRight(
      slider.scrollLeft + slider.clientWidth < slider.scrollWidth - 5,
    );
  };

  // Scroll carousel
  const scrollCarousel = (direction) => {
    const slider = sliderRef.current;

    if (!slider) return;

    const firstItem = slider.querySelector(".category-item");

    if (!firstItem) return;

    const gap = window.innerWidth >= 640 ? 24 : 16;
    const itemWidth = firstItem.getBoundingClientRect().width;

    slider.scrollBy({
      left: direction * (itemWidth + gap),
      behavior: "smooth",
    });
  };

  // ==========================================
  // 4. COMPONENT UI
  // ==========================================
  return (
    <section className="w-full bg-white py-10 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        {/* HEADER SECTION */}
        <div className="flex justify-between items-center border-b border-gray-200 pb-4 mb-8">
          <h2
            className="
            text-xl
            sm:text-2xl
            md:text-3xl
            font-black
            uppercase
            tracking-tight
            text-gray-900
          "
          >
            {currentText.title}
          </h2>

          {/* NAVIGATION ARROWS */}
          <div className="flex gap-1 flex-shrink-0">
            <button
              onClick={() => scrollCarousel(-1)}
              disabled={!canScrollLeft}
              className={`
                w-9 h-9 sm:w-10 sm:h-10
                flex items-center justify-center
                text-white
                transition-colors duration-300
                ${
                  canScrollLeft
                    ? "bg-gray-700 hover:bg-black"
                    : "bg-gray-300 cursor-not-allowed"
                }
              `}
              aria-label={currentText.previous}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <button
              onClick={() => scrollCarousel(1)}
              disabled={!canScrollRight}
              className={`
                w-9 h-9 sm:w-10 sm:h-10
                flex items-center justify-center
                text-white
                transition-colors duration-300
                ${
                  canScrollRight
                    ? "bg-gray-700 hover:bg-black"
                    : "bg-gray-300 cursor-not-allowed"
                }
              `}
              aria-label={currentText.next}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* CAROUSEL SECTION */}
        <div
          ref={sliderRef}
          onScroll={updateButtons}
          className="
            flex
            gap-4
            sm:gap-6
            overflow-x-auto
            scroll-smooth
            snap-x
            snap-mandatory
            scrollbar-hide
          "
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="
                category-item
                flex-shrink-0
                w-[calc((100%-16px)/2)]
                lg:w-[calc((100%-72px)/4)]
                snap-start
                group
                cursor-pointer
                flex
                flex-col
                items-center
              "
            >
              {/* IMAGE */}
              <div
                className="
                w-full
                aspect-[3/4]
                overflow-hidden
                bg-gray-100
                mb-3
                sm:mb-4
              "
              >
                <img
                  src={cat.image}
                  alt={cat.name[lang] || cat.name.en}
                  loading="lazy"
                  draggable="false"
                  className="
                    w-full
                    h-full
                    object-cover
                    group-hover:scale-105
                    transition-transform
                    duration-500
                    ease-in-out
                  "
                />
              </div>

              {/* CATEGORY NAME */}
              <h3
                className="
                text-xs
                sm:text-sm
                md:text-base
                font-medium
                tracking-wide
                uppercase
                text-center
                text-black
                group-hover:text-pink-500
                transition-colors
              "
              >
                {cat.name[lang] || cat.name.en}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CATEGORY1;

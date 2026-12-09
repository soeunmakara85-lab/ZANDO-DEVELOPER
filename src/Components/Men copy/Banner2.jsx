
import React, { useState, useRef, useEffect } from "react";
import { useLanguage } from "./Navbar";

// =====================================
// BRAND DATA
// =====================================

const brands = [
  {
    id: 1,
    name: "HUAA",
    image:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Merchant/New%20Brands%20Coming%20/HUAA.png",
  },
  {
    id: 2,
    name: "L'AMORE CAMBODIA",
    image:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Merchant/New%20Brands%20Coming%20/Kesar%20La'more.png",
  },
  {
    id: 3,
    name: "Peter & More",
    image:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Merchant/New%20Brands%20Coming%20/Peter%20&%20More.png",
  },
  {
    id: 4,
    name: "ABJ Skincare",
    image:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/brands%20icon/ABJ%20Skinare.png",
  },
  {
    id: 5,
    name: "HORI",
    image:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/brands%20icon/Hori.png",
  },
  {
    id: 6,
    name: "Her Place",
    image:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/brands%20icon/Her%20Place.png",
  },
  {
    id: 7,
    name: "BURAN",
    image:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Merchant/New%20Brands%20Coming%20/b.png",
  },
];

// =====================================
// RESPONSIVE CARD COUNT
// =====================================

const getVisibleCards = () => {
  if (typeof window === "undefined") return 5;
  if (window.innerWidth < 640) return 2;
  if (window.innerWidth < 1024) return 3;
  return 5;
};

// =====================================
// MAIN COMPONENT
// =====================================

function Banner2() {
  const { lang, t } = useLanguage();

  const sliderRef = useRef(null);

  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [visibleCards, setVisibleCards] = useState(getVisibleCards);

  const totalSlides = Math.max(
    1,
    brands.length - visibleCards + 1
  );

  // =====================================
  // KHMER FONT
  // =====================================

  const fontClass = lang === "kh" ? "font-khmer" : "";

  // =====================================
  // ACCESSIBILITY TRANSLATIONS
  // =====================================

  const labels = {
    kh: {
      previous: "ម៉ាកមុន",
      next: "ម៉ាកបន្ទាប់",
      slide: "ទៅកាន់ស្លាយ",
    },
    en: {
      previous: "Previous brands",
      next: "Next brands",
      slide: "Go to slide",
    },
    zh: {
      previous: "上一个品牌",
      next: "下一个品牌",
      slide: "前往幻灯片",
    },
  };

  const currentLabels = labels[lang] || labels.en;

  // =====================================
  // RESPONSIVE
  // =====================================

  useEffect(() => {
    const handleResize = () => {
      setVisibleCards(getVisibleCards());
      setActiveSlide(0);

      if (sliderRef.current) {
        sliderRef.current.scrollTo({
          left: 0,
          behavior: "smooth",
        });
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // =====================================
  // SCROLL TO SLIDE
  // =====================================

  const scrollToSlide = (index) => {
    if (!sliderRef.current) return;

    const slider = sliderRef.current;
    const card = slider.querySelector(".brand-card");

    if (!card) return;

    const gap = 16;
    const cardWidth = card.offsetWidth + gap;

    const nextIndex = Math.max(
      0,
      Math.min(index, totalSlides - 1)
    );

    slider.scrollTo({
      left: nextIndex * cardWidth,
      behavior: "smooth",
    });

    setActiveSlide(nextIndex);
  };

  // =====================================
  // NEXT / PREVIOUS
  // =====================================

  const handleNext = () => {
    const next =
      activeSlide >= totalSlides - 1
        ? 0
        : activeSlide + 1;

    scrollToSlide(next);
  };

  const handlePrev = () => {
    const previous =
      activeSlide <= 0
        ? totalSlides - 1
        : activeSlide - 1;

    scrollToSlide(previous);
  };

  // =====================================
  // AUTO PLAY
  // =====================================

  useEffect(() => {
    if (isPaused || totalSlides <= 1) return;

    const timer = setInterval(() => {
      setActiveSlide((current) => {
        const next =
          current >= totalSlides - 1 ? 0 : current + 1;

        const slider = sliderRef.current;
        const card = slider?.querySelector(".brand-card");

        if (slider && card) {
          slider.scrollTo({
            left: next * (card.offsetWidth + 16),
            behavior: "smooth",
          });
        }

        return next;
      });
    }, 3500);

    return () => clearInterval(timer);
  }, [isPaused, totalSlides]);

  // =====================================
  // TRACK MANUAL SCROLL
  // =====================================

  const handleScroll = () => {
    if (!sliderRef.current) return;

    const slider = sliderRef.current;
    const card = slider.querySelector(".brand-card");

    if (!card) return;

    const index = Math.round(
      slider.scrollLeft / (card.offsetWidth + 16)
    );

    setActiveSlide(
      Math.min(index, totalSlides - 1)
    );
  };

  // =====================================
  // RENDER
  // =====================================

  return (
    <section
      className={`w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans ${fontClass}`}
    >

      {/* HEADER */}

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-2xl sm:text-3xl font-bold text-black uppercase tracking-wide">
          {t("brands")}
        </h2>

        {/* NAVIGATION BUTTONS */}

        <div className="flex gap-1">

          <button
            type="button"
            onClick={handlePrev}
            aria-label={currentLabels.previous}
            className="w-10 h-10 bg-gray-400 hover:bg-black text-white flex items-center justify-center transition-all duration-300 active:scale-90"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 19.5L8.25 12l7.5-7.5"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label={currentLabels.next}
            className="w-10 h-10 bg-gray-800 hover:bg-black text-white flex items-center justify-center transition-all duration-300 active:scale-90"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 4.5l7.5 7.5-7.5 7.5"
              />
            </svg>
          </button>

        </div>
      </div>

      {/* DIVIDER */}

      <div className="w-full h-px bg-gray-200 mb-8" />

      {/* CAROUSEL */}

      <div
        className="relative"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >

        <div
          ref={sliderRef}
          onScroll={handleScroll}
          className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide scroll-smooth"
        >

          {brands.map((brand) => (
            <div
              key={brand.id}
              className="brand-card flex-shrink-0 snap-start w-[calc((100%-16px)/2)] sm:w-[calc((100%-32px)/3)] lg:w-[calc((100%-64px)/5)]"
            >

              <div className="w-full aspect-square overflow-hidden bg-gray-100 group cursor-pointer">

                <img
                  src={brand.image}
                  alt={brand.name}
                  loading="lazy"
                  draggable="false"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />

              </div>

            </div>
          ))}

        </div>

        {/* DOTS */}

        <div className="flex justify-center items-center gap-2 mt-8">

          {Array.from(
            { length: totalSlides },
            (_, index) => (
              <button
                type="button"
                key={index}
                onClick={() => scrollToSlide(index)}
                aria-label={`${currentLabels.slide} ${index + 1}`}
                aria-current={
                  activeSlide === index ? "true" : undefined
                }
                className={`rounded-full transition-all duration-300 ${
                  activeSlide === index
                    ? "w-6 h-2 bg-black"
                    : "w-2 h-2 bg-gray-300 hover:bg-gray-500"
                }`}
              />
            )
          )}

        </div>

      </div>

      {/* CUSTOM CSS */}

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        .brand-card {
          user-select: none;
        }

        @media (prefers-reduced-motion: reduce) {
          .scroll-smooth {
            scroll-behavior: auto !important;
          }
        }
      `}</style>

    </section>
  );
}

export default Banner2;


import React, { useState, useEffect } from "react";
import { useLanguage } from "./Navbar";

// =====================================
// CAROUSEL IMAGES
// ALL IMAGES SAME SIZE: 1920 x 550
// =====================================

const slides = [
  {
    id: 1,
    image:
      " https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Hero%20Banner%20-%20New%20Arrivals/SEP/Zandokid_web%20banner_1920x550px.jpgnew%20size.jpg", 
    id: 2,
    alt: "ZANDO Collection",
  },
  {
   
    image:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Sale/Big%20Sale/2026/ABA/1Duo%20Giveaway_CollectioBanner_ZANDO%20(2160x534)%20(2).jpg",
    alt: "ZANDO Sale",
  },
];

function Slishow3() {
  const { t } = useLanguage();

  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // =====================================
  // AUTO SLIDE
  // =====================================

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused]);

  // =====================================
  // NAVIGATION
  // =====================================

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  const goToSlide = (index) => {
    setActiveSlide(index);
  };

  // =====================================
  // TRANSLATION
  // =====================================

  const labels = {
    previous: t("carouselPrevious") || "Previous slide",
    next: t("carouselNext") || "Next slide",
    slide: t("carouselSlide") || "Go to slide",
  };

  return (
    <section
      className="relative w-full overflow-hidden bg-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      {/* =====================================
          SAME SIZE IMAGE CONTAINER
      ===================================== */}

      <div className="relative w-full aspect-[1920/550] overflow-hidden bg-gray-100">

        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out ${
              activeSlide === index
                ? "opacity-100 z-10"
                : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              className="block w-full h-full object-fill"
              draggable="false"
            />
          </div>
        ))}

        {/* =====================================
            PREVIOUS BUTTON
        ===================================== */}

        <button
          type="button"
          onClick={prevSlide}
          aria-label={labels.previous}
          className="absolute left-3 sm:left-5 md:left-8 top-1/2 -translate-y-1/2 z-20 w-9 h-9 md:w-12 md:h-12 bg-[#4a5a68]/80 hover:bg-black text-white flex items-center justify-center rounded-sm transition-all duration-300"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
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

        {/* =====================================
            NEXT BUTTON
        ===================================== */}

        <button
          type="button"
          onClick={nextSlide}
          aria-label={labels.next}
          className="absolute right-3 sm:right-5 md:right-8 top-1/2 -translate-y-1/2 z-20 w-9 h-9 md:w-12 md:h-12 bg-[#4a5a68]/80 hover:bg-black text-white flex items-center justify-center rounded-sm transition-all duration-300"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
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

        {/* =====================================
            DOT INDICATORS
        ===================================== */}

        <div className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goToSlide(index)}
              aria-label={`${labels.slide} ${index + 1}`}
              aria-current={activeSlide === index ? "true" : undefined}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeSlide === index
                  ? "w-7 bg-black"
                  : "w-2 bg-white hover:bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Slishow3;

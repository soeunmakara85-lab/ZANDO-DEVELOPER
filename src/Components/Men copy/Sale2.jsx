
import React, { useEffect, useState } from "react";

// =====================================
// IMAGE DATA
// =====================================

const saleItems = [
  {
    id: 1,
    image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Merchant/sale/Nov/11Sale.png",
    alt: "Sale promotion 1",
  },
  {
    id: 2,
    image:
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Merchant/Product%20by%20Category%20%20banner/pads.png",
    alt: "Bra pad and covers",
  },
  {
    id: 3,
    image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Merchant/Product%20by%20Category%20%20banner/ptach.png",
    alt: "Sale promotion 3",
  },
  {
    id: 4,
    image: "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Merchant/Product%20by%20Category%20%20banner/men.png",
    alt: "New collection",
  },
];

// =====================================
// SALE COMPONENT
// =====================================

function Sale2() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);

  // =====================================
  // RESPONSIVE
  // =====================================

  useEffect(() => {
    const updateView = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };

    updateView();

    window.addEventListener("resize", updateView);

    return () => {
      window.removeEventListener("resize", updateView);
    };
  }, []);

  // =====================================
  // CAROUSEL SETTINGS
  // =====================================

  const maxIndex = Math.max(
    0,
    saleItems.length - itemsPerView
  );

  useEffect(() => {
    setCurrentIndex((prev) =>
      Math.min(prev, maxIndex)
    );
  }, [maxIndex]);

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev >= maxIndex ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev <= 0 ? maxIndex : prev - 1
    );
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  // =====================================
  // CARD SIZE
  // =====================================

  const gap = itemsPerView === 1 ? 16 : 24;

  const cardWidth = `calc((100% - ${
    (itemsPerView - 1) * gap
  }px) / ${itemsPerView})`;

  const translateX = `calc(-${currentIndex} * (${cardWidth} + ${gap}px))`;

  return (
    <section className="
      w-full
      bg-white
      py-8
      sm:py-10
      md:py-14
      px-4
      sm:px-6
      lg:px-10
      overflow-hidden
    ">

      <div className="max-w-[1600px] mx-auto">

        {/* =====================================
            CAROUSEL
        ===================================== */}

        <div className="relative">

          {/* VIEWPORT */}

          <div className="overflow-hidden">

            {/* TRACK */}

            <div
              className="
                flex
                
                duration-700
                ease-in-out
                will-change-transform
              "
              style={{
                gap: `${gap}px`,
                transform: `translateX(${translateX})`,
              }}
            >

              {saleItems.map((item) => (

                <div
                  key={item.id}
                  style={{
                    flex: `0 0 ${cardWidth}`,
                  }}
                  className="
                    relative
                    aspect-[498/459]
                    overflow-hidden
                    bg-gray-100
                    group
                  "
                >

                  {/* IMAGE */}

                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    draggable="false"
                    className="
                      absolute
                      inset-0
                      w-full
                      h-full
                      object-cover
                     
                      duration-700
                      ease-out
                     
                    "
                  />

                </div>

              ))}

            </div>

          </div>

          {/* =====================================
              PREVIOUS BUTTON
          ===================================== */}

          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="
              absolute
              top-1/2
              -left-3
              sm:-left-5
              -translate-y-1/2
              z-20
              w-10
              h-10
              sm:w-12
              sm:h-12
              bg-white
              shadow-lg
              border
              border-gray-200
              flex
              items-center
              justify-center
              text-black
              hover:bg-black
              hover:text-white
              transition-all
              duration-300
              active:scale-90
            "
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-5 h-5"
            >
              <path
                d="M15 18l-6-6 6-6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* =====================================
              NEXT BUTTON
          ===================================== */}

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="
              absolute
              top-1/2
              -right-3
              sm:-right-5
              -translate-y-1/2
              z-20
              w-10
              h-10
              sm:w-12
              sm:h-12
              bg-black
              shadow-lg
              flex
              items-center
              justify-center
              text-white
              
              
              duration-300
              active:scale-90
            "
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-5 h-5"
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
            CAROUSEL DOTS
        ===================================== */}

        <div className="
          flex
          justify-center
          items-center
          gap-2
          mt-6
          sm:mt-8
        ">

          {Array.from({
            length: maxIndex + 1,
          }).map((_, index) => (

            <button
              key={index}
              type="button"
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={
                currentIndex === index ? "true" : undefined
              }
              className={`
                h-2
                rounded-full
                transition-all
                duration-300
                ${
                  currentIndex === index
                    ? "w-7 bg-black"
                    : "w-2 bg-gray-300 hover:bg-gray-500"
                }
              `}
            />

          ))}

        </div>

      </div>

    </section>
  );
}

export default Sale2;

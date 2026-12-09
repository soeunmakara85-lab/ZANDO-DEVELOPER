
import React, {
  useRef,
  useState,
  useEffect,
  useCallback,
} from "react";

import { useLanguage } from "./Navbar";

// =====================================
// PRODUCT DATA
// =====================================

const products = [
  {
    id: 1,
    brand: "Elyne",
    name: {
      en: "Esculen Brightening Serum",
      kh: "អាវយឺត UNISEX LEMON GRAPHIC",
      zh: "中性柠檬印花T恤",
    },
    price: 14.59,
    originalPrice: null,
    isNew: true,
    discount: null,
    images: [
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/2026-10/ELY26101000001/EBS%20(1).png",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/2026-10/ELY26101000001/EBS%20(26).png",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/2026-10/ELY26101000001/EBS%20(7).png",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/2026-10/ELY26101000001/EBS%20(3).png",
    ],
    colors: [
      {
        name: {
          en: "White",
          kh: "ស",
          zh: "白色",
        },
        image:
          "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/2026-10/ELY26101000001/EBS%20(1).png",
      },
    ],
    sizes: ["30ml"],
    category: {
      en: "T-Shirts",
      kh: "អាវយឺត",
      zh: "T恤",
    },
  },

  {
    id: 2,
    brand: "Elysian Care",
    name: {
      en: "WHITE-ACTIVATING CREAM",
      kh: "អាវ Hoodie មានខ្សែរ៉ូត",
      zh: "贴布拉链连帽卫衣",
    },
    price: 27.95,
    originalPrice: null,
    isNew: true,
    discount: null,
    images: [
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-09/ELS26091400001/WHITE-ACTIVATING%20CREAM%20(4).png",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-09/ELS26091400001/WHITE-ACTIVATING%20CREAM%20(9).jpg",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-09/ELS26091400001/WHITE-ACTIVATING%20CREAM%20(5).png",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-09/ELS26091400001/WHITE-ACTIVATING%20CREAM%20(2).png",
    ],
    colors: [
      {
        name: {
          en: "White",
          kh: "ស",
          zh: "黑色",
        },
        image:
          "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-09/ELS26091400001/WHITE-ACTIVATING%20CREAM%20(4).png",
      },
    ],
    sizes: ["50ml", ],
    category: {
      en: "Sweatshirts",
      kh: "អាវ Sweatshirt",
      zh: "卫衣",
    },
  },

  {
    id: 3,
    brand: "MEAKI",
    name: {
      en: "Lift-Up Bra",
      kh: "អាវយឺតក្រាហ្វិកស្រទាប់ៗដែលមានស្នាមជ្រួញ",
      zh: "长袖纽扣衬衫",
    },
    price: 16.76,
    originalPrice: 20.95,
    isNew: false,
    discount: "-20%",
    images: [
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/merchant/meaki/2026-07/MK2607300006/lift%20up%20bra%20-%20Copy.jpg",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/merchant/meaki/2026-07/MK2607300006/Lift%20Up%20Bra%20before%20after1%20-%20Copy.jpg",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/merchant/meaki/2026-07/MK2607300006/lift%20up%20bra%20.%20-%20Copy.jpg",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/merchant/meaki/2026-07/MK2607300006/How%20to%20use%20-%20lift-up%20bra%20-%20Copy.jpg",
    ],
    colors: [
      {
        name: {
          en: "White",
          kh: "ស",
          zh: "白色",
        },
        image:
          "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/merchant/meaki/2026-07/MK2607300006/lift%20up%20bra%20-%20Copy.jpg",
      },
    ],
    sizes: ["Free Size", ],
    category: {
      en: "Shirts",
      kh: "អាវ",
      zh: "衬衫",
    },
  },

  {
    id: 4,
    brand: "VOROTEY BY TEMPLE EST.2002",
    name: {
      en: "Underarm Whitening Care Cream",
      kh: "ខោកាហ្គោប្រភេទ Hybrid Denim Paneled",
      zh: "印花圆领卫衣",
    },
    price: 20.97,
    originalPrice: 29.95,
    isNew: false,
    discount: "-30%",
    images: [
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-09/VRT26092600001/IMG_3516.JPG",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-09/VRT26092600001/IMG_3259.JPG",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-09/VRT26092600001/IMG_3267.JPG",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-09/VRT26092600001/Poster.jpg",
    ],
    colors: [
      {
        name: {
          en: "Orange",
          kh: "ពណ៌ទឹកក្រូច",
          zh: "黑色",
        },
        image:
          "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-09/VRT26092600001/IMG_3516.JPG",
      },
    ],
    sizes: ["7g", ],
    category: {
      en: "Sweatshirts",
      kh: "អាវ Sweatshirt",
      zh: "卫衣",
    },
  },

  {
    id: 5,
    brand: "Rawe",
    name: {
      en: "Champagne Glow",
      kh: "ខោជើងវែងមានខ្សែចង",
      zh: "印花圆领卫衣",
    },
    price: 12,
    originalPrice: 29.95,
    isNew: false,
    discount: "-30%",
    images: [
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-08/RAWE-CG/Champagne%20Glow%20(1).png",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-08/RAWE-CG/Champagne%20Glow%20(%20Christ%20).jpg",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-08/RAWE-CG/glow%20(2).png"
    ],
    colors: [
      {
        name: {
          en: "white",
          kh: "ស",
          zh: "黑色",
        },
        image:
          "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-08/RAWE-CG/Champagne%20Glow%20(1).png",
      },
    ],
    sizes: ["OneSize",],
    category: {
      en: "Sweatshirts",
      kh: "អាវ Sweatshirt",
      zh: "卫衣",
    },
  },

  {
    id: 6,
    brand: "TEN11",
    name: {
      en: "Golden Lily Nail",
      kh: "អាវ Sweatshirt មានរូបភាព",
      zh: "印花圆领卫衣",
    },
    price: 5.95,
   
    images: [
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-09/GZ26092800005/Golden%20Lily.jpg",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-09/GZ26092800005/Golden%20Lily1.jpg",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-09/GZ26092800005/AN%20(1).jpg",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-09/GZ26092800005/AN%20(2).jpg",
    ],
    colors: [
      {
        name: {
          en: "Black",
          kh: "ខ្មៅ",
          zh: "黑色",
        },
        image:
          "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-09/GZ26092800005/Golden%20Lily.jpg",
      },
    ],
    sizes: ["S", "M",],
    category: {
      en: "Sweatshirts",
      kh: "អាវ Sweatshirt",
      zh: "卫衣",
    },
  },
];

// =====================================
// TRANSLATIONS
// =====================================

const translations = {
  en: {
    title: "TRENDING NOW",
    seeMore: "SEE MORE",
    new: "New in",
    previous: "Previous products",
    next: "Next products",
    favorite: "Add to favorites",
    removeFavorite: "Remove from favorites",
    viewProduct: "View product",
  },

  kh: {
    title: "កំពុងពេញនិយមឥឡូវនេះ",
    seeMore: "មើលបន្ថែម",
    new: "ថ្មីៗ",
    previous: "ផលិតផលមុន",
    next: "ផលិតផលបន្ទាប់",
    favorite: "បន្ថែមទៅចំណូលចិត្ត",
    removeFavorite: "ដកចេញពីចំណូលចិត្ត",
    viewProduct: "មើលផលិតផល",
  },

  zh: {
    title: "七周年系列",
    seeMore: "查看更多",
    new: "新品",
    previous: "上一个商品",
    next: "下一个商品",
    favorite: "添加到收藏",
    removeFavorite: "取消收藏",
    viewProduct: "查看商品",
  },
};

// =====================================
// COLLECTION COMPONENT
// =====================================

function Collection2({ onProductClick }) {
  const { lang } = useLanguage();

  const currentLang = translations[lang] ? lang : "en";
  const t = translations[currentLang];

  const carouselRef = useRef(null);

  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);
  const dragged = useRef(false);

  const [favorites, setFavorites] = useState([]);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  // =====================================
  // UPDATE CAROUSEL ARROWS
  // =====================================

  const updateArrows = useCallback(() => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    setCanScrollLeft(carousel.scrollLeft > 5);

    setCanScrollRight(
      carousel.scrollLeft + carousel.clientWidth <
        carousel.scrollWidth - 5
    );
  }, []);

  useEffect(() => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    updateArrows();

    carousel.addEventListener("scroll", updateArrows);
    window.addEventListener("resize", updateArrows);

    return () => {
      carousel.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, [updateArrows]);

  // =====================================
  // CAROUSEL SCROLL
  // =====================================

  const scrollCarousel = (direction) => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    const card = carousel.querySelector(".product-card");

    const cardWidth =
      card?.getBoundingClientRect().width || 280;

    carousel.scrollBy({
      left: direction * (cardWidth + 16) * 2,
      behavior: "smooth",
    });
  };

  // =====================================
  // FAVORITE
  // =====================================

  const toggleFavorite = (event, id) => {
    event.stopPropagation();

    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  // =====================================
  // OPEN PRODUCT DETAILS
  // =====================================

  const openProduct = (product) => {
    if (dragged.current) {
      dragged.current = false;
      return;
    }

    if (typeof onProductClick === "function") {
      onProductClick(product);
    }
  };

  // =====================================
  // MOUSE DRAG
  // =====================================

  const handleMouseDown = (event) => {
    if (event.button !== 0) return;

    if (event.target.closest("button")) return;

    const carousel = carouselRef.current;

    if (!carousel) return;

    isDragging.current = true;
    dragged.current = false;

    startX.current = event.pageX;
    scrollStart.current = carousel.scrollLeft;
  };

  const handleMouseMove = (event) => {
    const carousel = carouselRef.current;

    if (!isDragging.current || !carousel) return;

    const distance = event.pageX - startX.current;

    if (Math.abs(distance) > 5) {
      dragged.current = true;
    }

    if (dragged.current) {
      event.preventDefault();

      carousel.scrollLeft = scrollStart.current - distance;
    }
  };

  const stopDragging = () => {
    isDragging.current = false;
  };

  // =====================================
  // KEYBOARD ACCESSIBILITY
  // =====================================

  const handleCardKeyDown = (event, product) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProduct(product);
    }
  };

  // =====================================
  // RENDER COLLECTION
  // =====================================

  return (
    <section
      className={`w-full bg-white py-10 sm:py-14 ${
        currentLang === "kh" ? "font-khmer" : ""
      }`}
    >
      {/* HEADER */}

      <div className="w-full px-4 sm:px-6 lg:px-10 mb-7">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold tracking-tight text-black">
            {t.title}
          </h2>

          <button
            type="button"
            onClick={() => scrollCarousel(1)}
            className="shrink-0 text-xs sm:text-sm font-semibold tracking-wider border-b border-black pb-1 hover:opacity-50 transition"
          >
            {t.seeMore}
          </button>
        </div>
      </div>

      {/* CAROUSEL */}

      <div className="relative w-full">

        {/* LEFT ARROW */}

        <button
          type="button"
          onClick={() => scrollCarousel(-1)}
          disabled={!canScrollLeft}
          aria-label={t.previous}
          className={`absolute left-3 top-[38%] -translate-y-1/2 z-20
            w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white shadow-lg
            items-center justify-center transition-all duration-300
            ${
              canScrollLeft
                ? "flex opacity-100 hover:bg-black hover:text-white"
                : "hidden"
            }`}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        {/* PRODUCT LIST */}

        <div
          ref={carouselRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory
            px-4 sm:px-6 lg:px-10 pb-3 cursor-grab select-none carousel-scroll"
        >
          {products.map((product) => {
            const firstImage = product.images?.[0];
            const secondImage = product.images?.[1] || firstImage;

            const productName =
              product.name?.[currentLang] ||
              product.name?.en ||
              "Product";

            const isFavorite = favorites.includes(product.id);

            return (
              <article
                key={product.id}
                role="button"
                tabIndex={0}
                aria-label={`${t.viewProduct}: ${productName}`}
                onClick={() => openProduct(product)}
                onKeyDown={(event) =>
                  handleCardKeyDown(event, product)
                }
                className="
                  product-card group/card flex-none
                  w-[calc((100vw-3rem)/2)]
                  sm:w-[42vw]
                  md:w-[30vw]
                  lg:w-[24vw]
                  xl:w-[280px]
                  snap-start cursor-pointer
                "
              >
                {/* IMAGE */}

                <div className="relative w-full aspect-[3/4] overflow-hidden bg-gray-100">

                  {/* DEFAULT IMAGE */}

                  <img
                    src={firstImage}
                    alt={productName}
                    draggable="false"
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover
                      transition-opacity duration-500 opacity-100
                      group-hover/card:opacity-0"
                  />

                  {/* HOVER IMAGE */}

                  <img
                    src={secondImage}
                    alt={`${productName} - second view`}
                    draggable="false"
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover
                      transition-opacity duration-500 opacity-0
                      group-hover/card:opacity-100"
                  />

                  {/* NEW BADGE */}

                  {product.isNew && (
                    <span className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10 bg-white px-2 sm:px-3 py-1 text-[9px] sm:text-xs font-medium text-black">
                      {t.new}
                    </span>
                  )}

                  {/* DISCOUNT BADGE */}

                  {product.discount && (
                    <span className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 z-10 bg-black text-white px-2 sm:px-3 py-1 text-[9px] sm:text-xs font-medium">
                      {product.discount}
                    </span>
                  )}

                  {/* FAVORITE */}

                  <button
                    type="button"
                    onClick={(event) =>
                      toggleFavorite(event, product.id)
                    }
                    onMouseDown={(event) =>
                      event.stopPropagation()
                    }
                    aria-label={
                      isFavorite
                        ? t.removeFavorite
                        : t.favorite
                    }
                    className="absolute top-2 right-2 sm:top-3 sm:right-3 z-10 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white flex items-center justify-center hover:scale-110 transition"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill={isFavorite ? "black" : "none"}
                      stroke="black"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                    </svg>
                  </button>
                </div>

                {/* PRODUCT INFORMATION */}

                <div className="pt-3">
                  <p className="text-[10px] sm:text-xs font-semibold tracking-wider text-black mb-1">
                    {product.brand}
                  </p>

                  <p className="text-xs sm:text-sm text-gray-700 leading-5 min-h-[40px]">
                    {productName}
                  </p>

                  {/* PRICE */}

                  <div className="flex items-center gap-2 mt-2 flex-wrap">
                    <span className="text-xs sm:text-sm font-semibold text-black">
                      ${Number(product.price || 0).toFixed(2)}
                    </span>

                    {product.originalPrice != null && (
                      <span className="text-[10px] sm:text-xs text-gray-400 line-through">
                        ${Number(product.originalPrice).toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* RIGHT ARROW */}

        <button
          type="button"
          onClick={() => scrollCarousel(1)}
          disabled={!canScrollRight}
          aria-label={t.next}
          className={`absolute right-3 top-[38%] -translate-y-1/2 z-20
            w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white shadow-lg
            items-center justify-center transition-all duration-300
            ${
              canScrollRight
                ? "flex opacity-100 hover:bg-black hover:text-white"
                : "hidden"
            }`}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>

      {/* HIDE SCROLLBAR */}

      <style>{`
        .carousel-scroll {
          scrollbar-width: none;
          -ms-overflow-style: none;
          -webkit-overflow-scrolling: touch;
        }

        .carousel-scroll::-webkit-scrollbar {
          display: none;
        }

        @media (max-width: 639px) {
          .carousel-scroll {
            scroll-padding-left: 16px;
          }
        }
      `}</style>
    </section>
  );
}

export default Collection2;

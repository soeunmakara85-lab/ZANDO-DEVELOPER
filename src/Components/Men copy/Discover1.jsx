
import React, {
  useRef,
  useState,
  useEffect,
} from "react";

import { useLanguage } from "./Navbar";

// =====================================
// PRODUCT DATA
// FROM Products.json
// =====================================

const products = [
  {
    id: 1,
    brand: "Common Issue",
    name: {
      en: "UNISEX LEMON GRAPHIC TEE",
      kh: "អាវយឺត UNISEX LEMON GRAPHIC",
      zh: "中性柠檬印花T恤",
    },
    price: 12.59,
    originalPrice: null,
    isNew: true,
    discount: null,
    images: [
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-11/10112611030/CMI1560003%20(5).png",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-11/10112611030/CMI1560003%20(7).png",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-11/10112611030/CMI1560003%20(3).png",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-11/10112611030/CMI1560003%20(2).png"
    ],
    colors: [
      {
        name: {
          en: "Orange",
          kh: "ពណ៌ទឹកក្រូច",
          zh: "白色",
        },
        image:
          "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-11/10112611030/CMI1560003%20(5).png",
      },
    ],
    sizes: ["M", "L"],
    category: {
      en: "T-Shirts",
      kh: "អាវយឺត",
      zh: "T恤",
    },
  },

  {
    id: 2,
    brand: "TEN11",
    name: {
      en: "UNISEX HEART RAGLAN TEE",
      kh: "អាវយឺត RAGLAN រាងបេះដូង សម្រាប់បុរស និងស្ត្រី",
      zh: "贴布拉链连帽卫衣",
    },
    price: 15.95,
    originalPrice: null,
    isNew: true,
    discount: null,
    images: [
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-11/10112611039/CMI1560004%20(6).png",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-11/10112611039/CMI1560004%20(4).png",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-11/10112611039/CMI1560004%20(5).png",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-11/10112611039/CMI1560004%20(8).png",
    ],
    colors: [
      {
        name: {
          en: "Olive Green",
          kh: "បៃតងអូលីវ",
          zh: "黑色",
        },
        image:
          "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-11/10112611039/CMI1560004%20(6).png",
      },
    ],
    sizes: ["M", "L", "XL"],
    category: {
      en: "Sweatshirts",
      kh: "អាវ Sweatshirt",
      zh: "卫衣",
    },
  },

  {
    id: 3,
    brand: "ZANDO",
    name: {
      en: "Long-Sleeve Button-Up Shirt",
      kh: "អាវដៃវែងមានប៊ូតុង",
      zh: "长袖纽扣衬衫",
    },
    price: 16.76,
    originalPrice: 20.95,
    isNew: false,
    discount: "-20%",
    images: [
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-11/12226083074/STU_1867.jpg",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-11/12226083074/STU_1875.jpg",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-11/12226083074/STU_1861.jpg",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-11/12226083074/STU_1864.jpg",
    ],
    colors: [
      {
        name: {
          en: "White",
          kh: "ស",
          zh: "白色",
        },
        image:
          "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-11/12226083074/STU_1867.jpg",
      },
    ],
    sizes: ["S", "M", "L", "XL"],
    category: {
      en: "Shirts",
      kh: "អាវ",
      zh: "衬衫",
    },
  },

  {
    id: 4,
    brand: "TEN11",
    name: {
      en: "Graphic Crewneck Sweatshirt",
      kh: "អាវ Sweatshirt មានរូបភាព",
      zh: "印花圆领卫衣",
    },
    price: 20.97,
    originalPrice: 29.95,
    isNew: false,
    discount: "-30%",
    images: [
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/2026-10/12226083077/STU_0847.jpg",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/2026-10/12226083077/STU_0859.jpg",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/2026-10/12226083077/STU_0840.jpg",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/2026-10/12226083077/STU_0841.jpg",
    ],
    colors: [
      {
        name: {
          en: "Black",
          kh: "ខ្មៅ",
          zh: "黑色",
        },
        image:
          "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/2026-10/12226083077/STU_0841.jpg",
      },
    ],
    sizes: ["M", "L", "XL"],
    category: {
      en: "Sweatshirts",
      kh: "អាវ Sweatshirt",
      zh: "卫衣",
    },
  },

  {
    id: 5,
    brand: "TEN11",
    name: {
      en: "Graphic Crewneck Sweatshirt",
      kh: "អាវ Sweatshirt មានរូបភាព",
      zh: "印花圆领卫衣",
    },
    price: 20.97,
    originalPrice: 29.95,
    isNew: false,
    discount: "-30%",
    images: [
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/2026-10/12226072986/STU_0809.jpg",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/2026-10/12226072986/STU_0793.jpg",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/2026-10/12226072986/STU_0814.jpg",
      "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/2026-10/12226072986/STU_0813.jpg",
    ],
    colors: [
      {
        name: {
          en: "Gray",
          kh: "ប្រផេះ",
          zh: "黑色",
        },
        image:
          "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/2026-10/12226072986/STU_0813.jpg",
      },
    ],
    sizes: ["M", "L", "XL"],
    category: {
      en: "Sweatshirts",
      kh: "អាវ Sweatshirt",
      zh: "卫衣",
    },
  },
];

// =====================================
// DISCOVER1 COMPONENT
// =====================================

function Discover1({ onProductClick }) {
  const { lang } = useLanguage();

  const carouselRef = useRef(null);

  const [canScrollLeft, setCanScrollLeft] =
    useState(false);

  const [canScrollRight, setCanScrollRight] =
    useState(true);

  // =====================================
  // TRANSLATIONS
  // =====================================

  const translations = {
    en: {
      title: "Discover This Season's Favorites",
      seeMore: "SEE MORE",
      newIn: "New In",
      previous: "Previous products",
      next: "Next products",
      wishlist: "Add to wishlist",
    },

    kh: {
      title: "ស្វែងរកម៉ូដពេញនិយមប្រចាំរដូវកាល",
      seeMore: "មើលបន្ថែម",
      newIn: "ថ្មីៗ",
      previous: "ផលិតផលមុន",
      next: "ផលិតផលបន្ទាប់",
      wishlist: "បន្ថែមទៅក្នុងបញ្ជីចំណូលចិត្ត",
    },

    zh: {
      title: "探索本季最受欢迎的时尚单品",
      seeMore: "查看更多",
      newIn: "新品",
      previous: "上一个商品",
      next: "下一个商品",
      wishlist: "添加到收藏夹",
    },
  };

  const currentLang = ["en", "kh", "zh"].includes(lang)
    ? lang
    : "en";

  const t = translations[currentLang];

  // =====================================
  // FEATURED IMAGE
  // =====================================

  const featuredImage =
    "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/New%20asset%20for%20updated%20size/W_Discover.jpg";

  // =====================================
  // OPEN PRODUCT DETAILS
  // =====================================

  const handleProductClick = (product) => {
    if (!product) return;

    onProductClick?.(product);
  };

  // =====================================
  // UPDATE CAROUSEL BUTTONS
  // =====================================

  const updateButtons = () => {
    const element = carouselRef.current;

    if (!element) return;

    const maxScroll =
      element.scrollWidth - element.clientWidth;

    setCanScrollLeft(element.scrollLeft > 5);

    setCanScrollRight(
      element.scrollLeft < maxScroll - 5
    );
  };

  // =====================================
  // CAROUSEL EVENT LISTENERS
  // =====================================

  useEffect(() => {
    const element = carouselRef.current;

    if (!element) return;

    updateButtons();

    element.addEventListener(
      "scroll",
      updateButtons
    );

    window.addEventListener(
      "resize",
      updateButtons
    );

    return () => {
      element.removeEventListener(
        "scroll",
        updateButtons
      );

      window.removeEventListener(
        "resize",
        updateButtons
      );
    };
  }, []);

  // =====================================
  // UPDATE AFTER PRODUCTS RENDER
  // =====================================

  useEffect(() => {
    updateButtons();
  }, []);

  // =====================================
  // CAROUSEL SCROLL
  // =====================================

  const scrollCarousel = (direction) => {
    const element = carouselRef.current;

    if (!element) return;

    const card = element.querySelector(
      ".discover-card"
    );

    const cardWidth = card?.offsetWidth || 200;

    const gap = 16;

    element.scrollBy({
      left: direction * (cardWidth + gap) * 2,
      behavior: "smooth",
    });
  };

  // =====================================
  // LOCALIZED PRODUCT NAME
  // =====================================

  const getProductName = (product) => {
    if (typeof product.name === "string") {
      return product.name;
    }

    return (
      product.name?.[currentLang] ||
      product.name?.en ||
      "Product"
    );
  };

  // =====================================
  // LOCALIZED COLOR NAME
  // =====================================

  const getColorName = (color) => {
    if (typeof color.name === "string") {
      return color.name;
    }

    return (
      color.name?.[currentLang] ||
      color.name?.en ||
      ""
    );
  };

  // =====================================
  // DISCOVER SECTION
  // =====================================

  return (
    <section
      className="
        w-full
        bg-white
        flex
        flex-col
        lg:flex-row
        h-auto
        lg:h-[600px]
        xl:h-[700px]
      "
    >
      {/* =====================================
          FEATURED IMAGE
      ===================================== */}

      <div
        className="
          w-full
          lg:w-[32%]
          xl:w-[28%]
          shrink-0
          h-[350px]
          sm:h-[450px]
          lg:h-full
          bg-gray-100
          overflow-hidden
        "
      >
        <img
          src={featuredImage}
          alt="Featured Look"
          className="
            w-full
            h-full
            object-cover
            object-top
            transition-transform
            duration-700
            hover:scale-105
          "
          loading="lazy"
        />
      </div>

      {/* =====================================
          PRODUCT SECTION
      ===================================== */}

      <div
        className="
          w-full
          lg:w-[68%]
          xl:w-[72%]
          flex
          flex-col
          p-5
          sm:p-6
          md:p-8
          lg:p-10
          xl:pl-12
          min-w-0
        "
      >
        {/* HEADER */}

        <div
          className="
            flex
            justify-between
            items-center
            mb-6
            gap-4
          "
        >
          <h2
            className="
              text-xl
              sm:text-2xl
              md:text-3xl
              lg:text-[34px]
              font-bold
              tracking-tight
              text-gray-900
            "
          >
            {t.title}
          </h2>

          <button
            type="button"
            className="
              bg-[#1a1a1a]
              text-white
              text-[11px]
              font-bold
              tracking-[0.1em]
              px-6
              py-3.5
              hover:bg-black
              transition-colors
              hidden
              sm:block
              shrink-0
            "
          >
            {t.seeMore}
          </button>
        </div>

        {/* =====================================
            CAROUSEL
        ===================================== */}

        <div className="relative flex-1 min-h-0">

          {/* PREVIOUS BUTTON */}

          <button
            type="button"
            onClick={() => scrollCarousel(-1)}
            disabled={!canScrollLeft}
            aria-label={t.previous}
            className="
              absolute
              left-0
              top-[38%]
              z-30
              -translate-x-1/2
              w-10
              h-10
              rounded-full
              bg-white
              shadow-lg
              border
              border-gray-100
              flex
              items-center
              justify-center
              hover:bg-black
              hover:text-white
              transition-all
              disabled:opacity-0
              disabled:pointer-events-none
            "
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
                strokeWidth="1.8"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* NEXT BUTTON */}

          <button
            type="button"
            onClick={() => scrollCarousel(1)}
            disabled={!canScrollRight}
            aria-label={t.next}
            className="
              absolute
              right-0
              top-[38%]
              z-30
              translate-x-1/2
              w-10
              h-10
              rounded-full
              bg-white
              shadow-lg
              border
              border-gray-100
              flex
              items-center
              justify-center
              hover:bg-black
              hover:text-white
              transition-all
              disabled:opacity-0
              disabled:pointer-events-none
            "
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
                strokeWidth="1.8"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          {/* =====================================
              PRODUCT CARDS
          ===================================== */}

          <div
            ref={carouselRef}
            className="
              flex
              gap-3
              md:gap-4
              overflow-x-auto
              overflow-y-hidden
              pb-4
              h-full
              snap-x
              snap-mandatory
              scrollbar-hide
              scroll-smooth
            "
          >
            {products.map((product) => {
              const productName =
                getProductName(product);

              const images = product.images || [];

              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() =>
                    handleProductClick(product)
                  }
                  aria-label={`View ${productName}`}
                  className="
                    discover-card
                    text-left
                    w-[calc((100%-12px)/2)]
                    sm:w-[calc((100%-32px)/3)]
                    lg:w-[calc((100%-48px)/4)]
                    shrink-0
                    snap-start
                    group
                    flex
                    flex-col
                    cursor-pointer
                  "
                >
                  {/* PRODUCT IMAGE */}

                  <div
                    className="
                      relative
                      w-full
                      aspect-[3/4]
                      bg-gray-50
                      mb-3
                      overflow-hidden
                    "
                  >
                    {images[0] && (
                      <img
                        src={images[0]}
                        alt={productName}
                        loading="lazy"
                        className="
                          absolute
                          inset-0
                          w-full
                          h-full
                          object-cover
                          opacity-100
                          scale-100
                          transition-all
                          duration-700
                          ease-in-out
                          group-hover:opacity-0
                          group-hover:scale-105
                        "
                      />
                    )}

                    {images[1] && (
                      <img
                        src={images[1]}
                        alt={`${productName} alternate view`}
                        loading="lazy"
                        className="
                          absolute
                          inset-0
                          w-full
                          h-full
                          object-cover
                          opacity-0
                          scale-105
                          transition-all
                          duration-700
                          ease-in-out
                          group-hover:opacity-100
                          group-hover:scale-100
                        "
                      />
                    )}

                    {/* NEW BADGE */}

                    {product.isNew && (
                      <div
                        className="
                          absolute
                          top-0
                          left-0
                          z-10
                          bg-[#1a1a1a]
                          text-white
                          text-[10px]
                          font-bold
                          px-2.5
                          py-1.5
                          flex
                          items-center
                          gap-1.5
                        "
                      >
                        <span className="text-yellow-400">
                          ☀️
                        </span>

                        {t.newIn}
                      </div>
                    )}

                    {/* DISCOUNT */}

                    {product.discount && (
                      <div
                        className="
                          absolute
                          bottom-0
                          left-0
                          z-10
                          bg-[#e31837]
                          text-white
                          text-[11px]
                          font-bold
                          px-2
                          py-1
                        "
                      >
                        {product.discount}
                      </div>
                    )}
                  </div>

                  {/* PRODUCT INFO */}

                  <div className="flex flex-col flex-1 pr-2">

                    <span className="text-[13px] font-medium text-gray-900">
                      {product.brand}
                    </span>

                    <span className="text-[13px] text-gray-800 line-clamp-1 mt-0.5">
                      {productName}
                    </span>

                    {/* PRICE */}

                    <div
                      className="
                        flex
                        items-center
                        gap-1.5
                        mt-1.5
                        flex-wrap
                      "
                    >
                      <span
                        className={`text-[13px] font-bold ${
                          product.discount
                            ? "text-[#e31837]"
                            : "text-black"
                        }`}
                      >
                        $
                        {Number(
                          product.price || 0
                        ).toFixed(2)}
                      </span>

                      {product.originalPrice != null && (
                        <span className="text-[11px] text-gray-400 line-through">
                          $
                          {Number(
                            product.originalPrice
                          ).toFixed(2)}
                        </span>
                      )}
                    </div>

                    {/* COLORS */}

                    {product.colors?.length > 0 && (
                      <div className="flex gap-1.5 mt-3">
                        {product.colors.map(
                          (color, index) => {
                            const colorName =
                              getColorName(color);

                            return (
                              <div
                                key={index}
                                title={colorName}
                                className="
                                  w-3
                                  h-3
                                  border
                                  border-gray-300
                                  rounded-full
                                "
                                style={{
                                  backgroundColor:
                                    color.name?.en?.toLowerCase?.() ||
                                    colorName.toLowerCase(),
                                }}
                              />
                            );
                          }
                        )}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* MOBILE SEE MORE */}

        <div className="mt-6 flex justify-center sm:hidden">
          <button
            type="button"
            className="
              bg-[#1a1a1a]
              text-white
              text-xs
              font-bold
              tracking-widest
              px-8
              py-3
              hover:bg-black
              transition-colors
              w-full
            "
          >
            {t.seeMore}
          </button>
        </div>
      </div>
    </section>
  );
}

export default Discover1;

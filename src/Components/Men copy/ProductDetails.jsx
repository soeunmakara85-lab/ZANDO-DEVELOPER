
import React, { useState, useEffect } from "react";
import { useLanguage } from "./Navbar";

function ProductDetails({ product, onBack, onAddToCart }) {
  const { lang } = useLanguage();

  const currentLang = ["en", "kh", "zh"].includes(lang) ? lang : "en";

  const images = product?.images || [];
  const colors = product?.colors || [];
  const sizes = product?.sizes || [];

  const [mainImage, setMainImage] = useState(images[0] || "");
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(0);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [message, setMessage] = useState("");
  const [imageKey, setImageKey] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  // =====================================
  // TRANSLATIONS
  // =====================================

  const translations = {
    en: {
      home: "Home",
      men: "MEN",
      clothing: "Clothing",
      newIn: "New In",
      colorsAvailable: "Colors available",
      sizeGuideText: "Find the size that fits your measurements",
      sizeGuide: "Open size guide",
      selectSize: "Please select one size",
      addToBag: "ADD TO BAG",
      added: "Added to bag successfully!",
      chooseSize: "Please select a size first.",
      close: "Close",
      size: "Size",
      chest: "Chest",
      length: "Length",
      shoulder: "Shoulder",
      wishlist: "Add to wishlist",
      removeWishlist: "Remove from wishlist",
      back: "Go back",
      measurements: "Measurements have not been provided for this product.",
      previous: "Previous image",
      next: "Next image",
    },

    kh: {
      home: "ទំព័រដើម",
      men: "បុរស",
      clothing: "សម្លៀកបំពាក់",
      newIn: "ថ្មីៗ",
      colorsAvailable: "ពណ៌ដែលមាន",
      sizeGuideText: "ស្វែងរកទំហំដែលសមនឹងអ្នក",
      sizeGuide: "មើលតារាងទំហំ",
      selectSize: "សូមជ្រើសរើសទំហំ",
      addToBag: "បន្ថែមទៅកាបូប",
      added: "បានបន្ថែមទៅកាបូបដោយជោគជ័យ!",
      chooseSize: "សូមជ្រើសរើសទំហំជាមុនសិន។",
      close: "បិទ",
      size: "ទំហំ",
      chest: "ទ្រូង",
      length: "ប្រវែង",
      shoulder: "ស្មា",
      wishlist: "បន្ថែមទៅក្នុងបញ្ជីចំណូលចិត្ត",
      removeWishlist: "ដកចេញពីបញ្ជីចំណូលចិត្ត",
      back: "ត្រឡប់ក្រោយ",
      measurements: "មិនទាន់មានទិន្នន័យរង្វាស់សម្រាប់ផលិតផលនេះទេ។",
      previous: "រូបភាពមុន",
      next: "រូបភាពបន្ទាប់",
    },

    zh: {
      home: "首页",
      men: "男装",
      clothing: "服装",
      newIn: "新品",
      colorsAvailable: "可选颜色",
      sizeGuideText: "找到适合您的尺码",
      sizeGuide: "查看尺码指南",
      selectSize: "请选择尺码",
      addToBag: "加入购物袋",
      added: "已成功加入购物袋！",
      chooseSize: "请先选择尺码。",
      close: "关闭",
      size: "尺码",
      chest: "胸围",
      length: "衣长",
      shoulder: "肩宽",
      wishlist: "添加到收藏夹",
      removeWishlist: "从收藏夹移除",
      back: "返回",
      measurements: "暂未提供此商品的尺寸数据。",
      previous: "上一张图片",
      next: "下一张图片",
    },
  };

  const t = translations[currentLang];

  // =====================================
  // LOCALIZED DATA
  // =====================================

  const getLocalized = (value, fallback = "") => {
    if (typeof value === "string") return value;

    return value?.[currentLang] || value?.en || fallback;
  };

  const productName = getLocalized(product?.name, "Product");
  const category = getLocalized(product?.category, "Clothing");

  // =====================================
  // RESET WHEN PRODUCT CHANGES
  // =====================================

  useEffect(() => {
    setMainImage(product?.images?.[0] || "");
    setSelectedSize(null);
    setSelectedColor(0);
    setMessage("");
    setShowSizeGuide(false);
    setIsFavorite(false);
    setImageKey((prev) => prev + 1);
  }, [product]);

  // =====================================
  // SELECT IMAGE
  // =====================================

  const selectImage = (image) => {
    if (!image) return;

    setMainImage(image);
    setImageKey((prev) => prev + 1);
  };

  // =====================================
  // CHANGE MAIN IMAGE
  // =====================================

  const changeImage = (direction) => {
    if (images.length <= 1) return;

    const currentIndex = images.indexOf(mainImage);
    const safeIndex = currentIndex < 0 ? 0 : currentIndex;

    const nextIndex =
      (safeIndex + direction + images.length) % images.length;

    selectImage(images[nextIndex]);
  };

  // =====================================
  // SELECT COLOR
  // =====================================

  const handleColorChange = (color, index) => {
    setSelectedColor(index);

    if (color?.image) {
      selectImage(color.image);
    }
  };

  // =====================================
  // FAVORITE
  // =====================================

  const handleFavorite = () => {
    setIsFavorite((previous) => !previous);
  };

  // =====================================
  // ADD TO BAG
  // =====================================

  const handleAddToBag = () => {
    if (!selectedSize) {
      setMessage(t.chooseSize);
      return;
    }

    if (typeof onAddToCart !== "function") {
      console.error(
        "onAddToCart is missing. Please connect ProductDetails to App.jsx."
      );
      return;
    }

    const selectedColorData = colors[selectedColor] || null;

    onAddToCart({
      product,
      size: selectedSize,
      color: selectedColorData,
      colorIndex: selectedColor,
    });

    setMessage(t.added);
  };

  // =====================================
  // CHECK PRODUCT
  // =====================================

  if (!product) return null;

  // =====================================
  // PRODUCT DETAILS UI
  // =====================================

  return (
    <section
      className={`product-details-page w-full bg-white mt-[80px] pt-4 md:pt-6 pb-10 px-4 md:px-8 lg:px-12 ${
        currentLang === "kh" ? "font-khmer" : ""
      }`}
    >
      {/* BACK BUTTON */}

      <div className="max-w-[1400px] mx-auto mt-5 sm:mt-[30px] mb-6 back-button-animation">
        <button
          type="button"
          onClick={onBack}
          aria-label={t.back}
          className="group w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center bg-white hover:bg-black hover:text-white hover:border-black transition-all duration-300"
        >
          <svg
            className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
        </button>
      </div>

      <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-8 lg:gap-10">

        {/* =====================================
            LEFT: IMAGE GALLERY
        ===================================== */}

        <div className="gallery-animation w-full lg:w-[60%] min-w-0 flex flex-col sm:flex-row gap-3 md:gap-4">

          {/* THUMBNAILS */}

          <div className="order-2 sm:order-1 w-full sm:w-[80px] md:w-[100px] shrink-0 flex sm:flex-col gap-2 overflow-x-auto sm:overflow-y-auto sm:overflow-x-hidden hide-scrollbar">
            {images.map((img, index) => (
              <button
                key={`${product.id}-${index}`}
                type="button"
                onClick={() => selectImage(img)}
                aria-label={`View product image ${index + 1}`}
                aria-pressed={mainImage === img}
                className={`w-[65px] sm:w-full shrink-0 aspect-[3/4] border-2 overflow-hidden transition-all duration-300 ${
                  mainImage === img
                    ? "border-black"
                    : "border-transparent hover:border-gray-300"
                }`}
              >
                <img
                  src={img}
                  alt={`${productName} view ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
              </button>
            ))}
          </div>

          {/* MAIN IMAGE */}

          <div className="order-1 sm:order-2 flex-1 min-w-0 relative bg-gray-100 overflow-hidden aspect-[3/4] sm:aspect-auto sm:h-[500px] md:h-[600px] lg:h-[650px]">
            {mainImage && (
              <img
                key={imageKey}
                src={mainImage}
                alt={productName}
                className="product-main-image w-full h-full object-cover object-center"
              />
            )}

            {/* NEW BADGE */}

            {product.isNew && (
              <div className="absolute top-3 left-3 bg-[#1a1a1a] text-white text-[10px] sm:text-[11px] font-bold px-3 py-1.5">
                ☀️ {t.newIn}
              </div>
            )}

            {/* IMAGE NAVIGATION */}

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => changeImage(-1)}
                  aria-label={t.previous}
                  className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-9 h-9 md:w-10 md:h-10 bg-black/90 text-white flex items-center justify-center hover:bg-gray-700 transition-all duration-300 hover:scale-110"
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
                  type="button"
                  onClick={() => changeImage(1)}
                  aria-label={t.next}
                  className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-9 h-9 md:w-10 md:h-10 bg-black/90 text-white flex items-center justify-center hover:bg-gray-700 transition-all duration-300 hover:scale-110"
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
              </>
            )}
          </div>
        </div>

        {/* =====================================
            RIGHT: PRODUCT INFORMATION
        ===================================== */}

        <div className="information-animation w-full lg:w-[40%] min-w-0 flex flex-col pt-2">

          {/* BREADCRUMBS */}

          <div className="flex items-center flex-wrap gap-2 text-[11px] sm:text-[13px] text-gray-500 mb-5 sm:mb-6">
            <button
              type="button"
              onClick={onBack}
              className="hover:text-black transition-colors"
            >
              {t.home}
            </button>

            <span>&gt;</span>
            <span>{t.men}</span>
            <span>&gt;</span>
            <span>{t.clothing}</span>
            <span>&gt;</span>
            <span>{category}</span>
            <span>&gt;</span>
            <span className="text-black">{productName}</span>
          </div>

          {/* NEW BADGE */}

          {product.isNew && (
            <div className="mb-4">
              <span className="inline-flex items-center gap-1.5 bg-[#1a1a1a] text-white text-[11px] font-bold px-3 py-1.5 rounded-full">
                <span className="text-yellow-400">☀️</span>
                {t.newIn}
              </span>
            </div>
          )}

          {/* BRAND & NAME */}

          <h1 className="text-sm font-normal text-gray-800 mb-1">
            {product.brand}
          </h1>

          <h2 className="text-[21px] sm:text-[22px] md:text-[26px] font-medium text-black mb-3 leading-snug">
            {productName}
          </h2>

          {/* PRICE */}

          <div className="flex items-center gap-3 mb-7 sm:mb-8 flex-wrap">
            <p
              className={`text-xl font-bold ${
                product.discount ? "text-[#e31837]" : "text-black"
              }`}
            >
              ${Number(product.price || 0).toFixed(2)}
            </p>

            {product.originalPrice != null && (
              <span className="text-sm text-gray-400 line-through">
                ${Number(product.originalPrice).toFixed(2)}
              </span>
            )}

            {product.discount && (
              <span className="text-sm font-bold text-[#e31837]">
                {product.discount}
              </span>
            )}
          </div>

          {/* COLOR SELECTION */}

          {colors.length > 0 && (
            <div className="mb-7 sm:mb-8">
              <p className="text-[13px] font-medium text-gray-800 mb-3">
                {colors.length} {t.colorsAvailable}
              </p>

              <div className="flex gap-3 flex-wrap">
                {colors.map((color, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => handleColorChange(color, index)}
                    aria-label={getLocalized(color.name, "Color")}
                    aria-pressed={selectedColor === index}
                    className="flex flex-col items-center gap-2 group"
                  >
                    <div
                      className={`w-[72px] h-[88px] sm:w-20 sm:h-24 border-2 p-1 bg-white overflow-hidden transition-all duration-300 ${
                        selectedColor === index
                          ? "border-black"
                          : "border-gray-200 group-hover:border-gray-400"
                      }`}
                    >
                      {color.image && (
                        <img
                          src={color.image}
                          alt={getLocalized(color.name, "Color")}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                    </div>

                    <span className="text-xs text-black font-medium">
                      {getLocalized(color.name, "Color")}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* SIZE GUIDE */}

          <div className="w-full bg-[#f7f7f7] flex items-center justify-between gap-3 p-3 sm:p-4 mb-6">
            <span className="text-[12px] sm:text-[13px] text-gray-800">
              {t.sizeGuideText}
            </span>

            <button
              type="button"
              onClick={() => setShowSizeGuide(true)}
              className="text-[12px] sm:text-[13px] text-black underline font-medium hover:text-gray-600 shrink-0"
            >
              {t.sizeGuide}
            </button>
          </div>

          {/* SIZE SELECTION */}

          <div className="mb-7 sm:mb-8">
            <p className="text-[15px] font-medium text-black mb-3">
              {t.selectSize}
            </p>

            <div className="flex gap-2 flex-wrap">
              {sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => {
                    setSelectedSize(size);
                    setMessage("");
                  }}
                  aria-pressed={selectedSize === size}
                  className={`w-14 h-10 flex items-center justify-center text-sm font-medium border transition-all duration-300 ${
                    selectedSize === size
                      ? "border-black bg-black text-white"
                      : "border-gray-300 bg-white text-gray-800 hover:border-black"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* MESSAGE */}

          {message && (
            <p
              role="status"
              aria-live="polite"
              className={`text-sm mb-4 animate-message ${
                message === t.added
                  ? "text-green-700"
                  : "text-red-600"
              }`}
            >
              {message}
            </p>
          )}

          {/* ADD TO BAG & WISHLIST */}

          <div className="flex gap-2 mt-auto pb-4">
            <button
              type="button"
              onClick={handleAddToBag}
              className="flex-1 min-w-0 h-12 bg-black text-white text-xs sm:text-sm font-bold tracking-wide hover:bg-gray-800 transition-all duration-300"
            >
              {t.addToBag}
            </button>

            <button
              type="button"
              onClick={handleFavorite}
              aria-label={isFavorite ? t.removeWishlist : t.wishlist}
              aria-pressed={isFavorite}
              className="w-12 h-12 shrink-0 border border-gray-300 flex items-center justify-center hover:border-black transition-colors bg-white"
            >
              <svg
                className={`w-6 h-6 transition-colors ${
                  isFavorite ? "text-red-600" : "text-gray-700"
                }`}
                fill={isFavorite ? "currentColor" : "none"}
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* =====================================
          SIZE GUIDE MODAL
      ===================================== */}

      {showSizeGuide && (
        <div
          className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-3 sm:p-4 modal-animation"
          onClick={() => setShowSizeGuide(false)}
        >
          <div
            className="bg-white w-full max-w-lg p-4 sm:p-6 max-h-[90vh] overflow-y-auto"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg sm:text-xl font-bold">
                {t.sizeGuide}
              </h3>

              <button
                type="button"
                onClick={() => setShowSizeGuide(false)}
                className="text-2xl leading-none"
                aria-label={t.close}
              >
                ×
              </button>
            </div>

            <p className="text-sm text-gray-500 mb-4">
              {t.sizeGuideText}
            </p>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[380px] text-sm text-center border-collapse">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="p-3">{t.size}</th>
                    <th className="p-3">{t.chest}</th>
                    <th className="p-3">{t.length}</th>
                    <th className="p-3">{t.shoulder}</th>
                  </tr>
                </thead>

                <tbody>
                  {sizes.map((size) => (
                    <tr key={size} className="border-b">
                      <td className="p-3 font-medium">{size}</td>
                      <td className="p-3">—</td>
                      <td className="p-3">—</td>
                      <td className="p-3">—</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-gray-400 mt-4">
              {t.measurements}
            </p>

            <button
              type="button"
              onClick={() => setShowSizeGuide(false)}
              className="w-full mt-6 bg-black text-white py-3 text-sm font-bold hover:bg-gray-800 transition-colors"
            >
              {t.close}
            </button>
          </div>
        </div>
      )}

      {/* =====================================
          ORIGINAL ANIMATIONS
      ===================================== */}

      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }

        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        .product-details-page {
          animation: productPageEnter 0.65s ease-out both;
        }

        .back-button-animation {
          animation: backButtonEnter 0.5s ease-out both;
        }

        .gallery-animation {
          animation: galleryEnter 0.75s ease-out both;
        }

        .information-animation {
          animation: informationEnter 0.8s ease-out both;
        }

        .product-main-image {
          animation: imageEnter 0.45s ease both;
        }

        .modal-animation {
          animation: modalFade 0.25s ease-out both;
        }

        .animate-message {
          animation: messageEnter 0.25s ease-out both;
        }

        @keyframes productPageEnter {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes backButtonEnter {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes galleryEnter {
          from {
            opacity: 0;
            transform: translateX(-22px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes informationEnter {
          from {
            opacity: 0;
            transform: translateX(22px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes imageEnter {
          from {
            opacity: 0.55;
            transform: scale(1.025);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes modalFade {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes messageEnter {
          from {
            opacity: 0;
            transform: translateY(5px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .product-details-page,
          .back-button-animation,
          .gallery-animation,
          .information-animation,
          .product-main-image,
          .modal-animation,
          .animate-message {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}

export default ProductDetails;

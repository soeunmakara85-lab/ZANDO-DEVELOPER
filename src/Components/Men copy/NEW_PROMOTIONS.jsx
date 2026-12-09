import React from "react";
import { useLanguage } from "./Navbar";

function NEW_PROMOTIONS() {
  const { lang } = useLanguage();

  // Translations
  const translations = {
    en: {
      title: "NEW PROMOTIONS",
      imageAlt: "iPhone Duo Promotion with ABA KHQR",
    },
    kh: {
      title: "ប្រូម៉ូសិនថ្មីៗ",
      imageAlt: "ប្រូម៉ូសិន iPhone Duo ជាមួយ ABA KHQR",
    },
    zh: {
      title: "最新促销活动",
      imageAlt: "iPhone Duo 与 ABA KHQR 促销活动",
    },
  };

  const currentLang = translations[lang] || translations.en;

  const promotionImage =
    "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Sale/Big%20Sale/2026/ABA/1Duo%20Giveaway_CollectioBanner_ZANDO%20(2160x534)%20(2).jpg";

  return (
    <section className="w-full bg-white flex flex-col">
      {/* TITLE SECTION */}
      <div
        className="
          w-full
          max-w-[1400px]
          mx-auto
          px-4
          sm:px-6
          md:px-8

          pt-8
          sm:pt-10
          md:pt-10

          pb-4

          mt-0
        "
      >
        <h2
          className="
            block
            w-full

            text-xl
            sm:text-2xl
            md:text-3xl

            font-black
            uppercase
            tracking-tight
            text-gray-900

            leading-normal
            break-words
          "
        >
          {currentLang.title}
        </h2>
      </div>

      {/* PROMOTION IMAGE */}
      <div className="w-full">
        <img
          src={promotionImage}
          alt={currentLang.imageAlt}
          loading="lazy"
          draggable="false"
          className="
            block
            w-full
            h-auto
            object-contain
            object-center
          "
        />
      </div>
    </section>
  );
}

export default NEW_PROMOTIONS;

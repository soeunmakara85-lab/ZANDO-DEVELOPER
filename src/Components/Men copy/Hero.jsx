import React from "react";
import { useLanguage } from "./Navbar";

function Hero() {
  const { lang } = useLanguage();

  const backgroundImage =
    "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Hero%20Banner%20-%20New%20Arrivals/Oct/New_Arrival_ZANDO(1920%20X%20550)(MEN).jpg";

  const shopNowLink = "/products";

  const heroText = {
    kh: {
      button: "ទិញឥឡូវនេះ",
      title: "ទំនិញថ្មីៗ",
    },
    en: {
      button: "SHOP NOW",
      title: "NEW ARRIVALS",
    },
    zh: {
      button: "立即购买",
      title: "新品上市",
    },
  };

  const currentText = heroText[lang] || heroText.en;

  return (
    <section className="w-full bg-white mt-20 sm:mt-24 md:mt-28">
      {/* HERO BANNER */}
      <div className="relative w-full overflow-hidden">
        {/* ORIGINAL IMAGE */}
        <img
          src={backgroundImage}
          alt={currentText.title}
          className="
            block
            w-full
            h-auto
            min-h-[190px]
            sm:min-h-0
            object-cover
            object-center
            mt-[10px]
          "
        />

        {/* SHOP NOW BUTTON */}
        <div
          className="
            absolute
            inset-0
            flex
            items-end
            justify-center
            pb-3
            sm:pb-5
            md:pb-[5%]
          "
        >
          <a
            href={shopNowLink}
            className="
              inline-flex
              items-center
              justify-center
              px-4
              py-2
              sm:px-6
              sm:py-2.5
              md:px-8
              md:py-3
              bg-white
              text-black
              border
              border-black
              rounded-sm
              text-[11px]
              sm:text-sm
              md:text-base
              font-semibold
              uppercase
              tracking-wide
              whitespace-nowrap
              transition-all
              duration-300
              hover:bg-black
              hover:text-white
              active:scale-95
            "
          >
            {currentText.button}
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;

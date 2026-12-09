
import React from "react";

function Banner() {
  const brands = [
    {
      name: "ZANDO",
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/New%20asset%20for%20updated%20size/brand%20icons'/newZando_Web%20(32).png",
    },
    {
      name: "TEN11",
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/New%20asset%20for%20updated%20size/brand%20icons'/newTen11_Web%20(31).png",
    },
    {
      name: "GATONI",
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/New%20asset%20for%20updated%20size/brand%20icons'/new%20Gatoni_Web%20(29).png",
    },
    {
      name: "TAG SPACE",
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/New%20asset%20for%20updated%20size/brand%20icons'/newTagSpace_Web%20(27).png",
    },
    {
      name: "361",
      image:
        "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/New%20asset%20for%20updated%20size/brand%20icons'/new361_Web%20(29).png",
    },
  ];

  return (
    <section className="w-full bg-white border-y border-gray-100 overflow-hidden">

      {/* AUTO SCROLL ANIMATION */}
      <style>
        {`
          @keyframes brandScroll {
            from {
              transform: translateX(0);
            }
            to {
              transform: translateX(-50%);
            }
          }

          .brand-scroll-track {
            display: flex;
            width: 100%;
            animation: brandScroll 25s linear infinite;
            will-change: transform;
          }

          .brand-scroll-track:hover {
            animation-play-state: paused;
          }

          @media (max-width: 640px) {
            .brand-scroll-track {
              animation-duration: 20s;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .brand-scroll-track {
              animation: none;
            }
          }
        `}
      </style>

      <div className="w-full max-w-[1600px] mx-auto px-2 sm:px-6 lg:px-12">

        {/* BRAND LOGOS */}
        <div className="w-full overflow-hidden py-7 sm:py-10 md:py-12">

          <div className="brand-scroll-track">

            {/* FIRST LOGO GROUP */}
            {brands.map((brand) => (
              <div
                key={brand.name}
                className="
                  flex
                  flex-shrink-0
                  basis-1/3
                  lg:basis-1/5
                  h-[95px]
                  sm:h-[110px]
                  md:h-[125px]
                  items-center
                  justify-center
                  px-2
                  sm:px-4
                  group
                "
              >
                <img
                  src={brand.image}
                  alt={`${brand.name} logo`}
                  loading="lazy"
                  draggable="false"
                  className="
                    block
                    w-full
                    max-w-[180px]
                    sm:max-w-[210px]
                    md:max-w-[240px]
                    h-full
                    max-h-[85px]
                    sm:max-h-[100px]
                    md:max-h-[115px]
                    object-contain
                    transition-transform
                    duration-300
            
                  "
                />
              </div>
            ))}

            {/* DUPLICATE GROUP FOR INFINITE SCROLL */}
            {brands.map((brand) => (
              <div
                key={`duplicate-${brand.name}`}
                aria-hidden="true"
                className="
                  flex
                  flex-shrink-0
                  basis-1/3
                  lg:basis-1/5
                  h-[95px]
                  sm:h-[110px]
                  md:h-[125px]
                  items-center
                  justify-center
                  px-2
                  sm:px-4
                  group
                "
              >
                <img
                  src={brand.image}
                  alt=""
                  loading="lazy"
                  draggable="false"
                  className="
                    block
                    w-full
                    max-w-[180px]
                    sm:max-w-[210px]
                    md:max-w-[240px]
                    h-full
                    max-h-[85px]
                    sm:max-h-[100px]
                    md:max-h-[115px]
                    object-contain
                    transition-transform
                    duration-300
                    group-hover:scale-105
                  "
                />
              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}

export default Banner;

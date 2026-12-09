
import React from "react";
import Recommended from "./RECOMMENDED";

const Recommended2= () => {
  const images = [
    "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Life%20Style/home.png",
    "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Life%20Style/joli.png",
    "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/banner/2026/ZANDO%20New%20Version/Life%20Style/travel.png",
  ];

  return (
    <section className="w-full bg-white px-4 py-8">
      <div className="flex flex-wrap items-center justify-center gap-5">
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Banner ${index + 1}`}
            className="
              w-full
              max-w-[373px]
              h-[158px]
              object-contain
              shrink-0
            "
          />
        ))}
      </div>
    </section>
  );
};

export default Recommended2;

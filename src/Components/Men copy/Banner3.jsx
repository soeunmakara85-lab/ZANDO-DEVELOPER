
import React from "react";

const Banner3 = () => {
  const images = [
    "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-07/Home%20page/KID'S/Logo/ZandoKids_Icon.png",
    "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-07/Home%20page/KID'S/Logo/ZandoKids_Icon%20copy.png",
    "https://zand.sgp1.cdn.digitaloceanspaces.com/catalog/products/2026-07/Home%20page/KID'S/Logo/BooBoo_Icon.png",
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

export default Banner3;

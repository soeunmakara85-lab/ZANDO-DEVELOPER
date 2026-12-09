
import React, {
  useState,
  useRef,
  useLayoutEffect,
} from "react";

// =====================================
// IMPORT COMPONENTS
// =====================================

import Navbar, {
  LanguageProvider,
} from "./Components/Men copy/Navbar";

import Hero from "./Components/Men copy/Hero";
import Footer from "./Components/Men copy/Footer";
import Banner from "./Components/Men copy/banner";
import NEW_PROMOTIONS from "./Components/Men copy/NEW_PROMOTIONS";
import CATEGORY from "./Components/Men copy/CATEGORY";
import CATEGORY3 from "./Components/Men copy/CATEGORY3";
import Discover from "./Components/Men copy/Discover";
import ProductDetails from "./Components/Men copy/ProductDetails";
import Collection from "./Components/Men copy/Collection";
import Collection1 from "./Components/Men copy/Collection1";
import EverydayUse from "./Components/Men copy/EverydayUse";
import EverydayUse1 from "./Components/Men copy/EverydayUse1";
import FootWear from "./Components/Men copy/FootWear";
import MORE_TO_DISCOVER from "./Components/Men copy/MORE_TO_DISCOVER";
import MORE_TO_DISCOVER1 from "./Components/Men copy/MORE_TO_DISCOVER1";
import RECOMMENDED from "./Components/Men copy/RECOMMENDED";
import RECOMMENDED1 from "./Components/Men copy/RECOMMENDED1";
import Hero1 from "./Components/Men copy/Hero1";
import CATEGORY1 from "./Components/Men copy/CATEGORY1";
import CATEGORY2 from "./Components/Men copy/CATEGORY2";
import Discover1 from "./Components/Men copy/Discover1";
import Discover2 from "./Components/Men copy/Discover2";
import Discover3 from "./Components/Men copy/Discover3";
import FootWear1 from "./Components/Men copy/FootWear1";
import Slishow2 from "./Components/Men copy/Slishow2";
import Slishow3 from "./Components/Men copy/Slishow3";
import Sale2 from "./Components/Men copy/Sale2";
import Banner2 from "./Components/Men copy/Banner2";
import Collection2 from "./Components/Men copy/Collections2";
import MORE_TO_DISCOVER2 from "./Components/Men copy/MORE_TO_DISCOVER2";
import Banner3 from "./Components/Men copy/Banner3";
import Collection3 from "./Components/Men copy/Collection3";
import Discover4 from "./Components/Men copy/Discover4";
import FootWear3 from "./Components/Men copy/FootWear3";
import Slishow4 from "./Components/Men copy/Slishow4";
import Banner4 from "./Components/Men copy/Banner4";
import Banner5 from "./Components/Men copy/Banner5";
import Recommended2 from "./Components/Men copy/RECOMMENDED2";

// =====================================
// HOME PAGE
// =====================================

function HomePage() {
  return (
    <main className="min-h-screen">
      <section className="min-h-[650px] flex items-center justify-center bg-gray-100 text-center px-5">
        <div>
          <p className="text-xs tracking-[5px] mb-5">
            NEW COLLECTION
          </p>

          <h1 className="text-6xl md:text-9xl font-black">
            NEW
            <br />
            SEASON
          </h1>

          <p className="mt-6 text-gray-500">
            Discover the latest fashion collection.
          </p>
        </div>
      </section>
    </main>
  );
}

// =====================================
// WOMEN PAGE
// =====================================

function WomenPage({ onProductClick }) {
  return (
    <main className="min-h-screen">
      <Hero1 />
      <Banner />
      <NEW_PROMOTIONS />
      <CATEGORY1 />

      <Discover1 onProductClick={onProductClick} />
      <Collection1 onProductClick={onProductClick} />
      <EverydayUse1 onProductClick={onProductClick} />
      <FootWear1 onProductClick={onProductClick} />
      <MORE_TO_DISCOVER1 onProductClick={onProductClick} />
      <RECOMMENDED1 />
    </main>
  );
}

// =====================================
// MEN PAGE
// =====================================

function MenPage({ onProductClick }) {
  return (
    <main className="min-h-screen">
      <Hero />
      <Banner />
      <NEW_PROMOTIONS />
      <CATEGORY />

      <Discover onProductClick={onProductClick} />
      <Collection onProductClick={onProductClick} />
      <EverydayUse onProductClick={onProductClick} />
      <FootWear onProductClick={onProductClick} />
      <MORE_TO_DISCOVER />
      <RECOMMENDED />
    </main>
  );
}

// =====================================
// BEAUTY PAGE
// =====================================

function BeautyPage({ onProductClick }) {
  return (
    <main className="min-h-screen mt-[130px]">
      <Slishow2 />
      <CATEGORY2 />
      <Sale2 />
      <Banner2 />
      <NEW_PROMOTIONS />

      <Collection2 onProductClick={onProductClick} />

      <MORE_TO_DISCOVER2 />
      <Discover2 onProductClick={onProductClick} />
      <Discover3
        onProductClick={onProductClick}
        className="mt-[20px]"
      />
    </main>
  );
}

// =====================================
// KIDS PAGE
// =====================================

function KidsPage({ onProductClick }) {
  return (
    <main className="min-h-screen mt-[90px]">
      <Slishow3 />
      <Banner3 />
      <NEW_PROMOTIONS />
      <CATEGORY3 />

      {/* COLLECTION 3 - PRODUCT DETAILS CONNECTION */}

      <Collection3
        onProductClick={onProductClick}
      />
      <Discover4
        onProductClick={onProductClick}
      />
      <FootWear3
        onProductClick={onProductClick}
      />
    </main>
  );
}

// =====================================
// LIFESTYLE PAGE
// =====================================

function LifestylePage() {
  return (
    <main className="min-h-screen mt-[120px] ">
      <h1 className="text-5xl font-black">
       <Slishow4></Slishow4>
       <Banner4></Banner4>
       <NEW_PROMOTIONS></NEW_PROMOTIONS>
       <Banner5></Banner5>
       
      </h1>
    </main>
  );
}

// =====================================
// ABOUT PAGE
// =====================================

function AboutPage() {
  return (
    <main className="min-h-screen px-5 py-12 md:px-12">
      <h1 className="text-5xl font-black">
        ABOUT US
      </h1>
    </main>
  );
}

// =====================================
// CONTACT PAGE
// =====================================

function ContactPage() {
  return (
    <main className="min-h-screen px-5 py-12 md:px-12">
      <h1 className="text-5xl font-black">
        CONTACT US
      </h1>
    </main>
  );
}

// =====================================
// MEN SUB-COMPONENTS
// =====================================

function MenTshirts() {
  return (
    <main className="min-h-screen p-10">
      <h1 className="text-5xl font-black">
        MEN T-SHIRTS
      </h1>
    </main>
  );
}

function MenShoes() {
  return (
    <main className="min-h-screen p-10">
      <h1 className="text-5xl font-black">
        MEN SHOES
      </h1>
    </main>
  );
}

// =====================================
// HELPER: GET PRODUCT ID
// =====================================

function getProductId(product) {
  return (
    product?.id ??
    product?.name?.en ??
    product?.name?.kh ??
    product?.name ??
    product?.title?.en ??
    product?.title ??
    product?.image ??
    "product"
  );
}

// =====================================
// MAIN APP CONTENT
// =====================================

function AppContent() {
  const [currentPage, setCurrentPage] = useState("men");

  const [selectedProduct, setSelectedProduct] = useState(null);

  const [cartItems, setCartItems] = useState([]);

  // SAVE SCROLL POSITION
  const savedScrollPosition = useRef(0);

  // =====================================
  // ADD PRODUCT TO CART
  // =====================================

  const handleAddToCart = ({
    product,
    size,
    color,
    colorIndex,
  }) => {
    if (!product) return;

    const productId = getProductId(product);

    const cartKey = [
      productId,
      size || "no-size",
      color?.image || colorIndex || 0,
    ].join("-");

    setCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.cartKey === cartKey
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item.cartKey === cartKey
            ? {
                ...item,
                quantity: (Number(item.quantity) || 1) + 1,
              }
            : item
        );
      }

      return [
        ...currentItems,
        {
          ...product,
          cartKey,
          selectedSize: size,
          selectedColor: color,
          colorIndex: colorIndex ?? 0,
          quantity: 1,
        },
      ];
    });
  };

  // =====================================
  // UPDATE CART QUANTITY
  // =====================================

  const handleUpdateQuantity = (cartKey, nextQuantity) => {
    if (nextQuantity <= 0) {
      setCartItems((items) =>
        items.filter((item) => item.cartKey !== cartKey)
      );

      return;
    }

    setCartItems((items) =>
      items.map((item) =>
        item.cartKey === cartKey
          ? {
              ...item,
              quantity: nextQuantity,
            }
          : item
      )
    );
  };

  // =====================================
  // REMOVE CART ITEM
  // =====================================

  const handleRemoveItem = (cartKey) => {
    setCartItems((items) =>
      items.filter((item) => item.cartKey !== cartKey)
    );
  };

  // =====================================
  // CHANGE CATEGORY / PAGE
  // =====================================

  const handleCategoryChange = (page) => {
    setCurrentPage(page);
    setSelectedProduct(null);

    savedScrollPosition.current = 0;

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =====================================
  // OPEN PRODUCT DETAILS
  // =====================================

  const handleProductClick = (product) => {
    if (!product) return;

    savedScrollPosition.current = window.scrollY;

    setSelectedProduct(product);

    window.scrollTo({
      top: 0,
      behavior: "auto",
    });
  };

  // =====================================
  // BACK TO PRODUCTS
  // =====================================

  const handleBackToProducts = () => {
    setSelectedProduct(null);
  };

  // =====================================
  // RESTORE SCROLL POSITION
  // =====================================

  useLayoutEffect(() => {
    if (!selectedProduct) {
      window.scrollTo({
        top: savedScrollPosition.current,
        behavior: "auto",
      });
    }
  }, [selectedProduct]);

  // =====================================
  // RENDER PAGE
  // =====================================

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage />;

      case "women":
        return (
          <WomenPage
            onProductClick={handleProductClick}
          />
        );

      case "men":
        return (
          <MenPage
            onProductClick={handleProductClick}
          />
        );

      case "beauty":
        return (
          <BeautyPage
            onProductClick={handleProductClick}
          />
        );

      case "kids":
        return (
          <KidsPage
            onProductClick={handleProductClick}
          />
        );

      case "lifestyle":
        return <LifestylePage />;

      case "men-tshirts":
        return <MenTshirts />;

      case "men-shoes":
        return <MenShoes />;

      case "about":
        return <AboutPage />;

      case "contact":
        return <ContactPage />;

      default:
        return (
          <MenPage
            onProductClick={handleProductClick}
          />
        );
    }
  };

  // =====================================
  // APP UI
  // =====================================

  return (
    <div className="min-h-screen bg-white">

      {/* NAVBAR - ALWAYS VISIBLE */}

      <Navbar
        onCategoryChange={handleCategoryChange}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />

      {/* PAGE CONTENT */}

      <main
        key={
          selectedProduct
            ? `product-${getProductId(selectedProduct)}`
            : currentPage
        }
        className="page-transition"
      >
        {selectedProduct ? (
          <ProductDetails
            product={selectedProduct}
            onBack={handleBackToProducts}
            onAddToCart={handleAddToCart}
          />
        ) : (
          renderPage()
        )}
      </main>

      {/* FOOTER - ALWAYS VISIBLE */}

      <Footer />

    </div>
  );
}

// =====================================
// LANGUAGE PROVIDER
// =====================================

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

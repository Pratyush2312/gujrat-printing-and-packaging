import { useEffect, useMemo, useState } from "react";
import {
  Search,
  SlidersHorizontal,
  ArrowUpRight,
  X,
  ChevronDown,
  Package,
} from "lucide-react";
import productsData from "../data/products.json";
import { PositionAwareButton } from 'tatva-ui';

const categories = [
  { label: "All Products", value: "all" },
  { label: "1–2ml Testers", value: "1-2ml" },
  { label: "5–15ml Bottles", value: "5-15ml" },
  { label: "20–30ml Bottles", value: "20-30ml" },
  { label: "50–60ml Bottles", value: "50-60ml" },
  { label: "100ml Bottles", value: "100ml" },
  { label: "Room Fresheners", value: "room" },
  { label: "Fancy Perfume Bottles", value: "fancy" },
  { label: "Perfume Caps", value: "caps" },
  { label: "PET Bottles", value: "pet" },
];

// Match category labels from the extracted PDF data.
const getCategory = (value = "") => {
  const text = String(value).toLowerCase();

  if (text.includes("1/2")) return "1-2ml";

  if (text.includes("5/15")) return "5-15ml";

  if (text.includes("20/30")) return "20-30ml";

  if ( text.includes("50/60")) return "50-60ml";

  if (text.includes("100 ml")) return "100ml";

  if (text.includes("room")) return "room";

  if (text.includes("cap")) return "caps";

  if (text.includes("pet")) return "pet";

  if (text.includes("fancy")) return "fancy";

  return "other";
};

const getCapacity = (product) => {
  const text = `${product.name || ""} ${product.capacity || ""}`;
  const match = text.match(/\d+(?:\.\d+)?\s?ml/i);
  return match ? match[0] : null;
};

const products = (
  Array.isArray(productsData) ? productsData : productsData.products || []
).map((product, index) => ({
  ...product,
  id: product.id || `product-${index}`,
  capacity: product.capacity || [],
  name: product.name || `Product ${index + 1}`,
  categoryKey: getCategory(product.category),
  image: product.image || product.imagePath || "",
}));

function ProductCard({ product, onView }) {
  return (
    <article className="group min-w-0">
      <button
        type="button"
        onClick={() => onView(product)}
        className="relative block aspect-square w-full overflow-hidden border border-[#E9E9E9] bg-white p-4">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.035]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[#BBB]">
            <Package size={38} strokeWidth={1} />
          </div>
        )}

        <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center bg-white text-[#222] opacity-0 transition-opacity group-hover:opacity-100">
          <ArrowUpRight size={17} />
        </span>
      </button>

      <div className="pt-4">
        <p className="mb-1 text-[11px] uppercase tracking-[0.08em] text-[#999]">
          {categories.find((c) => c.value === product.categoryKey)?.label ||
            product.category ||
            "Perfume Packaging"}
        </p>

        <button
          type="button"
          onClick={() => onView(product)}
          className="text-left text-[15px] font-medium text-[#222] hover:text-brand-red">
          {product.name}
        </button>

        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="text-xs text-[#777]">
            {getCapacity(product) || "Enquire for details"}
          </span>

          <button
            type="button"
            onClick={() => onView(product)}
            className="text-xs font-medium text-brand-red hover:underline">
            View Details
          </button>
        </div>
      </div>
    </article>
  );
}

function ProductModal({ product, onClose }) {
  useEffect(() => {
    if (!product) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [product, onClose]);

  if (!product) return null;
  // Confirm the business WhatsApp number before publishing.
  const phone = "918240155462";

  const message = encodeURIComponent(
    `Hello, I would like to enquire about ${product.name}${
      getCapacity(product) ? ` (${getCapacity(product)})` : ""
    }. Please share availability and wholesale pricing.`,
  );

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        className="relative grid max-h-[90vh] w-full max-w-[850px] grid-cols-1 overflow-y-auto bg-white md:grid-cols-2">
        <button
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center bg-white text-black hover:bg-brand-red hover:text-white transition-colors duration-150">
          <X size={20} />
        </button>

        <div className="flex min-h-[300px] items-center justify-center bg-white p-8 md:min-h-[470px]">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="max-h-[380px] w-full object-contain"
            />
          ) : (
            <Package size={50} className="text-[#CCC]" />
          )}
        </div>

        <div className="flex flex-col justify-center p-7 md:p-10">
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-red">
            Product Details
          </span>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#191919]">
            {product.name}
          </h2>

          <div className="mt-8 divide-y divide-[#E7E7E7] border-y border-[#E7E7E7]">
            <div className="flex justify-between gap-4 py-4 text-sm">
              <span className="text-[#888]">Category</span>
              <span className="text-right text-[#222]">
                {categories.find((c) => c.value === product.categoryKey)
                  ?.label ||
                  product.category ||
                  "—"}
              </span>
            </div>

            <div className="flex justify-between gap-4 py-4 text-sm">
              <span className="text-[#888]">Capacity</span>

              <div className="flex gap-2">
                {product.capacity?.map((cap, index) => {
                  return (
                    <span key={index} className="text-[#222]">
                      {cap || "On enquiry"}
                    </span>
                  );
                })}
              </div>
            </div>
            <div className="flex justify-between gap-4 py-4 text-sm">
              <span className="text-[#888]">Pricing</span>
              <span className="text-[#222]">On request</span>
            </div>
          </div>

          <p className="mt-6 text-sm leading-7 text-[#777]">
            Contact us for wholesale pricing, availability, and further product
            information.
          </p>
          <PositionAwareButton
            fillColor="#B5121B"
            textColor="#B5121B"
            hoverTextColor="#ffffff"
            duration={400}
            className="position-button-whatsapp">
            <a
              href={`https://wa.me/${phone}?text=${message}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex gap-2">
              Enquire on WhatsApp
              <ArrowUpRight size={18} />
            </a>
          </PositionAwareButton>
        </div>
      </div>
    </div>
  );
}

export default function Catalogue() {
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [visibleCount, setVisibleCount] = useState(16);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    const result = products.filter((product) => {
      const matchesCategory =
        category === "all" || product.categoryKey === category;

      const matchesSearch =
        !query ||
        `${product.name} ${product.category} ${product.capacity || ""}`
          .toLowerCase()
          .includes(query);

      return matchesCategory && matchesSearch;
    });

    if (sort === "name-asc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sort === "name-desc") {
      result.sort((a, b) => b.name.localeCompare(a.name));
    }

    return result;
  }, [category, search, sort]);

  useEffect(() => {
    setVisibleCount(16);
  }, [category, search, sort]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  const selectCategory = (value) => {
    setCategory(value);
    setShowMobileFilters(false);
  };

  return (
    <main className="min-h-screen bg-white text-[#191919]">
      {/* Page heading */}
      <section className="border-b border-[#E8E8E8] bg-[#FAFAFA] px-6 pb-14 pt-36 md:px-12 md:pb-20">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-5 flex items-center gap-2 text-xs text-[#999]">
            <a href="/" className="hover:text-brand-red">
              Home
            </a>
            <span>/</span>
            <span className="text-brand-red">Catalogue</span>
          </div>

          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-red">
            Gujrat Printing and Packaging
          </span>

          <h1 className="mt-4 text-5xl font-semibold tracking-[-0.06em] md:text-7xl">
            Product Catalogue<span className="text-brand-red">.</span>
          </h1>

          <p className="mt-6 max-w-xl text-[15px] leading-7 text-[#777]">
            Browse our collection of perfume bottles, glass packaging,
            decorative bottles, caps, and accessories for wholesale enquiries.
          </p>
        </div>
      </section>

      <section className="px-6 py-10 md:px-12 md:py-14">
        <div className="mx-auto max-w-[1400px]">
          {/* Toolbar */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#E8E8E8] pb-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowMobileFilters(!showMobileFilters)}
                className="flex items-center gap-2 border border-[#DDD] px-4 py-3 text-sm lg:hidden">
                <SlidersHorizontal size={16} />
                Categories
              </button>

              <span className="text-sm text-[#777]">
                {filteredProducts.length} products
              </span>
            </div>

            <div className="flex flex-1 flex-wrap items-center justify-end gap-3">
              <div className="relative w-full sm:w-[260px]">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999]"
                />

                <input
                  type="search"
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full border border-[#DDD] bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-brand-red"
                />
              </div>

              <div className="relative">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="appearance-none border border-[#DDD] bg-white py-3 pl-4 pr-10 text-sm outline-none focus:border-brand-red">
                  <option value="default">Default Order</option>
                  <option value="name-asc">Name: A–Z</option>
                  <option value="name-desc">Name: Z–A</option>
                </select>

                <ChevronDown
                  size={15}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-12">
            {/* Sidebar */}
            <aside
              className={`${showMobileFilters ? "block" : "hidden"} lg:block`}>
              <div className="lg:sticky lg:top-28">
                <div className="mb-6 flex items-center justify-between">
                  <h2 className="text-xs font-bold uppercase tracking-[0.13em]">
                    Categories
                  </h2>

                  <button
                    onClick={() => selectCategory("all")}
                    className="text-xs text-brand-red hover:underline">
                    Clear
                  </button>
                </div>

                <div className="flex flex-col border-t border-[#E8E8E8]">
                  {categories.map((item) => {
                    const count =
                      item.value === "all"
                        ? products.length
                        : products.filter((p) => p.categoryKey === item.value)
                            .length;

                    return (
                      <button
                        key={item.value}
                        onClick={() => selectCategory(item.value)}
                        className={`flex items-center justify-between gap-3 border-b border-[#EEE] py-4 text-left text-[13px] transition-colors ${
                          category === item.value
                            ? "font-semibold text-brand-red"
                            : "text-[#666] hover:text-brand-red"
                        }`}>
                        <span>{item.label}</span>
                        <span className="text-xs font-normal text-[#AAA]">
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-10 border-t border-[#DDD] pt-6">
                  <p className="text-sm font-semibold">Need assistance?</p>

                  <p className="mt-3 text-xs leading-6 text-[#777]">
                    Contact us for bulk orders, product availability, and
                    wholesale pricing.
                  </p>

                  <a
                    href="/#contact"
                    className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-brand-red">
                    Contact Us <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </aside>

            {/* Products */}
            <div>
              {displayedProducts.length > 0 ? (
                <>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
                    {displayedProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onView={setSelectedProduct}
                      />
                    ))}
                  </div>

                  {visibleCount < filteredProducts.length && (
                    <div className="mt-16 flex flex-col items-center gap-5">
                      <p className="text-xs text-[#888]">
                        Showing {displayedProducts.length} of{" "}
                        {filteredProducts.length} products
                      </p>
                      <PositionAwareButton
                        fillColor="#B5121B"
                        textColor="#B5121B"
                        hoverTextColor="#ffffff"
                        duration={400}
                        className="position-button">
                        <button
                          onClick={() => setVisibleCount(v=>v+16)}
                          className="inline-flex items-center gap-3 text-sm">
                          Load More Products
                        </button>
                      </PositionAwareButton>
                      {/* <button
                        onClick={() => setVisibleCount((v) => v + 16)}
                        className="border border-brand-red px-9 py-3 text-sm font-semibold text-brand-red transition-colors hover:bg-brand-red hover:text-white">
                        Load More Products
                      </button> */}
                    </div>
                  )}
                </>
              ) : (
                <div className="flex min-h-[350px] flex-col items-center justify-center border border-[#EEE] text-center">
                  <Package size={35} strokeWidth={1} className="text-[#AAA]" />

                  <h3 className="mt-5 text-xl font-semibold">
                    No products found
                  </h3>

                  <p className="mt-2 text-sm text-[#888]">
                    Try another search or category.
                  </p>

                  <button
                    onClick={() => {
                      setCategory("all");
                      setSearch("");
                    }}
                    className="mt-6 text-sm font-semibold text-brand-red hover:underline">
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </main>
  );
}

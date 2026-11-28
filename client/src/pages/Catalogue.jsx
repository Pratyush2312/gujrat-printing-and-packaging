import { useEffect, useMemo, useState } from "react";
import {
  Search,
  SlidersHorizontal,
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Package,
} from "lucide-react";
import productsData from "../data/products.json";
import { PositionAwareButton } from "tatva-ui";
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
  { label: "Packaging", value: "packaging" },
  { label: "Perfumary Accessories", value: "perfumary-accessories" },
];

// Match category labels from the extracted PDF data.
const getCategory = (value = "") => {
  const text = String(value).toLowerCase();
  if (text.includes("1/2")) return "1-2ml";
  if (text.includes("5/15")) return "5-15ml";
  if (text.includes("20/30")) return "20-30ml";
  if (text.includes("50/60")) return "50-60ml";
  if (text.includes("100 ml")) return "100ml";
  if (text.includes("room")) return "room";
  if (text.includes("cap")) return "caps";
  if (text.includes("pet")) return "pet";
  if (text.includes("fancy")) return "fancy";
  if (text.includes("packaging")) return "packaging";
  if (text.includes("perfumary accessories")) return "perfumary-accessories";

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
  const [activeIndex, setActiveIndex] = useState(0);

  const images = Array.isArray(product.image)
    ? product.image
    : product.image
      ? [product.image]
      : [];

  const nextImage = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };
  return (
    <article className="group min-w-0">
      <div className="relative aspect-square w-full overflow-hidden border border-[#E9E9E9] bg-white">
        <button
          type="button"
          onClick={() => onView(product)}
          className="block h-full w-full cursor-pointer p-4">
          {images.length > 0 ? (
            <img
              src={images[activeIndex] || images[0]}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.035]"
            />
          ) : (
            <Package size={40} className="mx-auto text-neutral-300" />
          )}

          <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center bg-white text-[#222] opacity-0 transition-opacity group-hover:opacity-100">
            <ArrowUpRight size={17} />
          </span>
        </button>

        {images.length > 1 && (
          <>
            {/* Previous */}
            <button
              type="button"
              onClick={prevImage}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 z-10 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center border border-neutral-200 bg-white transition-all hover:text-brand-red md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100">
              <ChevronLeft size={16} />
            </button>

            {/* Next */}
            <button
              type="button"
              onClick={nextImage}
              aria-label="Next image"
              className="absolute right-2 top-1/2 z-10 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center border border-neutral-200 bg-white transition-all hover:text-brand-red md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100">
              <ChevronRight size={16} />
            </button>

            {/* Indicators */}
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5">
              {images.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`View image ${index + 1}`}
                  onClick={() => setActiveIndex(index)}
                  className={`h-1.5 cursor-pointer transition-all duration-200 ${
                    activeIndex === index
                      ? "w-4 bg-brand-red"
                      : "w-1.5 bg-neutral-300"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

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
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState("");
  useEffect(() => {
    setActiveIndex(0);
  }, [product?.id]);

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

  const phone = "918240155462";

  const message = encodeURIComponent(
    `Hello, I would like to enquire about ${product.name}${
      getCapacity(product) ? ` (${getCapacity(product)})` : ""
    }. Please share availability and wholesale pricing.`,
  );

  const images = Array.isArray(product.image)
    ? product.image
    : product.image
      ? [product.image]
      : [];

  const capacities = Array.isArray(product.capacity)
    ? product.capacity.filter(Boolean)
    : [];

  const colors = Array.isArray(product.colors)
    ? product.colors.filter(Boolean)
    : [];

  const nextImage = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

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
        className="relative flex max-h-[90vh] w-full max-w-[850px] flex-col overflow-y-auto bg-white md:flex-row">
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center bg-white text-black transition-colors duration-150 hover:bg-brand-red hover:text-white">
          <X size={20} />
        </button>

        {/* Product images */}
        <div className="flex w-full shrink-0 flex-col items-center justify-center gap-4 p-6 md:w-1/2">
          {images.length > 0 ? (
            <>
              <div className="relative flex w-full items-center justify-center">
                <img
                  src={images[activeIndex] || images[0]}
                  alt={`${product.name} - ${activeIndex + 1}`}
                  className="aspect-square max-h-[380px] w-full object-contain"
                />

                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevImage}
                      aria-label="Previous image"
                      className="absolute left-2 flex size-9 cursor-pointer items-center justify-center border border-neutral-200 bg-white transition-colors hover:border-brand-red hover:text-brand-red">
                      <ChevronLeft size={18} />
                    </button>

                    <button
                      type="button"
                      onClick={nextImage}
                      aria-label="Next image"
                      className="absolute right-2 flex size-9 cursor-pointer items-center justify-center border border-neutral-200 bg-white transition-colors hover:border-brand-red hover:text-brand-red">
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
              </div>

              {/* Carousel indicators */}
              {images.length > 1 && (
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={`View image ${index + 1}`}
                      aria-pressed={activeIndex === index}
                      className={`h-1.5 cursor-pointer transition-all duration-200 ${
                        activeIndex === index
                          ? "w-5 bg-brand-red"
                          : "w-1.5 bg-neutral-300"
                      }`}
                    />
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="flex aspect-square w-full items-center justify-center">
              <Package size={50} className="text-[#CCC]" />
            </div>
          )}
        </div>

        {/* Product details */}
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-6 p-7 md:p-10">
          {/* Heading */}
          <div className="flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-red">
              Product Details
            </span>

            <h2 className="text-3xl font-semibold tracking-tight text-[#191919]">
              {product.name}
            </h2>
          </div>

          {/* Specifications */}
          <div className="flex flex-col divide-y divide-[#E7E7E7] border-y border-[#E7E7E7]">
            {/* Category */}
            <div className="flex justify-between gap-4 py-4 text-sm">
              <span className="shrink-0 text-[#888]">Category</span>

              <span className="text-right text-[#222]">
                {categories.find((c) => c.value === product.categoryKey)
                  ?.label ||
                  product.category ||
                  "—"}
              </span>
            </div>

            {/* Capacity */}
            {capacities.length > 0 && (
              <div className="flex items-start justify-between gap-4 py-4 text-sm">
                <span className="shrink-0 text-[#888]">Capacity</span>

                <div className="flex flex-wrap justify-end gap-2">
                  {capacities.map((cap, index) => (
                    <span
                      key={index}
                      className="border border-[#E7E7E7] px-2.5 py-1 text-xs text-[#222]">
                      {cap}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Colours */}
            {colors.length > 0 && (
              <div className="flex items-start justify-between gap-4 py-4 text-sm">
                <span className="shrink-0 text-[#888]">Colours</span>

                <div className="flex flex-wrap justify-end gap-2">
                  {colors.map((color, index) => (
                    <span
                      onClick={() => setSelectedColor(color)}
                      key={index}
                      style={{
                        backgroundColor:
                          selectedColor === color ? "#B5121B" : "#ffffff",
                        color: selectedColor === color ? "#ffffff" : "#222222",
                        borderColor:
                          selectedColor === color ? "#B5121B" : "#E7E7E7",
                      }}
                      className="border border-[#E7E7E7] px-2.5 py-1 text-xs text-[#222]">
                      {color}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Pricing */}
            <div className="flex justify-between gap-4 py-4 text-sm">
              <span className="text-[#888]">Pricing</span>
              <span className="text-[#222]">On request</span>
            </div>
          </div>

          {/* Enquiry */}
          <div className="flex flex-col gap-4">
            <p className="text-sm leading-7 text-[#777]">
              Contact us for wholesale pricing, availability, and further
              product information.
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
                className="inline-flex items-center justify-center gap-2">
                Enquire on WhatsApp
                <ArrowUpRight size={18} />
              </a>
            </PositionAwareButton>
          </div>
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
      <section className="border-b border-neutral-200 bg-white px-6 pb-8 pt-24 md:px-12 md:pt-10">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-5">
          <div className="flex items-center gap-3 text-xs text-neutral-500">
            <a href="/" className="transition-colors hover:text-brand-red">
              Home
            </a>
            <span className="text-neutral-300">/</span>
            <span className="text-neutral-900">Catalogue</span>
          </div>
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Product Catalogue
            </h1>

            <p className="text-sm leading-relaxed text-neutral-500">
              Perfume bottles, glass packaging, caps and accessories.
            </p>
          </div>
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
                          onClick={() => setVisibleCount((v) => v + 16)}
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

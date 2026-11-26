import { ArrowUpRight, Plus } from "lucide-react";
import React from "react";
import { PositionAwareButton } from 'tatva-ui';
import { useNavigate } from 'react-router';
const collections = [
  {
    number: "01",
    name: "20–30ml Bottles",
    description: "Perfume bottles in a range of shapes and finishes.",
    image: "images/collections/20-30ml.png",
    category: "20-30ml",
  },
  {
    number: "02",
    name: "50–60ml Bottles",
    description: "Glass perfume bottles for standard fragrance packaging.",
    image: "images/collections/50ml.jpeg",
    category: "50-60ml",
  },
  {
    number: "03",
    name: "100ml Bottles",
    description: "A selection of larger-capacity perfume bottles.",
    image: "images/collections/100ml.jpeg",
    category: "100ml",
  },
  {
    number: "04",
    name: "Fancy Perfume Bottles",
    description: "Decorative bottles in unique designs and colours.",
    image: "images/collections/fancy.jpeg",
    category: "fancy",
  },
  {
    number: "05",
    name: "Mini & Tester Bottles",
    description: "1–15ml bottles for testers, samples and travel sizes.",
    image: "images/collections/mini.png",
    category: "mini",
  },
  {
    number: "06",
    name: "Perfume Caps",
    description: "Decorative caps in various styles and finishes.",
    image: "images/collections/caps.jpeg",
    category: "caps",
  },
];

const Collections = () => {
  const navigate = useNavigate();
  return (
    <section id="collections" className="bg-white px-6 py-20 md:px-12 md:py-28">
      <div className="flex flex-col gap-10 max-w-[1500px]">
        <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B5121B]">
              02 / Our Collections
            </span>

            <h2 className="text-4xl font-semibold tracking-[-0.05em] text-[#191919] md:text-5xl">
              Explore Our Range
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#777]">
            Browse our range of perfume bottles, decorative glass packaging, and
            accessories available for wholesale enquiries.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((item) => (
            <a
              href={`/catalogue?category=${item.category}`}
              key={item.number}
              className="reveal group block">
              <div className="relative aspect-[4/4] overflow-hidden bg-white">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-contain p-6 transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center bg-white text-[#191919] transition-colors group-hover:bg-[#B5121B] group-hover:text-white">
                  <ArrowUpRight size={18} />
                </div>
              </div>

              <div className="flex items-start justify-between border-t border-[#E5E5E5] pt-5">
                <div className="flex flex-col gap-2">
                  <span className="text-[11px] font-medium text-[#B5121B]">
                    {item.number}
                  </span>

                  <h3 className="text-xl font-semibold tracking-[-0.035em] text-[#191919] md:text-2xl">
                    {item.name}
                  </h3>

                  <p className="max-w-xs text-sm leading-6 text-[#777]">
                    {item.description}
                  </p>
                </div>

                <Plus
                  size={19}
                  strokeWidth={1.4}
                  className="shrink-0 text-[#777] transition-colors group-hover:text-[#B5121B]"
                />
              </div>
            </a>
          ))}
        </div>
        <div className="flex justify-center">
          <PositionAwareButton
            fillColor="#B5121B"
            textColor="#B5121B"
            hoverTextColor="#ffffff"
            duration={400}
            className="position-button">
            <span
              onClick={()=>navigate('/catalogue')}
              className="inline-flex items-center gap-3">
              View Complete Catalogue
              <ArrowUpRight size={17} />
            </span>
          </PositionAwareButton>
        </div>
      </div>
    </section>
  );
};

export default Collections;

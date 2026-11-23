import { ArrowUpRight } from "lucide-react";
import image from '../images/about.jpeg'
const About = () => {
  return (
    <section id="about" className="bg-white px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#B5121B]">
            About Us
          </span>

          <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.045em] text-[#191919] md:text-5xl">
            Your source for quality
            <br className="hidden md:block" /> bottle packaging.
          </h2>

          <p className="mt-7 max-w-xl text-[15px] leading-8 text-[#666]">
            Gujrat Printing and Packaging offers a wide selection of perfume bottles, glass
            containers, caps, and packaging solutions for businesses of
            different sizes.
          </p>

          <p className="mt-4 max-w-xl text-[15px] leading-8 text-[#666]">
            From compact perfume testers to decorative fragrance bottles, our
            catalogue includes a variety of capacities, shapes, and finishes to
            suit different packaging needs.
          </p>

          <a
            href="#collections"
            className="mt-9 inline-flex items-center gap-3 border-b border-[#B5121B] pb-2 text-sm font-semibold text-[#B5121B] transition-colors hover:text-black">
            Explore Our Products
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="aspect-5/4 overflow-hidden bg-white">
          <img
            src={image}
            alt="Perfume bottle collection"
            loading="lazy"
            className="h-full w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default About;

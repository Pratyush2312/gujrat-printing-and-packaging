import { ArrowUpRight } from "lucide-react";

const details = [
  {
    number: "01",
    title: "Capacity",
    description: "From compact 1ml testers to larger 100ml perfume bottles.",
  },
  {
    number: "02",
    title: "Bottle Design",
    description: "Square, round, rectangular, and decorative bottle styles.",
  },
  {
    number: "03",
    title: "Finishes",
    description: "Clear, coloured, frosted, and coated bottle options.",
  },
  {
    number: "04",
    title: "Closures",
    description: "A selection of perfume caps and packaging accessories.",
  },
];

const Craft = () => {
  return (
    <section id="craft" className="bg-[#FAFAFA]">
      <div className="grid min-h-[650px] lg:grid-cols-2">
        {/* Left panel */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-[#B5121B] px-6 py-16 text-white md:px-12 md:py-20 lg:px-16">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/75">
              Our Craft
            </span>

            <h2 className="mt-10 max-w-xl text-[clamp(3.5rem,6vw,6.5rem)] font-semibold leading-[1.02] tracking-[-0.065em]">
              The details
              <br />
              make the
              <br />
              difference.
            </h2>

            <p className="mt-8 max-w-sm text-sm leading-7 text-white/80">
              Find the right combination of bottle shape, capacity, finish, and
              accessories for your packaging requirements.
            </p>
          </div>

          <div className="mt-16">
            <a
              href="/catalogue"
              className="group inline-flex items-center gap-5 border-b border-white/70 pb-3 text-sm font-medium transition-colors hover:border-white">
              Explore Our Catalogue
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>

          {/* Subtle background typography */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-12 -right-5 select-none text-[180px] font-bold leading-none tracking-[-0.1em] text-white/[0.045] md:text-[260px]">
            GTC
          </span>
        </div>

        {/* Right panel */}
        <div className="flex flex-col justify-center px-6 py-14 md:px-12 lg:px-16">
          <div className="mb-10 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B5121B]">
              Packaging Options
            </span>
            <span className="text-xs text-[#999]">01 — 04</span>
          </div>

          <div className="border-t border-[#DDD]">
            {details.map((item) => (
              <div
                key={item.number}
                className="group grid grid-cols-[36px_1fr_20px] gap-4 border-b border-[#DDD] py-7 md:py-9">
                <span className="pt-1 text-xs font-medium text-[#B5121B]">
                  {item.number}
                </span>

                <div>
                  <h3 className="text-xl font-semibold tracking-[-0.035em] text-[#191919] md:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-2 max-w-sm text-sm leading-6 text-[#777]">
                    {item.description}
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  strokeWidth={1.5}
                  className="mt-1 text-[#AAA] transition-colors group-hover:text-[#B5121B]"
                />
              </div>
            ))}
          </div>

          <p className="mt-8 text-xs leading-6 text-[#999]">
            Product availability and specifications can be confirmed during
            enquiry.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Craft;

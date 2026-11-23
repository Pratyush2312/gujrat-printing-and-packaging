import { ArrowUpRight } from "lucide-react";

const ArrowLink = ({ children, href = "#contact", light = false }) => (
  <a
    href={href}
    className={`group inline-flex items-center gap-5 border-b pb-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
      light
        ? "border-white/60 text-white hover:border-white"
        : "border-[#B5121B] text-[#B5121B] hover:text-black"
    }`}>
    {children}
    <ArrowUpRight
      size={17}
      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
    />
  </a>
);

export default ArrowLink;
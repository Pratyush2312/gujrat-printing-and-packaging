import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50 border-b border-white/25 text-white">
      <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-6 md:px-12">
        <a href="#" className="text-2xl font-black tracking-[-0.01em]">
          Gujarat Printing and Packaging
        </a>

        <nav className="hidden items-center gap-10 text-[11px] font-semibold uppercase tracking-[0.16em] md:flex">
          <a href="#about" className="hover:text-red-300">
            About
          </a>
          <a href="#collections" className="hover:text-red-300">
            Collections
          </a>
          <a href="#craft" className="hover:text-red-300">
            Our Craft
          </a>
          <a href="#contact" className="hover:text-red-300">
            Contact
          </a>
        </nav>

        <a
          href="#contact"
          className="hidden items-center gap-3 text-xs font-semibold uppercase tracking-widest md:flex">
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-6 bg-[#191919] px-6 py-8 text-sm uppercase tracking-widest md:hidden">
          {[
            ["About", "#about"],
            ["Collections", "#collections"],
            ["Our Craft", "#craft"],
            ["Contact", "#contact"],
          ].map(([name, href]) => (
            <a key={name} href={href} onClick={() => setOpen(false)}>
              {name}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Navbar;

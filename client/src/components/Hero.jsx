import gsap from 'gsap';
import { useEffect, useRef } from 'react';
import Navbar from './Navbar';
import ArrowLink from './ArrowLink';
import { ArrowDown } from 'lucide-react';

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-reveal", {
        y: 65,
        opacity: 0,
        duration: 1.15,
        stagger: 0.16,
        ease: "power3.out",
        delay: 0.25,
      });

      gsap.from(".hero-image", {
        scale: 1.12,
        duration: 2,
        ease: "power2.out",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[760px] h-screen max-h-[1100px] flex-col justify-end overflow-hidden bg-[#171717] text-white">
      <div
        className="hero-image absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(0,0,0,.72), rgba(0,0,0,.12)), url('https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=2000&q=90')",
        }}
      />

      <Navbar />

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pb-28 md:px-12 md:pb-36">
        <div className="hero-reveal mb-7 flex items-center gap-4">
          <span className="h-px w-9 bg-[#FF4545]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.28em]">
            The Art of Glass Packaging
          </span>
        </div>

        <h1 className="hero-reveal max-w-[1100px] text-[clamp(4.2rem,10vw,10.5rem)] font-semibold leading-[0.88] tracking-[-0.075em]">
          Beyond
          <br />
          the <span className="font-serif font-normal italic">form.</span>
        </h1>

        <div className="hero-reveal mt-10 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <p className="max-w-sm text-sm leading-7 text-white/75">
            Thoughtfully crafted glass packaging for brands that believe every
            detail matters.
          </p>

          <ArrowLink href="#collections" light>
            Explore Collections
          </ArrowLink>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-7 left-6 z-10 flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] md:left-12">
        Scroll to explore <ArrowDown size={15} />
      </a>

      <span className="absolute bottom-7 right-6 z-10 text-xs md:right-12">
        01 / 05
      </span>
    </section>
  );
};

export default Hero;
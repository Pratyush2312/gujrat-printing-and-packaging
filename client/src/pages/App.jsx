import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ArrowDown, Menu, X, Plus } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Hero from "../components/Hero";
import ArrowLink from "../components/ArrowLink";
import About from "../components/About";
import Craft from "../components/Craft";
import Contact from '../components/Contact';
import Collections from "../components/Collections";

gsap.registerPlugin(ScrollTrigger);


















export default function App() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".reveal").forEach((element) => {
        gsap.fromTo(
          element,
          { y: 55, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      gsap.fromTo(
        ".craft-image",
        { scale: 1.13 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "#craft",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="overflow-hidden">
      <Hero />
      <About />
      <Collections />
      <Craft />
      <Contact />
    </main>
  );
}

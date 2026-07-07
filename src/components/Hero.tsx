"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;

    const bg = bgRef.current;
    if (!bg) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    tl.to(bg, {
      y: "30%",
      ease: "none",
    });

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [shouldReduceMotion]);

  const badges = ["4.4★ Google", "4.6★ Tripadvisor #2 in Bhopal", "Est. Royal Bhopali Recipes"];

  return (
    <section ref={containerRef} className="relative h-screen min-h-[600px] w-full overflow-hidden bg-[#1F3A2C] flex items-end pb-24">
      {/* Background Image with Parallax */}
      <div ref={bgRef} className="absolute inset-0 w-full h-[120%] -top-[10%]">
        <Image
          src="/images/hero-courtyard.jpg"
          alt="Under The Mango Tree Courtyard"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="max-w-3xl"
        >
          <h1 className="font-serif text-5xl md:text-7xl text-[#FAF6EF] leading-tight mb-2">
            Under The Mango Tree
          </h1>
          <p className="text-xl md:text-2xl text-[#C0975A] font-light mb-6">
            अंडर द मैंगो ट्री
          </p>
          <p className="text-lg md:text-xl text-[#FAF6EF]/90 mb-8 max-w-xl">
            Fine Dining Barbecue at Jehan Numa Palace, Bhopal.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            {badges.map((badge, index) => (
              <motion.span
                key={badge}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.2 }}
                className="px-4 py-1.5 border border-white/20 rounded-full text-sm text-[#FAF6EF]/80 backdrop-blur-sm bg-black/20"
              >
                {badge}
              </motion.span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#reservation"
              className="inline-flex justify-center items-center px-8 py-3 bg-[#C0975A] text-[#1F3A2C] font-serif text-lg hover:bg-[#C0975A]/90 transition-colors"
            >
              Reserve a Table
            </a>
            <a
              href="#menu"
              className="inline-flex justify-center items-center px-8 py-3 border border-[#C0975A] text-[#C0975A] font-serif text-lg hover:bg-[#C0975A]/10 transition-colors"
            >
              View Menu
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Link from "next/link";

export default function Navigation() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(true);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 100) {
      setHidden(false);
    } else {
      setHidden(true);
    }
  });

  return (
    <motion.nav
      variants={{
        visible: { opacity: 1, y: 0 },
        hidden: { opacity: 0, y: -20 },
      }}
      initial="hidden"
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/70 border-b border-black/5 dark:bg-black/40 dark:border-white/10 dark:text-white text-foreground"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link href="#" className="font-serif text-2xl font-semibold tracking-wide">
              UTMT
            </Link>
          </div>
          <div className="hidden md:flex space-x-8 items-center">
            <Link href="#story" className="text-sm uppercase tracking-widest hover:text-[#C0975A] transition-colors">Concept</Link>
            <Link href="#menu" className="text-sm uppercase tracking-widest hover:text-[#C0975A] transition-colors">Menu</Link>
            <Link href="#ambience" className="text-sm uppercase tracking-widest hover:text-[#C0975A] transition-colors">Ambience</Link>
            <Link href="#reviews" className="text-sm uppercase tracking-widest hover:text-[#C0975A] transition-colors">Reviews</Link>
            <Link href="#reservation" className="text-sm uppercase tracking-widest hover:text-[#C0975A] transition-colors">Reservation</Link>
            <span className="text-sm font-medium">074151 58292</span>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}

"use client";

import Image from "next/image";
import { motion, useReducedMotion, Variants } from "framer-motion";

export default function Story() {
  const shouldReduceMotion = useReducedMotion();

  const wipeVariant: Variants = {
    hidden: { clipPath: "inset(0 100% 0 0)" },
    visible: { 
      clipPath: "inset(0 0% 0 0)",
      transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const textVariant: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section id="story" className="py-24 bg-[#FAF6EF] text-[#6E1E2C] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Text Content */}
          <motion.div 
            className="flex-1 space-y-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              visible: { transition: { staggerChildren: 0.2 } }
            }}
          >
            <motion.div variants={textVariant}>
              <h2 className="font-serif text-4xl md:text-5xl leading-tight">
                A Royal Legacy,<br/>Reimagined Beneath the Branches.
              </h2>
            </motion.div>
            
            <motion.div variants={textVariant} className="space-y-6 text-[#6E1E2C]/80 text-lg leading-relaxed font-sans">
              <p>
                As Bhopal’s premier fine-dining barbecue destination, Under The Mango Tree invites you to experience a culinary tradition steeped in history, set within the enchanting palace courtyard.
              </p>
              <p>
                Our recipes are a carefully guarded inheritance, drawn directly from the royal kitchens of Bhopal. Amidst the gentle sounds of courtyard fountains and the soft glow of candlelight, every dish tells a story of heritage and slow-cooked perfection.
              </p>
            </motion.div>

            <motion.div 
              variants={textVariant}
              className="inline-flex flex-wrap gap-4 pt-4 text-sm font-medium tracking-wide uppercase text-[#1F3A2C]"
            >
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C0975A]"></span>
                Dinner only
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C0975A]"></span>
                7:00 PM – 11:00 PM
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C0975A]"></span>
                Dine-in
              </span>
            </motion.div>
          </motion.div>

          {/* Image */}
          <div className="flex-1 w-full lg:w-auto">
            <motion.div 
              className="relative aspect-[4/5] w-full max-w-md mx-auto lg:max-w-none overflow-hidden rounded-sm"
              initial={shouldReduceMotion ? { opacity: 0 } : "hidden"}
              whileInView={shouldReduceMotion ? { opacity: 1 } : "visible"}
              viewport={{ once: true, margin: "-50px" }}
              variants={shouldReduceMotion ? {} : wipeVariant}
            >
              <motion.div
                className="w-full h-full"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
              >
                <Image
                  src="/images/hotel-facade.jpg"
                  alt="Jehan Numa Palace Courtyard"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

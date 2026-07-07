"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  { text: "A truly royal dining experience. The galouti kebabs melt in your mouth.", name: "Rahul S.", platform: "Google" },
  { text: "The ambiance under the old mango tree is unmatched in Bhopal.", name: "Priya M.", platform: "Tripadvisor" },
  { text: "Impeccable service and authentic flavors from the Nawabi kitchens.", name: "Vikram D.", platform: "Google" },
  { text: "A perfect evening out. The rooftop setting is simply stunning.", name: "Ananya K.", platform: "Google" },
  { text: "Best barbecue in the city, hands down. Highly recommended for special occasions.", name: "Rohan V.", platform: "Tripadvisor" },
  { text: "Beautifully curated menu. Every dish felt like a piece of history.", name: "Neha T.", platform: "Google" },
];

const highlights = ["Kababs", "Rooftop Seating", "Impeccably Clean", "Stunning Views"];

export default function Reviews() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="reviews" className="py-24 bg-[#6E1E2C] text-[#FAF6EF] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-shrink-0"
          >
            <div className="flex items-center gap-4 mb-2">
              <span className="text-6xl md:text-7xl font-serif text-[#C0975A]">4.4</span>
              <div className="flex flex-col">
                <div className="flex text-[#C0975A]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={24} fill={i < 4 ? "currentColor" : "none"} className={i === 4 ? "text-[#C0975A]/40" : ""} />
                  ))}
                </div>
                <span className="text-sm text-[#FAF6EF]/70 mt-1 uppercase tracking-widest font-medium">940+ Reviews</span>
              </div>
            </div>
            <p className="text-lg text-[#FAF6EF]/80 font-sans">
              #2 of 362 Restaurants in Bhopal
              <span className="block text-sm text-[#FAF6EF]/50">via Tripadvisor & Google</span>
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap gap-3 max-w-lg"
          >
            {highlights.map((tag) => (
              <span key={tag} className="px-4 py-2 rounded-full border border-[#C0975A]/30 bg-[#C0975A]/10 text-sm font-medium tracking-wide">
                {tag}
              </span>
            ))}
          </motion.div>
          
        </div>
      </div>

      {/* Marquee */}
      <div className="relative w-full py-8 border-y border-[#FAF6EF]/10 flex overflow-hidden group">
        <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-[#6E1E2C] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-[#6E1E2C] to-transparent z-10 pointer-events-none" />
        
        <motion.div 
          className="flex whitespace-nowrap gap-8 px-4"
          animate={shouldReduceMotion ? {} : { x: ["0%", "-50%"] }}
          transition={shouldReduceMotion ? {} : { 
            duration: 40, 
            ease: "linear", 
            repeat: Infinity 
          }}
          style={{ width: "fit-content" }}
        >
          {/* Duplicate list for seamless looping */}
          {[...reviews, ...reviews].map((review, idx) => (
            <div 
              key={idx}
              className="inline-flex flex-col w-[300px] md:w-[400px] p-6 rounded-sm bg-[#1F3A2C]/40 border border-[#FAF6EF]/5 hover:bg-[#1F3A2C]/60 transition-colors"
            >
              <p className="font-serif text-lg md:text-xl text-[#FAF6EF] whitespace-normal italic mb-6">
                "{review.text}"
              </p>
              <div className="mt-auto flex justify-between items-center border-t border-[#FAF6EF]/10 pt-4">
                <span className="font-sans font-semibold text-sm text-[#C0975A]">{review.name}</span>
                <span className="text-xs uppercase tracking-widest text-[#FAF6EF]/50">{review.platform}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

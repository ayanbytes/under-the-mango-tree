"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const images = [
  { src: "/images/ambience-1.jpg", alt: "Candlelit rooftop dining", className: "col-span-2 row-span-2 aspect-square md:aspect-auto md:h-full" },
  { src: "/images/ambience-2.jpg", alt: "Courtyard seating under the mango tree", className: "col-span-2 md:col-span-1 aspect-square" },
  { src: "/images/ambience-3.jpg", alt: "Fine dining table setting", className: "col-span-1 aspect-square" },
  { src: "/images/hero-courtyard.jpg", alt: "Palace view at dusk", className: "col-span-1 aspect-square" },
  { src: "/images/ambience-4.jpg", alt: "Warm ambiance details", className: "col-span-2 md:col-span-2 aspect-[2/1]" },
];

export default function Ambience() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="ambience" className="py-24 bg-[#FAF6EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-3xl md:text-5xl text-[#6E1E2C] max-w-2xl leading-tight">
            Dining beneath the mango tree, where royal Bhopal comes alive after sunset.
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-auto gap-4 md:gap-6 auto-rows-[minmax(150px,auto)] md:auto-rows-[minmax(250px,auto)]">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              className={`relative overflow-hidden group cursor-zoom-in rounded-sm ${img.className}`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              onClick={() => setSelectedImage(img.src)}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-[101]"
              onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
              aria-label="Close lightbox"
            >
              <X size={32} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-5xl aspect-[3/2] sm:aspect-video rounded-md overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selectedImage}
                alt="Enlarged ambience view"
                fill
                className="object-contain"
                sizes="100vw"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

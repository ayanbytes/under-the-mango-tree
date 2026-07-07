"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const dishes = [
  {
    name: "Galouti Kebab",
    description: "Finely minced, melt-in-the-mouth lamb kebabs infused with traditional royal spices.",
    image: "/images/dish-galouti-kebab.jpg"
  },
  {
    name: "Signature Kebab Platter",
    description: "A curated selection of our finest slow-cooked kebabs, fired to perfection.",
    image: "/images/dish-kebab-platter.jpg"
  },
  {
    name: "Nawabi Biryani",
    description: "Fragrant basmati rice layered with tender meat, saffron, and aromatic herbs.",
    image: "/images/dish-biryani.jpg"
  },
  {
    name: "Classic Vindaloo",
    description: "A bold, tangy, and deeply flavorful curry honoring historic spice routes.",
    image: "/images/dish-vindaloo.jpg"
  },
  {
    name: "Royal Rasmalai",
    description: "Delicate cheese dumplings soaked in sweetened, saffron-infused milk.",
    image: "/images/dish-rasmalai.jpg"
  }
];

export default function MenuHighlights() {
  return (
    <section id="menu" className="py-24 bg-[#1F3A2C] text-[#FAF6EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="font-serif text-4xl md:text-5xl mb-4 text-[#C0975A]">Chef's Signatures</h2>
          <p className="text-lg text-[#FAF6EF]/80 max-w-2xl mx-auto font-sans">
            A curated glimpse into our culinary heritage. Each dish is a testament to the slow, deliberate art of fine dining barbecue.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {dishes.map((dish, index) => (
            <motion.div
              key={dish.name}
              className="group cursor-pointer flex flex-col"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: (index % 3) * 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden mb-6 rounded-sm shadow-lg transition-shadow duration-400 group-hover:shadow-2xl">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover transition-transform duration-400 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-[1.05]"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <h3 className="font-serif text-2xl mb-2 text-[#C0975A]">{dish.name}</h3>
              <p className="font-sans text-[#FAF6EF]/70 leading-relaxed">
                {dish.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <a
            href="#reservation"
            className="inline-block text-[#C0975A] font-serif text-xl border-b border-[#C0975A]/40 pb-1 hover:border-[#C0975A] hover:text-[#C0975A]/80 transition-all"
          >
            Ask about our full seasonal menu <span aria-hidden="true">&rarr;</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

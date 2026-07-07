"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Reservation() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <section id="reservation" className="py-24 bg-[#FAF6EF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl text-[#6E1E2C] mb-4">Reserve Your Experience</h2>
          <p className="text-[#1F3A2C]/80 font-sans max-w-xl mx-auto">
            Reservations are highly recommended to ensure we can provide you with our undivided attention and the finest culinary experience.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* Reservation Form */}
          <motion.div 
            className="flex-1"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {isSuccess ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-10 bg-[#1F3A2C]/5 border border-[#1F3A2C]/10 rounded-sm">
                <h3 className="font-serif text-3xl text-[#1F3A2C] mb-4">Request Received</h3>
                <p className="text-[#1F3A2C]/80 mb-8">
                  Thank you for choosing Under The Mango Tree. Our concierge will contact you shortly on the provided number to confirm your reservation.
                </p>
                <button 
                  onClick={() => setIsSuccess(false)}
                  className="px-6 py-2 border border-[#C0975A] text-[#C0975A] hover:bg-[#C0975A]/10 transition-colors"
                >
                  Make Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium tracking-wide uppercase text-[#1F3A2C]">Full Name</label>
                    <input required type="text" id="name" className="w-full bg-transparent border-b border-[#1F3A2C]/30 py-2 focus:border-[#C0975A] focus:outline-none transition-colors rounded-none placeholder:text-[#1F3A2C]/30" placeholder="e.g. John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium tracking-wide uppercase text-[#1F3A2C]">Phone Number</label>
                    <input required type="tel" id="phone" className="w-full bg-transparent border-b border-[#1F3A2C]/30 py-2 focus:border-[#C0975A] focus:outline-none transition-colors rounded-none placeholder:text-[#1F3A2C]/30" placeholder="e.g. +91 98765 43210" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="date" className="text-sm font-medium tracking-wide uppercase text-[#1F3A2C]">Date</label>
                    <input required type="date" id="date" className="w-full bg-transparent border-b border-[#1F3A2C]/30 py-2 focus:border-[#C0975A] focus:outline-none transition-colors rounded-none text-[#1F3A2C]" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="time" className="text-sm font-medium tracking-wide uppercase text-[#1F3A2C]">Time</label>
                      <select required id="time" className="w-full bg-transparent border-b border-[#1F3A2C]/30 py-2 focus:border-[#C0975A] focus:outline-none transition-colors rounded-none text-[#1F3A2C]">
                        <option value="">Select</option>
                        <option value="19:00">7:00 PM</option>
                        <option value="19:30">7:30 PM</option>
                        <option value="20:00">8:00 PM</option>
                        <option value="20:30">8:30 PM</option>
                        <option value="21:00">9:00 PM</option>
                        <option value="21:30">9:30 PM</option>
                        <option value="22:00">10:00 PM</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="party" className="text-sm font-medium tracking-wide uppercase text-[#1F3A2C]">Guests</label>
                      <select required id="party" className="w-full bg-transparent border-b border-[#1F3A2C]/30 py-2 focus:border-[#C0975A] focus:outline-none transition-colors rounded-none text-[#1F3A2C]">
                        <option value="2">2 People</option>
                        <option value="3">3 People</option>
                        <option value="4">4 People</option>
                        <option value="5">5 People</option>
                        <option value="6">6 People</option>
                        <option value="7">7+ People</option>
                      </select>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="requests" className="text-sm font-medium tracking-wide uppercase text-[#1F3A2C]">Special Requests (Optional)</label>
                  <textarea id="requests" rows={3} className="w-full bg-transparent border-b border-[#1F3A2C]/30 py-2 focus:border-[#C0975A] focus:outline-none transition-colors rounded-none placeholder:text-[#1F3A2C]/30 resize-none" placeholder="Dietary requirements, special occasions..."></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex justify-center items-center px-10 py-3 bg-[#C0975A] text-[#1F3A2C] font-serif text-lg hover:bg-[#C0975A]/90 transition-colors disabled:opacity-70 mt-4"
                >
                  {isSubmitting ? "Requesting..." : "Request Reservation"}
                </button>
              </form>
            )}
          </motion.div>

          {/* Location & Contact */}
          <motion.div 
            className="flex-1 flex flex-col space-y-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="w-full h-64 md:h-80 bg-gray-200 rounded-sm overflow-hidden">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3665.99222405788!2d77.39174097607738!3d23.243343179019623!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c427027581b21%3A0xe546baf0ff5db681!2sJehan%20Numa%20Palace%20Hotel!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Jehan Numa Palace Location"
              ></iframe>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-[#1F3A2C]">
              <div>
                <h4 className="font-serif text-xl mb-3 text-[#C0975A]">Location</h4>
                <address className="not-italic text-[#1F3A2C]/80 font-sans leading-relaxed">
                  Located on Floor G,<br />
                  Jehan Numa Palace Hotel,<br />
                  157, Shyamla Hills Rd,<br />
                  Bhopal, Madhya Pradesh 462013
                </address>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-serif text-xl mb-3 text-[#C0975A]">Contact</h4>
                  <p className="text-[#1F3A2C]/80 font-sans">
                    <a href="tel:07415158292" className="hover:text-[#C0975A] transition-colors">074151 58292</a>
                  </p>
                </div>
                
                <div>
                  <h4 className="font-serif text-xl mb-3 text-[#C0975A]">Hours</h4>
                  <p className="text-[#1F3A2C]/80 font-sans">
                    Everyday<br />
                    7:00 PM – 11:00 PM<br />
                    <span className="text-sm mt-1 inline-block text-[#1F3A2C]/60">Dinner service only</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}

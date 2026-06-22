"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-[90vh] flex flex-col justify-center px-5 md:px-16 py-24 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-12 relative z-10 items-center">
        
        {/* Text Section */}
        <motion.div 
          className="md:col-span-6 md:col-start-2 flex flex-col items-start gap-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h1 className="text-display-xl text-primary leading-none">
            SAURABH <br /> KUMAR
          </h1>
          <motion.div 
            className="w-24 h-1 bg-primary"
            initial={{ width: 0 }}
            animate={{ width: 96 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          />
          <p className="text-body-md text-on-surface-variant max-w-xl">
            Full-Stack Web App Developer & Software Developer crafting robust, scalable digital experiences with precision and an editorial brutalist aesthetic.
          </p>
          <div className="flex flex-wrap gap-6 items-center mt-8">
            <a href="/Saurabh_Kumar_updated_resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-editorial bg-primary text-white hover:bg-secondary">
              Download Resume
            </a>
            <div className="flex gap-4">
              <a href="mailto:saurabhkuntal91@gmail.com" className="link-editorial">EMAIL</a>
              <a href="https://linkedin.com/in/saurabh-kumar-0812a0257" target="_blank" rel="noopener noreferrer" className="link-editorial">LINKEDIN</a>
              <a href="https://github.com/Choudhary4" target="_blank" rel="noopener noreferrer" className="link-editorial">GITHUB</a>
              <a href="https://leetcode.com/u/ChoudharySaurabh/" target="_blank" rel="noopener noreferrer" className="link-editorial">LEETCODE</a>
            </div>
          </div>
        </motion.div>

        {/* Photo Container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="md:col-span-4 hidden md:block"
        >
          <div className="w-full aspect-[3/4] relative grayscale hover:grayscale-0 transition-all duration-700 ease-in-out cursor-pointer shadow-2xl overflow-hidden group">
            {/* Elegant inner border effect typical of editorial style */}
            <div className="absolute inset-4 border border-white/40 z-10 pointer-events-none mix-blend-overlay transition-transform duration-700 group-hover:scale-[0.97]"></div>
            <img 
              src="/profile.png" 
              alt="Saurabh Kumar" 
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop";
              }}
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}

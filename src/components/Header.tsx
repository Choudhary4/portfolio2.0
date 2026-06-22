"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Header() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-5 md:px-16 py-6 bg-[#fdfcf0]/90 backdrop-blur-sm border-b-4 border-primary"
    >
      <Link href="/" className="text-headline-sm tracking-tighter text-primary hover:opacity-80 transition-opacity">
        SAURABH KUMAR
      </Link>
      
      <nav className="hidden md:flex gap-8 items-center">
        <Link href="#work" className="font-accent uppercase text-primary hover:text-secondary hover:border-b-2 hover:border-secondary transition-all duration-200 px-1 py-1 active:scale-95 text-sm font-bold tracking-widest">WORK</Link>
        <Link href="#education" className="font-accent uppercase text-primary hover:text-secondary hover:border-b-2 hover:border-secondary transition-all duration-200 px-1 py-1 active:scale-95 text-sm font-bold tracking-widest">EDUCATION</Link>
        <Link href="#projects" className="font-accent uppercase text-primary hover:text-secondary hover:border-b-2 hover:border-secondary transition-all duration-200 px-1 py-1 active:scale-95 text-sm font-bold tracking-widest">PROJECTS</Link>
        <Link href="#skills" className="font-accent uppercase text-primary hover:text-secondary hover:border-b-2 hover:border-secondary transition-all duration-200 px-1 py-1 active:scale-95 text-sm font-bold tracking-widest">SKILLS</Link>
      </nav>
      
      <a href="mailto:saurabhkuntal91@gmail.com" className="font-accent uppercase text-primary border-2 border-primary px-6 py-2 hover:bg-primary hover:text-white transition-all duration-200 active:scale-95 text-sm font-bold tracking-widest">
        HIRE
      </a>
    </motion.header>
  );
}

"use client";

import { motion } from "framer-motion";

const education = [
  {
    period: "Aug 2022 - May 2026",
    degree: "Bachelor of Technology | Information Technology",
    institution: "Rajiv Gandhi Institute of Petroleum Technology (RGIPT), Lucknow, India",
    score: "CPI: 7.10"
  },
  {
    period: "Aug 2020 - May 2021",
    degree: "Senior Secondary Education",
    institution: "Adarsh Vidhya Mandir Sr. Sec. School, Bharatpur, Rajasthan",
    score: "98.40%"
  },
  {
    period: "Aug 2018 - May 2019",
    degree: "Secondary Education",
    institution: "Shri Hari Kripa S S Sec School, Bharatpur, Rajasthan",
    score: "90.67%"
  }
];

export default function Education() {
  return (
    <section id="education" className="px-5 md:px-16 py-32 border-t-4 border-primary bg-surface">
      <div className="max-w-[1440px] mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-headline-lg text-primary mb-24 uppercase tracking-tighter"
        >
          Academic<br />Background
        </motion.h2>
        
        <div className="flex flex-col gap-16">
          {education.map((edu, idx) => (
            <motion.article 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 border-t border-primary/20 pt-8 hover:border-primary transition-colors duration-300 group"
            >
              <div className="md:col-span-3">
                <span className="font-accent text-sm font-bold tracking-widest text-on-surface-variant uppercase">{edu.period}</span>
              </div>
              <div className="md:col-span-9 flex flex-col gap-4 items-start">
                <h3 className="text-headline-sm text-primary group-hover:text-secondary transition-colors">{edu.degree}</h3>
                <p className="font-accent text-sm font-bold tracking-widest text-primary uppercase">{edu.institution}</p>
                <div className="mt-4">
                  <span className="px-4 py-2 border border-primary font-accent text-xs font-bold tracking-widest uppercase bg-primary text-white">
                    Score: {edu.score}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

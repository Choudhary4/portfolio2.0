"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    period: "Feb 2026 - Present",
    company: "ETO Doors Corp (USA Client)",
    link: "https://etodoorscorp.myshopify.com/",
    role: "Shopify Developer (Freelance)",
    description: "Built a full-featured Shopify e-commerce store for a US-based residential and commercial door supplier. Developed custom Liquid templates, integrated product filtering, and optimized storefront for page speed and SEO.",
    skills: ["Shopify", "Liquid", "JavaScript", "SEO"]
  },
  {
    period: "June 2025 - Present",
    company: "HireAnything",
    link: null,
    role: "Full-Stack Developer Intern",
    description: "Built and optimized modules using the MERN stack. Redesigned vendor booking workflows, improving user experience and reducing input errors by 25%. Developed RESTful APIs for booking features and optimized performance using Redux.",
    skills: ["React.js", "Node.js", "MongoDB", "Redux"]
  },
  {
    period: "Jan 2025 - Feb 2025",
    company: "Asiatic Society for Social Science Research",
    link: null,
    role: "Software Developer Intern",
    description: "Developed a Result Management Web App using the MERN stack to digitize academic workflows. Integrated Google Drive API for secure storage and implemented role-based authentication using JWT.",
    skills: ["MERN Stack", "Google Drive API", "JWT"]
  }
];

export default function Experience() {
  return (
    <section id="work" className="px-5 md:px-16 py-32 border-t-4 border-primary bg-background">
      <div className="max-w-[1440px] mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-headline-lg text-primary mb-24 uppercase tracking-tighter"
        >
          Selected<br />Experience
        </motion.h2>
        
        <div className="flex flex-col gap-16">
          {experiences.map((exp, idx) => (
            <motion.article 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 border-t border-primary/20 pt-8 hover:border-primary transition-colors duration-300 group"
            >
              <div className="md:col-span-3">
                <span className="font-accent text-sm font-bold tracking-widest text-on-surface-variant uppercase">{exp.period}</span>
              </div>
              <div className="md:col-span-9 flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-4">
                  <h3 className="text-headline-sm text-primary group-hover:text-secondary transition-colors">{exp.company}</h3>
                  {exp.link && (
                    <a href={exp.link} target="_blank" rel="noopener noreferrer" className="px-3 py-1 border border-primary text-[10px] font-bold font-accent tracking-widest uppercase hover:bg-primary hover:text-white transition-colors">
                      Visit Site ↗
                    </a>
                  )}
                </div>
                <p className="font-accent text-sm font-bold tracking-widest text-primary uppercase">{exp.role}</p>
                <p className="text-body-md text-on-surface-variant max-w-3xl mt-4">
                  {exp.description}
                </p>
                <div className="flex gap-2 mt-4 flex-wrap">
                  {exp.skills.map((skill, sIdx) => (
                    <span key={sIdx} className="px-3 py-1 border border-primary font-accent text-[10px] font-bold tracking-widest uppercase">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

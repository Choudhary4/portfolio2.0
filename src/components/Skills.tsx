"use client";

import { motion } from "framer-motion";

const skillsData = [
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "Redux", "TypeScript", "JavaScript", "Tailwind CSS"]
  },
  {
    category: "Backend & DB",
    items: ["Node.js", "Express.js", "REST APIs", "MongoDB", "Mongoose", "MySQL"]
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS (EC2, S3, SES, Lambda)", "Docker", "Cloudinary", "CI/CD", "Postman"]
  },
  {
    category: "GenAI & LLMs",
    items: ["Google Gemini", "OpenAI APIs", "Prompt Engineering", "RAG"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="px-5 md:px-16 py-32 border-t-4 border-primary bg-surface">
      <div className="max-w-[1440px] mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-headline-lg text-primary mb-24 uppercase tracking-tighter"
        >
          Technical<br />Arsenal
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-t border-primary/20 pt-12">
          {skillsData.map((group, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="flex flex-col gap-6"
            >
              <h3 className="font-accent text-sm font-bold tracking-widest text-primary uppercase border-b-2 border-primary pb-4">
                {group.category}
              </h3>
              <ul className="flex flex-col gap-4">
                {(group.items).map((skill, sIdx) => (
                  <li key={sIdx} className="text-body-md text-on-surface-variant flex items-center gap-3">
                    <span className="w-1.5 h-1.5 bg-secondary block"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "QuickMail",
    link: "https://quick-mail-ptr6m9nve-saurabhs-projects-8fbdf9b5.vercel.app/",
    type: "EMAIL CAMPAIGN PLATFORM",
    description: "Built a scalable email campaign automation platform. Integrated AWS SES, engineered AI-powered automated follow-ups using Google Gemini, and used AWS SQS for async bulk sending to 1000+ recipients.",
    skills: ["React.js", "AWS SES", "Google Gemini", "AWS SQS", "Lambda"]
  },
  {
    title: "PostWomen",
    link: "https://github.com/Choudhary4/PostWomen_Frontend",
    type: "API TESTING TOOL",
    description: "Developed a full-stack API testing tool for developers to build, send, and analyze HTTP requests. Enabled sharing of API collections and designed a dynamic React.js frontend for real-time visualization.",
    skills: ["React.js", "Redux", "Express.js", "MongoDB"]
  }
];

export default function Projects() {
  return (
    <section id="projects" className="px-5 md:px-16 py-32 border-t-4 border-primary bg-background">
      <div className="max-w-[1440px] mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-headline-lg text-primary mb-24 uppercase tracking-tighter"
        >
          Selected<br />Projects
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((proj, idx) => (
            <motion.article 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="border-4 border-primary p-8 hover:bg-primary group transition-colors duration-300 flex flex-col h-full"
            >
              <p className="font-accent text-sm font-bold tracking-widest text-secondary uppercase mb-4">{proj.type}</p>
              <h3 className="text-headline-sm text-primary group-hover:text-white transition-colors mb-6">
                {proj.title}
              </h3>
              <p className="text-body-md text-on-surface-variant group-hover:text-white/80 transition-colors mb-8 flex-grow">
                {proj.description}
              </p>
              <div className="flex flex-col gap-6 mt-auto">
                {proj.link && (
                  <a href={proj.link} target="_blank" rel="noopener noreferrer" className="w-fit border-b-2 border-primary group-hover:border-white font-accent text-[10px] font-bold tracking-widest uppercase group-hover:text-white transition-colors pb-1">
                    View Project ↗
                  </a>
                )}
                <div className="flex gap-2 flex-wrap">
                {proj.skills.map((skill, sIdx) => (
                  <span key={sIdx} className="px-3 py-1 border border-primary group-hover:border-white font-accent text-[10px] font-bold tracking-widest uppercase group-hover:text-white transition-colors">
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

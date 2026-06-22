export default function Footer() {
  return (
    <footer className="w-full mt-auto pt-20 pb-10 px-5 md:px-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-t-4 border-primary bg-background">
      <div className="text-headline-sm text-primary">
        © {new Date().getFullYear()} SAURABH KUMAR. BUILT AS CRAFT.
      </div>
      <div className="flex flex-wrap gap-8">
        <a href="https://linkedin.com/in/saurabh-kumar-0812a0257" target="_blank" rel="noopener noreferrer" className="font-accent text-sm font-bold tracking-widest uppercase text-on-surface-variant hover:text-secondary underline decoration-2 underline-offset-4 opacity-80 hover:opacity-100 transition-colors">
          LINKEDIN
        </a>
        <a href="https://github.com/Choudhary4" target="_blank" rel="noopener noreferrer" className="font-accent text-sm font-bold tracking-widest uppercase text-on-surface-variant hover:text-secondary underline decoration-2 underline-offset-4 opacity-80 hover:opacity-100 transition-colors">
          GITHUB
        </a>
        <a href="https://leetcode.com/u/ChoudharySaurabh/" target="_blank" rel="noopener noreferrer" className="font-accent text-sm font-bold tracking-widest uppercase text-on-surface-variant hover:text-secondary underline decoration-2 underline-offset-4 opacity-80 hover:opacity-100 transition-colors">
          LEETCODE
        </a>
        <a href="mailto:saurabhkuntal91@gmail.com" className="font-accent text-sm font-bold tracking-widest uppercase text-on-surface-variant hover:text-secondary underline decoration-2 underline-offset-4 opacity-80 hover:opacity-100 transition-colors">
          EMAIL
        </a>
      </div>
    </footer>
  );
}

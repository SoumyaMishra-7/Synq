import { motion } from 'framer-motion';
import { Github, MessageSquareText } from 'lucide-react';

const links = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Architecture', href: '#architecture' },
];

export default function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="sticky top-0 z-30 border-b border-white/5 bg-slate-950/65 backdrop-blur-xl"
    >
      <nav className="section-shell flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          className="focus-ring inline-flex items-center gap-2 rounded-xl px-2 py-1 text-sm font-semibold text-white"
        >
          <span className="rounded-lg border border-sky-300/20 bg-sky-400/10 p-1.5">
            <MessageSquareText className="h-4 w-4 text-sky-300" />
          </span>
          Synq
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focus-ring rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
          className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 transition hover:border-white/20 hover:bg-white/10"
        >
          <Github className="h-4 w-4" />
          GitHub
        </a>
      </nav>
    </motion.header>
  );
}

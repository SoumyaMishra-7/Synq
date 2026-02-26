import { motion } from 'framer-motion';
import { ArrowRight, Database, Radio, Users } from 'lucide-react';

const stats = [
  { icon: Radio, label: 'Realtime', value: 'Socket.IO powered' },
  { icon: Users, label: 'Rooms', value: 'Multi-room events' },
  { icon: Database, label: 'Persistence', value: 'MongoDB history' },
];

export default function Hero() {
  return (
    <section id="top" className="section-shell relative py-20 sm:py-24 lg:py-28">
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-400/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.15em] text-sky-200"
          >
            Real-Time Chat Infrastructure
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Synq
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mt-4 max-w-xl text-base leading-7 text-slate-300 sm:text-lg"
          >
            Real-time rooms, presence, and message persistence — built for modern apps.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <motion.a
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              href="#features"
              className="focus-ring inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-sky-400"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </motion.a>
            <motion.a
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-white/20 hover:bg-white/10"
            >
              View GitHub
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-xl"
        >
          <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-4">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-white">Synq Runtime</p>
                <p className="text-xs text-slate-400">Presence-aware event pipeline</p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs text-emerald-200">
                <span className="h-2 w-2 rounded-full bg-emerald-300" />
                Healthy
              </span>
            </div>

            <div className="space-y-3">
              {stats.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg border border-sky-300/20 bg-sky-400/10 p-2">
                      <Icon className="h-4 w-4 text-sky-300" />
                    </div>
                    <span className="text-sm text-slate-200">{label}</span>
                  </div>
                  <span className="text-xs text-slate-400">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

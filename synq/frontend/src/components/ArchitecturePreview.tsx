import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';

function NodeBox({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4 shadow-lg shadow-black/20">
      <p className="text-sm font-semibold text-white">{title}</p>
      <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
    </div>
  );
}

export default function ArchitecturePreview() {
  return (
    <section id="architecture" className="section-shell py-12 pb-20 sm:py-16 sm:pb-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <p className="text-sm font-medium text-sky-200">Architecture Preview</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Frontend UI to real-time backend pipeline
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.985 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
      >
        <div className="grid gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-center">
          <NodeBox
            title="React Client"
            subtitle="Router + Framer Motion + Tailwind UI"
          />
          <div className="flex items-center justify-center text-sky-300">
            <ArrowRight className="hidden h-5 w-5 lg:block" />
            <ArrowDown className="h-5 w-5 lg:hidden" />
          </div>
          <NodeBox
            title="Express + Socket.IO"
            subtitle="JWT auth, room events, presence + typing"
          />
          <div className="flex items-center justify-center text-sky-300">
            <ArrowRight className="hidden h-5 w-5 lg:block" />
            <ArrowDown className="h-5 w-5 lg:hidden" />
          </div>
          <NodeBox
            title="MongoDB"
            subtitle="Mongoose models for users and messages"
          />
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
            <p className="text-sm font-medium text-white">Realtime Events</p>
            <p className="mt-2 text-sm text-slate-300">
              `join_room`, `leave_room`, `send_message`, `typing_start`, `typing_stop`
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
            <p className="text-sm font-medium text-white">Server Broadcasts</p>
            <p className="mt-2 text-sm text-slate-300">
              `receive_message` and `presence_update` scoped to active rooms
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

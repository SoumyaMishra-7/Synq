import { motion } from 'framer-motion';
import {
  Database,
  LockKeyhole,
  MessagesSquare,
  Network,
  PencilLine,
  Wifi,
} from 'lucide-react';

const features = [
  {
    title: 'WebSockets for real-time messaging',
    description: 'Low-latency event delivery with Socket.IO channels for responsive chat experiences.',
    icon: Wifi,
  },
  {
    title: 'Multi-room architecture',
    description: 'Users can join and leave rooms dynamically while message broadcasts stay scoped.',
    icon: Network,
  },
  {
    title: 'Message persistence',
    description: 'MongoDB-backed storage ensures messages remain available across reconnects.',
    icon: Database,
  },
  {
    title: 'Online presence tracking',
    description: 'Track users online/offline and broadcast presence updates to active rooms.',
    icon: MessagesSquare,
  },
  {
    title: 'Typing indicators (optional)',
    description: 'Typing start/stop events improve conversational feedback without heavy polling.',
    icon: PencilLine,
  },
  {
    title: 'Secure JWT sessions',
    description: 'Basic auth endpoints issue JWTs used by REST and WebSocket authentication flows.',
    icon: LockKeyhole,
  },
];

export default function FeatureGrid() {
  return (
    <section id="features" className="section-shell py-12 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <p className="text-sm font-medium text-sky-200">Feature Highlights</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Built for chat infrastructure, not demos
        </h2>
        <p className="mt-3 max-w-2xl text-slate-300">
          Synq focuses on the backend primitives teams actually need when shipping real-time messaging.
        </p>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.08 },
          },
        }}
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
      >
        {features.map(({ title, description, icon: Icon }) => (
          <motion.article
            key={title}
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="group rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition hover:border-white/20 hover:bg-white/10"
          >
            <div className="mb-4 inline-flex rounded-xl border border-sky-300/20 bg-sky-400/10 p-2.5">
              <Icon className="h-5 w-5 text-sky-300" />
            </div>
            <h3 className="text-base font-semibold text-white">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">{description}</p>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

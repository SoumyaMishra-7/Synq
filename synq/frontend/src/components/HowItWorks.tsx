import { motion } from 'framer-motion';
import { CheckCircle2, Link2, MessagesSquare } from 'lucide-react';

const steps = [
  {
    title: 'Connect',
    description:
      'Authenticate users with JWT and initialize a Socket.IO connection for real-time event streams.',
    icon: Link2,
  },
  {
    title: 'Join Room',
    description:
      'Emit room join events to subscribe users to isolated chat channels and presence updates.',
    icon: MessagesSquare,
  },
  {
    title: 'Sync Messages',
    description:
      'Persist messages to MongoDB and broadcast room updates so all members stay in sync.',
    icon: CheckCircle2,
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-shell py-12 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <p className="text-sm font-medium text-sky-200">How It Works</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Connect → Join Room → Sync Messages
        </h2>
      </motion.div>

      <div className="relative">
        <div className="absolute left-5 top-8 hidden h-[calc(100%-4rem)] w-px bg-gradient-to-b from-sky-400/50 via-sky-300/20 to-transparent sm:block" />
        <div className="space-y-5">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
              >
                <div className="relative mt-1">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-300/20 bg-sky-400/10">
                    <Icon className="h-5 w-5 text-sky-300" />
                  </div>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.15em] text-slate-400">
                    Step {index + 1}
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{step.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

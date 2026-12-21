import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, Cpu, GraduationCap, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './SectionHeader';

const CARD_ICONS = [GraduationCap, Briefcase, Cpu, MapPin];

export function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="border-b border-[var(--border-subtle)] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Background"
          title="About Me"
          subtitle="Bridging Python full-stack engineering with practical machine learning and generative AI."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="surface-card space-y-4 rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-[var(--text-secondary)]"
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            {PROFILE.aboutHighlights.map((item, idx) => {
              const Icon = CARD_ICONS[idx % CARD_ICONS.length];
              return (
                <motion.div
                  key={item.label}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: idx * 0.06, ease: 'easeOut' }}
                  className="surface-card flex flex-col justify-between rounded-2xl p-5"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[var(--accent-cyan)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="mt-5">
                    <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                      {item.label}
                    </p>
                    <p className="mt-1 text-base font-semibold text-[var(--text-primary)]">
                      {item.value}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

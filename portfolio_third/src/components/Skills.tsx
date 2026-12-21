import { motion, useReducedMotion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Globe,
  Server,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';
import { SectionHeader } from './SectionHeader';

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  'programming-languages': Code2,
  'web-development': Globe,
  'backend-development': Server,
  databases: Database,
  'ai-ml': BrainCircuit,
  'computer-science': Cpu,
  'development-tools': Wrench,
};

export function Skills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Capabilities"
          title="Technical Skills & Toolkit"
          subtitle="Core languages, web frameworks, backend systems, databases, and AI/ML foundations."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((group, idx) => {
            const Icon = CATEGORY_ICONS[group.id] ?? Code2;
            return (
              <motion.article
                key={group.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.04, ease: 'easeOut' }}
                className="surface-card flex flex-col rounded-2xl p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[var(--accent-cyan)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                    {group.category}
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {group.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2" aria-label={group.category}>
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

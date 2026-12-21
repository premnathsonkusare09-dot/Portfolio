import { motion, useReducedMotion } from 'framer-motion';
import { Code, GitBranch } from 'lucide-react';
import { HACKATHONS } from '../data/hackathons';
import { SectionHeader } from './SectionHeader';

export function Hackathons() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="hackathons" className="border-b border-[var(--border-subtle)] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Collaborative Builds"
          title="Hackathons & Collaborative Development"
          subtitle="Rapid engineering collaboration across frontend interfaces, backend services, and AI integration."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {HACKATHONS.map((hack, idx) => (
            <motion.article
              key={hack.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.42, delay: idx * 0.08, ease: 'easeOut' }}
              className="surface-card flex flex-col justify-between rounded-2xl p-6 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-1 font-mono text-xs font-medium text-[var(--accent-cyan)]">
                    <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{hack.name}</span>
                  </span>
                  <Code className="h-5 w-5 text-[var(--text-muted)]" aria-hidden="true" />
                </div>

                <h3 className="mt-4 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                  {hack.project}
                </h3>

                <div className="mt-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    My Contribution
                  </p>
                  <p className="mt-1.5 text-base leading-relaxed text-[var(--text-secondary)]">
                    {hack.contribution}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Technologies Used
                </p>
                <ul className="mt-2 flex flex-wrap gap-2" aria-label={`${hack.project} technologies`}>
                  {hack.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 px-3 py-1 font-mono text-xs font-medium text-[var(--text-primary)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

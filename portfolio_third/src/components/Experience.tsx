import { motion, useReducedMotion } from 'framer-motion';
import { Building2, Calendar, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../data/experience';
import { SectionHeader } from './SectionHeader';

export function Experience() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="experience" className="border-b border-[var(--border-subtle)] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Work History"
          title="Professional Experience"
          subtitle="Current professional role."
        />

        <div className="relative pl-6 sm:pl-8">
          {/* Vertical timeline rail */}
          <div
            className="absolute top-2 bottom-2 left-2 w-px bg-[var(--border-strong)] sm:left-3"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: 'easeOut' }}
                className="surface-card relative rounded-2xl p-6 sm:p-8"
              >
                {/* Timeline node marker */}
                <span
                  className="absolute top-7 -left-[22px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[var(--accent-cyan)] bg-[var(--bg-primary)] sm:-left-[26px]"
                  aria-hidden="true"
                />

                <div className="flex flex-col gap-4 border-b border-[var(--border-subtle)] pb-5 md:flex-row md:items-start md:justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-cyan)]">
                      <Building2 className="h-4 w-4" aria-hidden="true" />
                      <span>{exp.company}</span>
                    </div>
                    <h3 className="mt-1.5 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                      {exp.role}
                    </h3>
                  </div>

                  <div className="flex flex-col gap-1.5 text-sm text-[var(--text-secondary)] md:text-right">
                    <div className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-teal)] md:justify-end">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{exp.duration}</span>
                    </div>
                  </div>
                </div>

                {exp.responsibilities.length > 0 && <ul className="mt-5 space-y-3">
                  {exp.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base"
                    >
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-teal)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>}

                {exp.technologies.length > 0 && <div className="mt-6 flex flex-wrap items-center gap-2">
                  <span className="mr-1 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    Technology areas:
                  </span>
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>}
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

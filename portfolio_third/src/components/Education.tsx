import { motion, useReducedMotion } from 'framer-motion';
import { Award, BookOpen, Calendar, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeader } from './SectionHeader';

export function Education() {
  const prefersReducedMotion = useReducedMotion();
  const { education } = PROFILE;

  return (
    <section
      id="education"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Academic Foundation"
          title="Education"
          subtitle="Undergraduate engineering studies in Computer Science and Engineering."
        />

        <div className="relative pl-6 sm:pl-8">
          <div
            className="absolute top-2 bottom-2 left-2 w-px bg-[var(--border-strong)] sm:left-3"
            aria-hidden="true"
          />

          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="surface-card relative rounded-2xl p-6 sm:p-8"
          >
            <span
              className="absolute top-7 -left-[22px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[var(--accent-teal)] bg-[var(--bg-primary)] sm:-left-[26px]"
              aria-hidden="true"
            />

            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent-cyan)]">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>{education.degree}</span>
                </div>

                <h3 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                  {education.branch}
                </h3>

                <p className="text-base font-medium text-[var(--text-primary)]">
                  {education.college}
                </p>
                <p className="text-sm text-[var(--text-secondary)]">
                  Affiliated with {education.university}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:min-w-[380px]">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 p-3.5">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    <BookOpen className="h-3.5 w-3.5 text-[var(--accent-cyan)]" aria-hidden="true" />
                    <span>Status</span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
                    {education.status}
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 p-3.5">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    <Calendar className="h-3.5 w-3.5 text-[var(--accent-teal)]" aria-hidden="true" />
                    <span>Graduation</span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
                    Expected {education.expectedGraduation}
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 p-3.5">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    <Award className="h-3.5 w-3.5 text-[var(--accent-cyan)]" aria-hidden="true" />
                    <span>CGPA</span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
                    {education.cgpa}
                  </p>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

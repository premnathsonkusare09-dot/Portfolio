import { motion, useReducedMotion } from 'framer-motion';
import { BadgeCheck, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../data/certifications';
import { SectionHeader } from './SectionHeader';

export function Certifications() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="certifications" className="border-b border-[var(--border-subtle)] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Continuous Learning"
          title="Certifications & Learning"
          subtitle="Structured coursework across Java programming, Large Language Models, and full-stack software development."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: 'easeOut' }}
              className="surface-card flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[var(--accent-teal)]">
                  <BadgeCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold leading-snug text-[var(--text-primary)]">
                  {cert.title}
                </h3>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                <span className="font-mono text-xs font-medium text-[var(--accent-cyan)]">
                  {cert.issuer}
                </span>

                {cert.certificateUrl ? (
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-primary)] transition hover:text-[var(--accent-cyan)]"
                  >
                    <span>Verify</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

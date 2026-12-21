import { Suspense, lazy } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import type { Theme } from '../hooks/useTheme';
import { HeroFallbackVisual } from './3d/HeroFallbackVisual';
import { WebGLErrorBoundary } from './3d/WebGLErrorBoundary';
import { ProfileAvatar } from './ProfileAvatar';
import { ResumeButton } from './ResumeButton';

const HeroScene = lazy(() => import('./3d/HeroScene'));

interface HeroProps {
  theme: Theme;
}

export function Hero({ theme }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const { shouldRender3D } = useDeviceCapabilities();

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Subtle universe grid backdrop */}
      <div className="universe-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Personal Identity, Portrait, Copy, CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            {/* Portrait + Identity Header */}
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-1 shadow-card sm:h-32 sm:w-32">
                <ProfileAvatar
                  priority
                  className="h-full w-full rounded-xl"
                />
              </div>

              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 text-xs font-medium text-[var(--accent-teal)]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </div>
                <h1 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.65rem] lg:leading-tight">
                  {PROFILE.heroHeading}
                </h1>
                <p className="mt-1.5 font-mono text-sm font-medium text-[var(--accent-cyan)] sm:text-base">
                  {PROFILE.title}
                </p>
              </div>
            </div>

            {/* Headline & Supporting Summary */}
            <p className="mt-6 text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
              {PROFILE.heroHeadline}
            </p>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {PROFILE.heroDescription}
            </p>

            {/* Primary, Secondary, and Connect CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-cyan)] px-5 py-3 text-sm font-semibold text-[var(--accent-ink)] transition hover:opacity-90"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <ResumeButton variant="secondary" label="Download Resume" />

              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-transparent px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal)]"
              >
                Let&apos;s Connect
              </a>
            </div>

            {/* Direct Social & Contact Links */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <Github className="h-4 w-4 text-[var(--accent-cyan)]" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <Linkedin className="h-4 w-4 text-[var(--accent-cyan)]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <Mail className="h-4 w-4 text-[var(--accent-teal)]" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Engineering Universe Sculpture */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="surface-card relative overflow-hidden rounded-3xl p-4 sm:p-6">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-[var(--text-secondary)]">
                  Engineering Universe
                </span>
                <span className="font-mono text-[11px] text-[var(--accent-teal)]">
                  {shouldRender3D ? 'Interactive 3D · Move Pointer' : 'Orbital Overview'}
                </span>
              </div>

              <div className="mt-2">
                {shouldRender3D ? (
                  <WebGLErrorBoundary fallback={<HeroFallbackVisual />}>
                    <Suspense fallback={<HeroFallbackVisual />}>
                      <HeroScene theme={theme} />
                    </Suspense>
                  </WebGLErrorBoundary>
                ) : (
                  <HeroFallbackVisual />
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

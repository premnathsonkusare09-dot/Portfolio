import { SectionHeader } from './SectionHeader';

export function Projects() {
  return (
    <section id="projects" className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Selected Work" title="Projects" subtitle="Projects will be featured here when verified repositories are ready to share." />
        <p className="surface-card rounded-2xl p-6 text-[var(--text-secondary)]">No project repositories are available to feature yet.</p>
      </div>
    </section>
  );
}

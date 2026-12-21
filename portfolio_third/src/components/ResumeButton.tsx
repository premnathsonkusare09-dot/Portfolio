import { Download, FileWarning } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useResumeAvailability } from '../lib/resume';
import { cn } from '../lib/cn';

interface ResumeButtonProps {
  variant?: 'primary' | 'secondary' | 'nav' | 'footer';
  className?: string;
  label?: string;
}

export function ResumeButton({
  variant = 'secondary',
  className,
  label = 'Download Resume',
}: ResumeButtonProps) {
  const availability = useResumeAvailability();

  const baseStyles =
    variant === 'nav'
      ? 'inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]'
      : variant === 'footer'
        ? 'inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] transition hover:text-[var(--accent-cyan)]'
        : variant === 'primary'
          ? 'inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-cyan)] px-5 py-3 text-sm font-semibold text-[var(--accent-ink)] transition hover:opacity-90'
          : 'inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]';

  if (availability === 'missing') {
    return (
      <span
        className={cn(
          baseStyles,
          'cursor-not-allowed opacity-75',
          className,
        )}
        title="Resume PDF will be available once uploaded to public/files/Premnath_M_Sonkusre_Resume.pdf"
      >
        <FileWarning className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Resume Unavailable</span>
      </span>
    );
  }

  return (
    <a
      href={PROFILE.resumePath}
      download={PROFILE.resumeFileName}
      aria-label={`Download ${PROFILE.name} resume PDF`}
      className={cn(baseStyles, className)}
    >
      <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

import { useState } from 'react';
import { PROFILE } from '../data/profile';
import { cn } from '../lib/cn';

interface ProfileAvatarProps {
  className?: string;
  priority?: boolean;
}

export function ProfileAvatar({ className, priority = false }: ProfileAvatarProps) {
  const [imageError, setImageError] = useState(false);

  if (imageError) {
    return (
      <div
        className={cn(
          'flex items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] font-sans font-bold tracking-tight text-[var(--text-primary)]',
          className,
        )}
        role="img"
        aria-label={`${PROFILE.name} initials ${PROFILE.initials}`}
      >
        <span>{PROFILE.initials}</span>
      </div>
    );
  }

  const priorityProps = priority
    ? ({ fetchpriority: 'high' } as Record<string, string>)
    : {};

  return (
    <img
      src={PROFILE.photoPath}
      alt={`Portrait of ${PROFILE.name}, ${PROFILE.title}`}
      width={360}
      height={450}
      decoding="async"
      {...priorityProps}
      onError={() => setImageError(true)}
      className={cn(
        'object-cover object-top',
        className,
      )}
    />
  );
}

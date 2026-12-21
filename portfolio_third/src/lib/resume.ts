import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';

export type ResumeAvailability = 'checking' | 'available' | 'missing';

let cachedStatus: ResumeAvailability | null = null;
let inflightCheck: Promise<ResumeAvailability> | null = null;

function checkResumeOnce(): Promise<ResumeAvailability> {
  if (cachedStatus !== null) {
    return Promise.resolve(cachedStatus);
  }
  if (!inflightCheck) {
    inflightCheck = fetch(PROFILE.resumePath, { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') ?? '';
        const next: ResumeAvailability =
          res.ok && !contentType.includes('text/html') ? 'available' : 'missing';
        cachedStatus = next;
        return next;
      })
      .catch(() => {
        cachedStatus = 'missing';
        return 'missing' as const;
      });
  }
  return inflightCheck;
}

/**
 * Verifies whether the resume PDF exists at public/files/Premnath_M_Sonkusre_Resume.pdf
 * so the UI never offers a broken fake download if the file is removed.
 */
export function useResumeAvailability(): ResumeAvailability {
  const [status, setStatus] = useState<ResumeAvailability>(() => cachedStatus ?? 'checking');

  useEffect(() => {
    if (cachedStatus !== null) {
      setStatus(cachedStatus);
      return;
    }
    let active = true;
    checkResumeOnce().then((result) => {
      if (active) {
        setStatus(result);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return status;
}

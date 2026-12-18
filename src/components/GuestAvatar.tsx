import { useState } from 'react';
import { Guest } from '../types';

interface GuestAvatarProps {
  guest: Guest;
  className?: string;
  rounded?: 'full' | 'square';
}

export function GuestAvatar({
  guest,
  className = 'size-16',
  rounded = 'full',
}: GuestAvatarProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const shapeClass = rounded === 'full' ? 'rounded-full' : 'rounded-2xl';

  if (guest.avatarUrl && !imgFailed) {
    return (
      <img
        src={guest.avatarUrl}
        alt={`Picha ya ${guest.name} kutoka ${guest.country}`}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${className} ${shapeClass} object-cover ring-2 ring-brand/30 bg-slate-800`}
      />
    );
  }

  return (
    <div
      className={`${className} ${shapeClass} overflow-hidden ring-2 ring-brand/30 shrink-0 flex items-center justify-center`}
      style={{ backgroundColor: guest.avatarTone.bg }}
      role="img"
      aria-label={`Picha ya ${guest.name} kutoka ${guest.country}`}
    >
      <svg viewBox="0 0 80 80" className="size-full" fill="none">
        <rect width="80" height="80" fill={guest.avatarTone.bg} />
        <circle cx="40" cy="40" r="38" fill={guest.avatarTone.bg} />
        <path
          d="M16 78C17 61 27 54 40 54C53 54 63 61 64 78"
          fill={guest.avatarTone.accent}
        />
        <circle cx="40" cy="31" r="17" fill={guest.avatarTone.hair} />
        <circle cx="40" cy="35" r="13.5" fill={guest.avatarTone.skin} />
        <path
          d="M26.5 31C27.5 22 33 18 40.5 18C47.5 18 52.5 22 53.5 30.5C49 26.5 44 25 38 26.5C33.5 27.6 29.5 29 26.5 31Z"
          fill={guest.avatarTone.hair}
        />
        <circle cx="35" cy="35" r="1.6" fill="#1e293b" />
        <circle cx="45" cy="35" r="1.6" fill="#1e293b" />
        <path
          d="M35.5 41.5C37 43.5 43 43.5 44.5 41.5"
          stroke="#9a3412"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

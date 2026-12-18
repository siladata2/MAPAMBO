interface MelozenLogoProps {
  size?: 'sm' | 'lg';
}

export function MelozenLogo({ size = 'lg' }: MelozenLogoProps) {
  const dimensionClass = size === 'lg' ? 'size-14' : 'size-7';
  const paddingClass = size === 'lg' ? 'p-1' : 'p-0.5';

  return (
    <div
      className={`${dimensionClass} ${paddingClass} shrink-0 rounded-full bg-white shadow-lg ring-2 ring-[#00c48c]/60 flex items-center justify-center overflow-hidden`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        className="size-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="32" cy="32" r="29" stroke="#0ca688" strokeWidth="3.2" fill="#f8fafc" />
        <path
          d="M17 22.5C17 19.4624 19.4624 17 22.5 17H41.5C44.5376 17 47 19.4624 47 22.5V35.5C47 38.5376 44.5376 41 41.5 41H29L20.5 47.5V41H22.5C19.4624 41 17 38.5376 17 35.5V22.5Z"
          fill="url(#noxeratechBubble)"
        />
        <path
          d="M25.5 33V23.5L38.5 33V23.5"
          stroke="#ffffff"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient
            id="noxeratechBubble"
            x1="17"
            y1="17"
            x2="47"
            y2="45"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#00c48c" />
            <stop offset="1" stopColor="#0891b2" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

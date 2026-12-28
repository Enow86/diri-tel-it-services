export function Logo({ reversed = false }: { reversed?: boolean }) {
  const main = reversed ? "#FFFFFF" : "#0B1F3A";
  const blue = reversed ? "#6FA2FF" : "#1E6BFF";
  return (
    <span className="flex items-center gap-3">
      <svg width="40" height="40" viewBox="0 0 112 112" aria-hidden="true" fill="none" strokeWidth="11" strokeLinecap="round">
        <path d="M16 10H50C78 10 100 30 100 56S78 102 50 102H16" stroke={main} />
        <path d="M16 33H50C65 33 76 43 76 56S65 79 50 79H16M16 56H46" stroke={blue} />
        <circle cx="52" cy="56" r="8" fill="#F2A900" />
      </svg>
      <span className="font-display leading-none" style={{ color: main }}>
        <span className="block text-2xl font-bold tracking-wide">DIRI</span>
        <span className="mt-1 block text-[10px] font-medium tracking-[0.22em]">TEL/IT SERVICES</span>
      </span>
    </span>
  );
}

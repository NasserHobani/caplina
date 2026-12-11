/**
 * Story Aliaa wordmark: incense burner in an arch + STORY ALIAA. Gold by default (currentColor).
 * `label` names it like an image's alt; an empty or missing label hides it from assistive tech
 * (the header link already carries the store name).
 */
export function SaWordmark({ className = '', label }: { className?: string; label?: string }) {
  const a11y = label ? { role: 'img' as const, 'aria-label': label } : { 'aria-hidden': true as const };
  return (
    <span className={`sa-wordmark ${className}`} {...a11y}>
      <svg
        className="sa-wordmark__icon"
        viewBox="0 0 120 160"
        fill="none"
        stroke="currentColor"
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 156V64a44 44 0 0 1 88 0v92" />
        <path d="M34 104h52c-2 15-12 22-26 22s-24-7-26-22z" />
        <path d="M42 148l6-14h24l6 14z" />
        <path d="M60 96c-9-9 9-15 0-25s7-15 0-24" />
      </svg>
      <span className="sa-wordmark__text" dir="ltr">
        STORY ALIAA
      </span>
    </span>
  );
}

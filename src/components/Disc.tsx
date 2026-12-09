import { LEVEL_WORD, type Level } from '../lib/places';

// The ratings mark: full disc is yes, half disc is partly, empty ring is no.
export function Disc({ level, label }: { level: Level; label?: string }) {
  return (
    <span className="disc" data-level={level}>
      <svg
        viewBox="0 0 28 28"
        width="28"
        height="28"
        aria-hidden="true"
        focusable="false"
      >
        {level === 2 && (
          <circle cx="14" cy="14" r="12.5" className="disc-fill" />
        )}
        {level === 1 && (
          <path d="M14 1.5a12.5 12.5 0 0 0 0 25z" className="disc-fill" />
        )}
        <circle cx="14" cy="14" r="12.5" className="disc-ring" />
      </svg>
      <span className="sr-only">
        {label ? `${label}: ` : ''}
        {LEVEL_WORD[level]}
      </span>
    </span>
  );
}

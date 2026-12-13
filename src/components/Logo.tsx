import { useId } from "react";
import { MONO_PATH, MONO_VIEWBOX, WORD_PATH, WORD_VIEWBOX } from "../assets/brand/logo";

/* The wordmark is Sal's chosen lettering, traced to a path. Chrome is a single-hue grey ramp
   from three tokens; "ink" draws it flat in the current text colour. */
export function Wordmark({ finish = "chrome", className }: { finish?: "chrome" | "ink"; className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} viewBox={WORD_VIEWBOX} aria-hidden="true" focusable="false">
      {finish === "chrome" && (
        <defs>
          <linearGradient id={`chrome-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: "var(--color-chrome-hi)" }} />
            <stop offset="0.46" style={{ stopColor: "var(--color-chrome-lo)" }} />
            <stop offset="0.5" style={{ stopColor: "var(--color-chrome-mid)" }} />
            <stop offset="0.56" style={{ stopColor: "var(--color-chrome-hi)" }} />
            <stop offset="1" style={{ stopColor: "var(--color-chrome-lo)" }} />
          </linearGradient>
        </defs>
      )}
      <path d={WORD_PATH} fillRule="evenodd" fill={finish === "chrome" ? `url(#chrome-${id})` : "currentColor"} />
    </svg>
  );
}

export function Monogram({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox={MONO_VIEWBOX} aria-hidden="true" focusable="false">
      <path d={MONO_PATH} fillRule="evenodd" fill="currentColor" />
    </svg>
  );
}

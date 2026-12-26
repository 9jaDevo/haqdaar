import { Info } from "lucide-react";
import type { ReactNode } from "react";

/**
 * A tinted inline notice. Used for the machine-translation warning, which was previously a
 * bare paragraph of muted text at the foot of the page — easy to skim past, and it is the
 * one caveat a person most needs before choosing a language they will then read everything
 * in.
 *
 * The icon is decorative; the text carries the whole message, and `role="note"` gives
 * assistive technology the same "this is an aside" framing the tint gives a sighted reader.
 */
export default function Notice({ children }: { children: ReactNode }) {
  return (
    <div
      role="note"
      className="flex gap-3 rounded-[var(--radius-lg)] border border-accent-soft-border bg-accent-soft p-4"
    >
      <Info aria-hidden="true" className="mt-0.5 size-[1.5rem] shrink-0 text-accent" strokeWidth={2} />
      <div className="min-w-0 text-base leading-relaxed text-text">{children}</div>
    </div>
  );
}

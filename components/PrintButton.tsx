"use client";

import { Printer } from "lucide-react";

/**
 * A printout is the artefact that actually reaches the counter. Many people in this
 * audience will not carry the phone into the office, or will hand a sheet to a clerk who
 * will not take their phone — so printing is a first-class action, not a browser
 * afterthought, and it sits at the top of the results rather than buried at the end.
 */
export default function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="btn-secondary pop w-full text-lg print:hidden"
    >
      <Printer aria-hidden="true" className="size-[1.25rem]" strokeWidth={2} />
      {label}
    </button>
  );
}

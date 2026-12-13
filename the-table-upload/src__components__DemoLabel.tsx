"use client";

import { Info, X } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/data/siteConfig";

/** Small "Demo website" label. Turn it off with siteConfig.demo.showLabel = false. */
export function DemoLabel() {
  const [open, setOpen] = useState(false);
  const { demo } = siteConfig;
  if (!demo.showLabel) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end max-w-[calc(100vw-2rem)]">
      {open && (
        <p id="demo-detail" className="pop-in mb-2 max-w-64 rounded-2xl bg-ink px-4 py-3 text-sm text-bone shadow-lg">
          {demo.labelDetail}
        </p>
      )}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="demo-detail"
        className="flex min-h-9 items-center gap-1.5 rounded-full bg-ink/90 py-1.5 pl-3 pr-3.5 text-xs font-medium text-bone shadow-lg backdrop-blur hover:bg-ink"
      >
        {open ? <X className="size-3.5" aria-hidden="true" /> : <Info className="size-3.5" aria-hidden="true" />}
        {demo.labelText}
      </button>
    </div>
  );
}

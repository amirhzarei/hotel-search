"use client";

import { Dialog } from "@base-ui/react/dialog";
import { useState, type ReactNode } from "react";
import { flushSync } from "react-dom";

const transitionClass = "hotel-panel-transition";

function transitionPanel(update: () => void) {
  const root = document.documentElement;
  if (!document.startViewTransition ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    root.classList.contains(transitionClass)) {
    update();
    return;
  }

  root.classList.add(transitionClass);
  const transition = document.startViewTransition(() => flushSync(update));
  const clear = () => root.classList.remove(transitionClass);
  void transition.finished.then(clear, clear);
}

const resultsActionClassName =
  "inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 text-center text-sm font-bold text-slate-800 hover:border-teal-700 hover:text-teal-800 disabled:text-slate-500";

export function ResultsPanel({ title, titleId, trigger, children }: {
  title: string;
  titleId: string;
  trigger: ReactNode;
  children: (close: () => void) => ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={(next) => transitionPanel(() => setOpen(next))}>
      <Dialog.Trigger className={resultsActionClassName}>{trigger}</Dialog.Trigger>
      <Dialog.Portal keepMounted>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-slate-950/45 motion-safe:transition-opacity data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
        <Dialog.Viewport className="fixed inset-0 z-40 grid items-end justify-items-center md:items-center md:p-4">
          <Dialog.Popup className="hotel-results-panel max-h-[85dvh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-t-3xl bg-white p-4 pb-[max(1rem,env(safe-area-inset-bottom))] text-slate-950 shadow-xl outline-none motion-safe:transition-[opacity,translate] data-[starting-style]:translate-y-3 data-[starting-style]:opacity-0 data-[ending-style]:translate-y-3 data-[ending-style]:opacity-0 sm:p-6 md:rounded-3xl">
            <header className="mb-4 flex items-center justify-between gap-4">
              <Dialog.Title id={titleId} className="text-lg font-bold">{title}</Dialog.Title>
              <Dialog.Close className="min-h-11 shrink-0 rounded-lg px-3 text-sm font-bold text-teal-800 hover:bg-teal-50">بستن</Dialog.Close>
            </header>
            {children(() => setOpen(false))}
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

export function RetrySearchButton({ retry }: { retry?: () => void }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={() => startTransition(() => {
        if (retry) retry();
        else router.refresh();
      })}
      className="min-h-11 rounded-xl bg-teal-700 px-5 py-2 text-sm font-bold text-white hover:bg-teal-800 disabled:cursor-wait disabled:bg-teal-800"
    >
      {isPending ? "در حال تلاش…" : "تلاش دوباره"}
    </button>
  );
}

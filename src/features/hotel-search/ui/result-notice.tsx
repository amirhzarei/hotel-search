import type { ReactNode } from "react";

export function ResultNotice({ heading, description, error, action }: {
  heading: string;
  description: string;
  error?: boolean;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div role={error ? "alert" : "status"}>
        <h3 className="font-bold text-slate-950">{heading}</h3>
        <p className="mt-2 text-sm leading-7 text-slate-700 sm:text-base">{description}</p>
      </div>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

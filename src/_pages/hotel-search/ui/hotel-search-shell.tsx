import type { ReactNode } from "react";

export function HotelSearchShell({ children }: { children: ReactNode }) {
  return (
    <main>
      <header className="bg-teal-950 bg-[radial-gradient(ellipse_at_0%_10%,#146957,transparent_72%)] text-white">
        <div className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-8 sm:pb-24 sm:pt-16">
          <h1 id="hotel-search-heading" className="text-3xl font-bold leading-tight sm:text-5xl">
            جست‌وجوی هتل
          </h1>
          <p className="mt-3 max-w-xl leading-8 text-teal-50 sm:mt-4 sm:text-lg">
            مقصد و تاریخ سفرتان را مشخص کنید تا هتل‌های مناسب اقامتتان را پیدا کنید.
          </p>
        </div>
      </header>
      <div className="relative mx-auto -mt-12 max-w-6xl px-4 pb-12 sm:px-8">{children}</div>
    </main>
  );
}

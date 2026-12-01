import type { ReactNode } from "react";

export function HotelSearchShell({ children, hasSearch = false }: { children: ReactNode; hasSearch?: boolean }) {
  return (
    <main>
      <header className="bg-teal-950 bg-[radial-gradient(ellipse_at_0%_10%,#146957,transparent_72%)] text-white">
        <div className={`mx-auto max-w-6xl px-4 sm:px-8 ${hasSearch ? "py-4 sm:py-5" : "pb-20 pt-10 sm:pb-24 sm:pt-16"}`}>
          <h1 id="hotel-search-heading" className={`font-bold leading-tight ${hasSearch ? "text-lg sm:text-xl" : "text-3xl sm:text-5xl"}`}>
            جست‌وجوی هتل
          </h1>
          {hasSearch ? null : <p className="mt-3 max-w-xl leading-8 text-teal-50 sm:mt-4 sm:text-lg">
            مقصد و تاریخ سفرتان را مشخص کنید تا هتل‌های مناسب اقامتتان را پیدا کنید.
          </p>}
        </div>
      </header>
      <div className={`relative mx-auto max-w-6xl px-4 sm:px-8 ${hasSearch ? "pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-12" : "-mt-12 pb-12"}`}>{children}</div>
    </main>
  );
}

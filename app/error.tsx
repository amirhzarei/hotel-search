"use client";

import type { ErrorInfo } from "next/error";
import { RetrySearchButton } from "@/features/hotel-search";

export default function HotelSearchError({ retry }: ErrorInfo) {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12 sm:px-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
        <div role="alert">
          <h1 className="text-2xl font-bold">صفحهٔ جست‌وجو بارگذاری نشد</h1>
          <p className="mb-5 mt-3 leading-7 text-slate-700">
            دوباره تلاش کنید. مشخصات جست‌وجو در آدرس صفحه حفظ شده‌اند.
          </p>
        </div>
        <RetrySearchButton retry={retry} />
      </div>
    </main>
  );
}

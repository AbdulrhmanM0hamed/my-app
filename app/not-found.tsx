import Link from "next/link";

import { Container } from "@/app/_components/storefront";

export default function NotFound() {
  return (
    <div className="pb-20 pt-20">
      <Container>
        <div className="mx-auto max-w-3xl rounded-[36px] border border-black/6 bg-white p-10 text-center shadow-sm">
          <p className="text-xs font-semibold tracking-[0.24em] text-[var(--brand-primary)]">
            404
          </p>
          <h1 className="mt-4 text-4xl font-bold text-slate-950">
            الصفحة غير موجودة
          </h1>
          <p className="mt-4 text-sm leading-8 text-slate-600">
            قد يكون الرابط غير صحيح، أو أن الصفحة لم تعد متاحة. يمكنك العودة إلى
            الصفحة الرئيسية أو تصفح المتجر مباشرة.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link
              href="/"
              className="rounded-full bg-[var(--brand-primary)] px-5 py-3 text-sm font-semibold text-white"
            >
              الرئيسية
            </Link>
            <Link
              href="/shop"
              className="rounded-full border border-black/10 px-5 py-3 text-sm font-semibold text-slate-700"
            >
              المتجر
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}

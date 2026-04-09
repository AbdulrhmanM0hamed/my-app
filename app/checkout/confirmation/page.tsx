import type { Metadata } from "next";
import Link from "next/link";

import { CheckIcon } from "@/app/_components/icons";
import { Container } from "@/app/_components/storefront";

export const metadata: Metadata = {
  title: "تأكيد الطلب",
};

export default function ConfirmationPage() {
  return (
    <div className="pb-20 pt-16">
      <Container>
        <section className="mx-auto max-w-3xl rounded-[36px] border border-black/6 bg-white p-10 text-center shadow-sm">
          <div className="mx-auto inline-flex rounded-full bg-emerald-50 p-5 text-emerald-600">
            <CheckIcon className="size-8" />
          </div>
          <h1 className="mt-6 text-4xl font-bold text-slate-950">تم تأكيد الطلب التجريبي</h1>
          <p className="mt-4 text-sm leading-8 text-slate-600">
            هذه الصفحة تمثل خطوة التأكيد النهائية في مسار الدفع، ويمكن ربطها لاحقًا
            باستجابة بوابة دفع أو بيانات طلبات فعلية دون تعديل الواجهة.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link
              href="/track-order"
              className="rounded-full bg-[var(--brand-primary)] px-5 py-3 text-sm font-semibold text-white"
            >
              تتبع الطلب
            </Link>
            <Link
              href="/shop"
              className="rounded-full border border-black/10 px-5 py-3 text-sm font-semibold text-slate-700"
            >
              متابعة التسوق
            </Link>
          </div>
        </section>
      </Container>
    </div>
  );
}

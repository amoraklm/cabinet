import { NextResponse } from "next/server";
import { db } from "@/db";
import { consultationRequests } from "@/db/schema";
import { validateConsultation, type ConsultationInput } from "@/lib/validation";

export const dynamic = "force-dynamic";

/**
 * ثبت درخواست مشاوره در PostgreSQL.
 * تنها در صورتی پاسخ موفق داده می‌شود که رکورد واقعاً ذخیره شده باشد.
 */
export async function POST(request: Request) {
  let payload: Partial<ConsultationInput>;

  try {
    payload = (await request.json()) as Partial<ConsultationInput>;
  } catch {
    return NextResponse.json(
      { ok: false, message: "قالب درخواست خوانده نشد. صفحه را دوباره بارگذاری کنید." },
      { status: 400 },
    );
  }

  const result = validateConsultation(payload);

  if (!result.ok) {
    return NextResponse.json(
      { ok: false, errors: result.errors, message: "لطفاً خطاهای فرم را بررسی کنید." },
      { status: 422 },
    );
  }

  try {
    const [row] = await db
      .insert(consultationRequests)
      .values({
        name: result.data.name,
        phone: result.data.phone,
        service: result.data.service,
        area: result.data.area || null,
        message: result.data.message || null,
        sourcePath: result.data.sourcePath || null,
      })
      .returning({ id: consultationRequests.id, createdAt: consultationRequests.createdAt });

    return NextResponse.json(
      {
        ok: true,
        reference: String(row.id).padStart(4, "0"),
        receivedAt: row.createdAt,
        message: "درخواست مشاوره در سیستم ثبت شد.",
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("[consultation] insert failed", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "ثبت درخواست در حال حاضر ممکن نشد. لطفاً دوباره تلاش کنید یا مستقیم با شمارهٔ ۰۹۱۲۵۵۱۹۲۵۴ تماس بگیرید.",
      },
      { status: 500 },
    );
  }
}

const persianDigits = "۰۱۲۳۴۵۶۷۸۹";
const arabicDigits = "٠١٢٣٤٥٦٧٨٩";

/** تبدیل ارقام فارسی/عربی به لاتین برای اعتبارسنجی و ذخیره‌سازی یکدست. */
export function normalizeDigits(value: string): string {
  return value.replace(/[۰-۹٠-٩]/g, (char) => {
    const p = persianDigits.indexOf(char);
    if (p > -1) return String(p);
    const a = arabicDigits.indexOf(char);
    return a > -1 ? String(a) : char;
  });
}

export function isValidIranMobile(value: string): boolean {
  const normalized = normalizeDigits(value).replace(/[\s()-]/g, "");
  return /^09\d{9}$/.test(normalized);
}

export type ConsultationInput = {
  name: string;
  phone: string;
  service: string;
  area: string;
  message: string;
  sourcePath: string;
  honeypot: string;
};

export type ValidationResult =
  | { ok: true; data: Omit<ConsultationInput, "honeypot"> }
  | { ok: false; errors: Record<string, string> };

const allowedServices = [
  "کابینت آشپزخانه",
  "کابینت MDF",
  "کابینت فلزی",
  "کمد دیواری",
  "میز و تجهیزات دکوراتیو",
  "نصب و تعمیر کابینت",
  "هنوز مشخص نیست",
];

export function validateConsultation(input: Partial<ConsultationInput>): ValidationResult {
  const errors: Record<string, string> = {};
  const name = (input.name ?? "").trim();
  const phone = normalizeDigits((input.phone ?? "").trim()).replace(/[\s()-]/g, "");
  const service = (input.service ?? "").trim();
  const area = (input.area ?? "").trim();
  const message = (input.message ?? "").trim();
  const sourcePath = (input.sourcePath ?? "").trim().slice(0, 180);
  const honeypot = (input.honeypot ?? "").trim();

  if (honeypot.length > 0) {
    return { ok: false, errors: { form: "ارسال نامعتبر است." } };
  }

  if (name.length < 2) {
    errors.name = "نام و نام خانوادگی را کامل بنویسید.";
  } else if (name.length > 80) {
    errors.name = "نام وارد‌شده بیش از حد طولانی است.";
  }

  if (!isValidIranMobile(phone)) {
    errors.phone = "شمارهٔ موبایل معتبر وارد کنید؛ مثال: ۰۹۱۲۵۵۱۹۲۵۴";
  }

  if (service && !allowedServices.includes(service)) {
    errors.service = "خدمت انتخاب‌شده معتبر نیست.";
  }

  if (area.length > 100) {
    errors.area = "محدودهٔ وارد‌شده بیش از حد طولانی است.";
  }

  if (message.length > 800) {
    errors.message = "توضیحات حداکثر ۸۰۰ نویسه باشد.";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      name,
      phone,
      service: service || "هنوز مشخص نیست",
      area,
      message,
      sourcePath,
    },
  };
}

export const serviceOptions = allowedServices;

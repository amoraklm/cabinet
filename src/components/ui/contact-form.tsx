"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { Icon } from "@/components/ui/icons";
import { site } from "@/lib/site";
import { isValidIranMobile, normalizeDigits, serviceOptions } from "@/lib/validation";

type Values = {
  name: string;
  phone: string;
  service: string;
  area: string;
  message: string;
  consent: boolean;
  honeypot: string;
};

type Status = "idle" | "submitting" | "success" | "error";

const initialValues: Values = {
  name: "",
  phone: "",
  service: "",
  area: "",
  message: "",
  consent: false,
  honeypot: "",
};

export function ContactForm() {
  const [values, setValues] = useState<Values>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const [reference, setReference] = useState<string | null>(null);

  const update = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const target = event.target;
    const value = target instanceof HTMLInputElement && target.type === "checkbox" ? target.checked : target.value;
    setValues((current) => ({ ...current, [target.name]: value }));
    setErrors((current) => {
      if (!current[target.name]) return current;
      const next = { ...current };
      delete next[target.name];
      return next;
    });
  };

  const validate = (): Record<string, string> => {
    const next: Record<string, string> = {};
    if (values.name.trim().length < 2) next.name = "نام و نام خانوادگی را کامل بنویسید.";
    if (!isValidIranMobile(values.phone)) next.phone = "شمارهٔ موبایل معتبر وارد کنید؛ مثال: ۰۹۱۲۵۵۱۹۲۵۴";
    if (values.message.length > 800) next.message = "توضیحات حداکثر ۸۰۰ نویسه باشد.";
    if (!values.consent) next.consent = "برای ثبت درخواست، تأیید تماس ضروری است.";
    return next;
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("error");
      setFeedback("لطفاً موارد مشخص‌شده را اصلاح کنید.");
      const firstKey = Object.keys(nextErrors)[0];
      document.getElementById(`consultation-${firstKey}`)?.focus();
      return;
    }

    setErrors({});
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          phone: values.phone,
          service: values.service,
          area: values.area,
          message: values.message,
          sourcePath: typeof window !== "undefined" ? window.location.pathname : "",
          honeypot: values.honeypot,
        }),
      });

      const payload = (await response.json()) as {
        ok: boolean;
        reference?: string;
        message?: string;
        errors?: Record<string, string>;
      };

      if (!response.ok || !payload.ok) {
        setStatus("error");
        setErrors(payload.errors ?? {});
        setFeedback(payload.message ?? "ثبت درخواست انجام نشد. لطفاً دوباره تلاش کنید.");
        return;
      }

      setStatus("success");
      setReference(payload.reference ?? null);
      setFeedback(payload.message ?? "درخواست شما ثبت شد.");
      setValues(initialValues);
    } catch {
      setStatus("error");
      setFeedback(
        "ارتباط با سرور برقرار نشد. اتصال اینترنت را بررسی کنید یا مستقیم با ما تماس بگیرید.",
      );
    }
  };

  if (status === "success") {
    return (
      <div className="border border-line-dark bg-paper p-6 sm:p-9">
        <div className="flex items-start gap-4">
          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center border border-bronze/40 bg-cream text-walnut">
            <Icon name="check" size={22} />
          </span>
          <div>
            <h3 className="text-[1.1rem] font-bold text-ink">درخواست شما در سیستم ثبت شد.</h3>
            <p className="mt-2 text-[0.88rem] leading-8 text-ink-2">
              درخواست شما واقعاً در سامانه ذخیره شد
              {reference ? (
                <>
                  {" "}
                  با کد پیگیری <span className="num font-bold text-walnut">{reference}</span>
                </>
              ) : null}
              . برای هماهنگی سریع‌تر می‌توانید همین حالا تماس بگیرید.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <a href={`tel:${site.phone.tel}`} className="btn btn-primary">
            <Icon name="phone" size={16} />
            <span className="num">{site.phone.display}</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setReference(null);
              setFeedback("");
            }}
            className="btn btn-outline"
          >
            ثبت درخواست دیگر
          </button>
        </div>
        <p className="mt-4 text-[0.72rem] leading-6 text-muted">
          صدور کد پیگیری به معنی ثبت درخواست در سامانه است؛ زمان پاسخ‌گویی تلفنی به ترتیب درخواست‌ها
          انجام می‌شود.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="border border-line-dark bg-paper p-5 sm:p-8">
      <div className="mb-6 flex items-center justify-between gap-4 border-b border-line pb-4">
        <div>
          <h3 className="text-[1.02rem] font-bold text-ink">فرم درخواست مشاوره</h3>
          <p className="mt-1 text-[0.76rem] text-muted">
            برای هماهنگی بازدید و برآورد اولیه؛ بدون تعهد.
          </p>
        </div>
        <Icon name="blueprint" size={26} className="shrink-0 text-bronze" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="consultation-name" className="field-label">
            نام و نام خانوادگی <span className="text-bronze">*</span>
          </label>
          <input
            id="consultation-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={update}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "consultation-name-error" : undefined}
            className="field-input"
            placeholder="مثال: سارا احمدی"
          />
          {errors.name ? (
            <span id="consultation-name-error" className="field-error">
              {errors.name}
            </span>
          ) : null}
        </div>

        <div>
          <label htmlFor="consultation-phone" className="field-label">
            شمارهٔ موبایل <span className="text-bronze">*</span>
          </label>
          <input
            id="consultation-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            dir="ltr"
            autoComplete="tel"
            value={values.phone}
            onChange={update}
            onBlur={() =>
              setValues((current) => ({ ...current, phone: normalizeDigits(current.phone) }))
            }
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "consultation-phone-error" : "consultation-phone-hint"}
            className="field-input text-left"
            placeholder="09125519254"
          />
          {errors.phone ? (
            <span id="consultation-phone-error" className="field-error">
              {errors.phone}
            </span>
          ) : (
            <span id="consultation-phone-hint" className="field-hint">
              می‌توانید شماره را با ارقام فارسی هم وارد کنید.
            </span>
          )}
        </div>

        <div>
          <label htmlFor="consultation-service" className="field-label">
            نوع خدمت
          </label>
          <select
            id="consultation-service"
            name="service"
            value={values.service}
            onChange={update}
            className="field-input"
          >
            <option value="">انتخاب کنید</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="consultation-area" className="field-label">
            محدودهٔ سکونت در قم
          </label>
          <input
            id="consultation-area"
            name="area"
            type="text"
            value={values.area}
            onChange={update}
            aria-invalid={Boolean(errors.area)}
            className="field-input"
            placeholder="مثال: بلوار امین"
          />
          {errors.area ? <span className="field-error">{errors.area}</span> : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="consultation-message" className="field-label">
            توضیح کوتاه دربارهٔ فضا و انتظار شما
          </label>
          <textarea
            id="consultation-message"
            name="message"
            value={values.message}
            onChange={update}
            aria-invalid={Boolean(errors.message)}
            className="field-input"
            maxLength={800}
            placeholder="مثال: آشپزخانه حدوداً ۱۲ متری، سبک مدرن، بازسازی کامل کابینت‌ها."
          />
          <div className="flex items-center justify-between gap-2">
            {errors.message ? <span className="field-error">{errors.message}</span> : <span />}
            <span className="mt-1 text-[0.68rem] text-muted num">{values.message.length} / 800</span>
          </div>
        </div>
      </div>

      {/* Honeypot — برای کاربران نامرئی است */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="consultation-company">نام شرکت</label>
        <input
          id="consultation-company"
          name="honeypot"
          tabIndex={-1}
          autoComplete="off"
          value={values.honeypot}
          onChange={update}
        />
      </div>

      <label htmlFor="consultation-consent" className="mt-5 flex items-start gap-3 text-[0.78rem] leading-6 text-ink-2">
        <input
          id="consultation-consent"
          name="consent"
          type="checkbox"
          checked={values.consent}
          onChange={update}
          aria-invalid={Boolean(errors.consent)}
          className="mt-1 h-4 w-4 shrink-0 accent-walnut"
        />
        <span>
          تأیید می‌کنم برای پیگیری این درخواست با شمارهٔ وارد‌شده تماس گرفته شود. اطلاعات فقط برای همین
          درخواست استفاده می‌شود.
        </span>
      </label>
      {errors.consent ? <span className="field-error">{errors.consent}</span> : null}

      {feedback && status === "error" ? (
        <div role="alert" className="mt-4 border border-[#c9a097] bg-[#fdf4f0] p-3 text-[0.8rem] leading-7 text-[#8c3120]">
          {feedback}
        </div>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" disabled={status === "submitting"} className="btn btn-primary sm:min-w-[13rem] disabled:opacity-70">
          {status === "submitting" ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-ivory/40 border-t-ivory" aria-hidden="true" />
              در حال ثبت درخواست…
            </>
          ) : (
            <>
              ثبت درخواست مشاوره
              <Icon name="arrowLeft" size={16} className="icon-nudge" />
            </>
          )}
        </button>
        <a href={`tel:${site.phone.tel}`} className="btn btn-outline">
          <Icon name="phone" size={16} className="text-bronze" />
          تماس مستقیم
        </a>
      </div>

      <p className="mt-4 border-t border-line pt-4 text-[0.72rem] leading-6 text-muted">
        این فرم اطلاعات را در سامانهٔ سایت ثبت می‌کند و پیام موفقیت تنها پس از ذخیرهٔ واقعی درخواست
        نمایش داده می‌شود. اگر ثبت انجام نشد، خطا به شما نشان داده خواهد شد.
      </p>
    </form>
  );
}

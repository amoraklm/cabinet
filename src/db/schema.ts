import { pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

/**
 * درخواست‌های مشاوره‌ای که از فرم سایت ثبت می‌شوند.
 * هیچ داده‌ای به‌صورت ساختگی ذخیره نمی‌شود؛ فقط ورودی واقعی کاربر.
 */
export const consultationRequests = pgTable("consultation_requests", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  service: varchar("service", { length: 120 }),
  area: varchar("area", { length: 120 }),
  message: text("message"),
  status: varchar("status", { length: 24 }).notNull().default("new"),
  sourcePath: varchar("source_path", { length: 200 }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type ConsultationRequest = typeof consultationRequests.$inferSelect;
export type NewConsultationRequest = typeof consultationRequests.$inferInsert;

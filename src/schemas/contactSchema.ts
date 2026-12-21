import { z } from "zod";

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập họ tên")
    .min(2, "Họ tên phải có ít nhất 2 ký tự")
    .max(100, "Họ tên không được vượt quá 100 ký tự"),

  email: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập email")
    .email("Email không đúng định dạng")
    .max(254, "Email quá dài"),

  message: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập nội dung")
    .min(10, "Nội dung phải có ít nhất 10 ký tự")
    .max(2000, "Nội dung không được vượt quá 2000 ký tự"),
});

export type ContactFormValues = z.infer<
  typeof contactSchema
>;
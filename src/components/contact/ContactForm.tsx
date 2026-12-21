import { LoaderCircle } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

import FormFieldWrapper from "@/components/common/FormFieldWrapper";

import { useContactForm } from "@/hooks/useContactForm";

import { cn } from "@/lib/utils";

function ContactForm() {
  const {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    watch,
  } = useContactForm();

  const message = watch("message");

  const inputClassName =
    "h-[45px] rounded-[3px] border-[#e5e5e5] " +
    "bg-white px-3 text-sm shadow-none " +
    "focus-visible:border-brand " +
    "focus-visible:ring-1 focus-visible:ring-brand/20";

  return (
    <section>
      {/* Tiêu đề */}
      <h2
        className="
          mb-3
          text-xl
          font-medium
          uppercase
          text-[#323c3f]
        "
      >
        Gửi thông tin
      </h2>

      <p className="mb-4 text-sm leading-6 text-[#42495b]">
        Hãy để lại thông tin và nội dung cần tư vấn.
        Chúng tôi sẽ phản hồi bạn trong thời gian sớm nhất.
      </p>

      {/* Form liên hệ */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5"
      >
        {/* Họ tên và Email */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-[30px]">
          <FormFieldWrapper
            label="Họ tên"
            htmlFor="fullName"
            required
            error={errors.fullName?.message}
          >
            <Input
              id="fullName"
              type="text"
              autoComplete="name"
              disabled={isSubmitting}
              aria-invalid={!!errors.fullName}
              aria-describedby={
                errors.fullName
                  ? "fullName-error"
                  : undefined
              }
              {...register("fullName")}
              className={cn(
                inputClassName,
                errors.fullName &&
                  "border-red-500 focus-visible:border-red-500"
              )}
            />
          </FormFieldWrapper>

          <FormFieldWrapper
            label="Email"
            htmlFor="email"
            required
            error={errors.email?.message}
          >
            <Input
              id="email"
              type="email"
              autoComplete="email"
              disabled={isSubmitting}
              aria-invalid={!!errors.email}
              aria-describedby={
                errors.email
                  ? "email-error"
                  : undefined
              }
              {...register("email")}
              className={cn(
                inputClassName,
                errors.email &&
                  "border-red-500 focus-visible:border-red-500"
              )}
            />
          </FormFieldWrapper>
        </div>

        {/* Nội dung */}
        <FormFieldWrapper
          label="Nội dung"
          htmlFor="message"
          required
          error={errors.message?.message}
        >
          <Textarea
            id="message"
            rows={5}
            maxLength={2000}
            disabled={isSubmitting}
            aria-invalid={!!errors.message}
            aria-describedby={
              errors.message
                ? "message-error"
                : undefined
            }
            {...register("message")}
            className={cn(
              "min-h-[140px] resize-y",
              "rounded-[3px] border-[#e5e5e5]",
              "bg-white px-3 py-3",
              "text-sm shadow-none",
              "focus-visible:border-brand",
              "focus-visible:ring-1",
              "focus-visible:ring-brand/20",

              errors.message &&
                "border-red-500 focus-visible:border-red-500"
            )}
          />

          <div className="text-right text-xs text-gray-400">
            {message.length}/2000
          </div>
        </FormFieldWrapper>

        {/* Nút gửi */}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="
            h-[42px]
            min-w-[150px]
            rounded-[3px]
            bg-brand
            px-6
            text-sm
            font-medium
            uppercase
            text-white
            transition-colors
            duration-300
            hover:bg-[#09674f]
          "
        >
          {isSubmitting ? (
            <>
              <LoaderCircle
                size={18}
                className="animate-spin"
              />

              Đang xử lý...
            </>
          ) : (
            "Gửi tin nhắn"
          )}
        </Button>

        <p className="text-xs text-gray-500">
          Bản demo chỉ kiểm tra dữ liệu, chưa gửi tin nhắn.
        </p>
      </form>
    </section>
  );
}

export default ContactForm;
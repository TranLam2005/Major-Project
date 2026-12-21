import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { toast } from "sonner";

import {
  contactSchema,
  type ContactFormValues,
} from "@/schemas/contactSchema";

import { contactService } from "@/services/contactService";

export function useContactForm() {
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),

    mode: "onTouched",

    defaultValues: {
      fullName: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = async (
    data: ContactFormValues
  ) => {
    try {
      const response =
        await contactService.sendContact(data);

      if (!response.success) {
        toast.error(response.message);
        return;
      }

      toast.info(response.message);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Đã xảy ra lỗi. Vui lòng thử lại."
      );
    }
  };

  return {
    register: form.register,

    handleSubmit: form.handleSubmit(onSubmit),

    errors: form.formState.errors,

    isSubmitting: form.formState.isSubmitting,

    reset: form.reset,

    watch: form.watch,
  };
}
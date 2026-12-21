import type {
  ContactFormValues,
} from "@/schemas/contactSchema";

interface ContactResponse {
  success: boolean;
  message: string;
}

export const contactService = {
  async sendContact(
    data: ContactFormValues
  ): Promise<ContactResponse> {
    // Giả lập thời gian xử lý
    await new Promise((resolve) => {
      setTimeout(resolve, 800);
    });

    if (!data.fullName || !data.email || !data.message) {
      throw new Error("Thông tin liên hệ không hợp lệ");
    }

    return {
      success: true,
      message: "Thông tin hợp lệ. Bản demo chưa gửi tin nhắn.",
    };
  },
};
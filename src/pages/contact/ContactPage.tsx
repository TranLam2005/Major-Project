import { useEffect } from "react";

import AppBreadcrumb from "@/components/common/AppBreadcrumb";

import ContactInfo from "@/components/contact/ContactInfo";
import ContactForm from "@/components/contact/ContactForm";
import ContactMap from "@/components/contact/ContactMap";

function ContactPage() {
  useEffect(() => {
    const previousTitle = document.title;

    document.title = "Liên hệ | Parfumerie.vn";

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <>
      {/* Breadcrumb */}
      <AppBreadcrumb
        items={[
          {
            label: "Liên hệ",
          },
        ]}
      />

      <div className="wrap">
        {/* Thông tin và form liên hệ */}
        <div
          className="
            mt-6
            grid
            grid-cols-1
            gap-8
            lg:grid-cols-12
            lg:gap-[30px]
            lg:px-[15px]
          "
        >
          {/* Cột trái */}
          <div className="lg:col-span-4">
            <ContactInfo />
          </div>

          {/* Cột phải */}
          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>

        {/* Google Maps */}
        <ContactMap />
      </div>
    </>
  );
}

export default ContactPage;
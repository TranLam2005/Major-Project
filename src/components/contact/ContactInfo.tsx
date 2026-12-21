import {
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import { CONTACT_INFO } from "@/constants/contact";

interface ContactItem {
  icon: LucideIcon;
  value: string;
  href: string;
  external?: boolean;
}

const contactItems: ContactItem[] = [
  {
    icon: MapPin,
    value: CONTACT_INFO.address,
    href: CONTACT_INFO.googleMaps,
    external: true,
  },

  {
    icon: Phone,
    value: CONTACT_INFO.phone,
    href: `tel:${CONTACT_INFO.phone}`,
  },

  {
    icon: Mail,
    value: CONTACT_INFO.email,
    href: `mailto:${CONTACT_INFO.email}`,
  },
];

function ContactInfo() {
  return (
    <section>
      <h1
        className="
          mb-5
          text-xl
          font-medium
          uppercase
          text-[#323c3f]
        "
      >
        Liên hệ
      </h1>

      <ul className="space-y-4">
        {contactItems.map((item) => {
          const Icon = item.icon;

          return (
            <li
              key={item.href}
              className="flex items-start gap-3"
            >
              <Icon
                size={18}
                strokeWidth={1.8}
                className="mt-1 shrink-0 text-brand"
              />

              <a
                href={item.href}
                target={
                  item.external ? "_blank" : undefined
                }
                rel={
                  item.external
                    ? "noopener noreferrer"
                    : undefined
                }
                className="
                  break-words
                  text-sm
                  leading-6
                  text-[#42495b]
                  transition-colors
                  hover:text-brand
                "
              >
                {item.value}
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default ContactInfo;
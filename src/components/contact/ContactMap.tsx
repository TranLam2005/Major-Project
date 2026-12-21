import { useState } from "react";

import { Skeleton } from "@/components/ui/skeleton";

import { CONTACT_INFO } from "@/constants/contact";

function ContactMap() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <section
      aria-label="Bản đồ cửa hàng"
      className="
        relative
        mt-[30px]
        h-[280px]
        w-full
        overflow-hidden
        bg-gray-100
        md:h-[350px]
      "
    >
      {!isLoaded && (
        <Skeleton className="absolute inset-0 size-full rounded-none" />
      )}

      <iframe
        title="Vị trí cửa hàng Parfumerie"
        src={CONTACT_INFO.mapEmbed}
        width="100%"
        height="100%"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        onLoad={() => setIsLoaded(true)}
        className="
          relative
          block
          size-full
          border-0
        "
      />
    </section>
  );
}

export default ContactMap;
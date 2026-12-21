import { contacts, footer } from "@/data";

import AppLink from "@/components/common/AppLink";

import { CONTACT_INFO } from "@/constants/contact";

export default function Footer() {
  return (
    <footer className="bg-brand text-white">
      <div className="wrap grid gap-6 md:grid-cols-2 lg:grid-cols-4 py-8">
        {footer.map((group) => (
          <section key={group.name}>
            <h3 className="font-bold mb-3 uppercase">{group.name}</h3>
            {group.links.length ? (
              <ul className="space-y-2">
                {group.links.map((item) => (
                  <li key={item.url}>
                    <AppLink
                      href={item.url}
                      className="transition-colors hover:text-yellow-300"
                    >
                      {item.name}
                    </AppLink>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex flex-wrap gap-2">
                {[
                  "VISA",
                  "Mastercard",
                  "JCB",
                  "Tiền mặt",
                  "VNPAY",
                  "MoMo",
                  "ZaloPay",
                  "NAPAS",
                ].map((name) => (
                  <span
                    className="text-xs bg-white text-brand px-2 py-2 rounded font-bold"
                    key={name}
                  >
                    {name}
                  </span>
                ))}
              </div>
            )}
          </section>
        ))}
        <section className="space-y-2 text-sm leading-6">
          <h3 className="mb-4 font-bold uppercase">
            Thông tin liên hệ
          </h3>

          <p>
            Địa chỉ: {CONTACT_INFO.address}
          </p>

          <p>
            Điện thoại:{" "}

            <a href={`tel:${CONTACT_INFO.phone}`}>
              {CONTACT_INFO.phone}
            </a>
          </p>

          <p>
            Email:{" "}

            <a href={`mailto:${CONTACT_INFO.email}`}>
              {CONTACT_INFO.email}
            </a>
          </p>
        </section>
      </div>
      <div className="bg-black/25 text-center py-3 text-xs">
        Parfumerie.vn | Bản demo giao diện React
      </div>
      <aside className="fixed z-20 right-2.5 bottom-[60px] grid gap-2.5">
        {contacts.map((c, i) => (
          <a key={c.url} href={c.url}>
            <img
              className={
                "size-10 rounded-full " + (i === 2 ? "bg-[#64bc46] p-1.5" : "")
              }
              src={c.image}
              alt={["Messenger", "Zalo", "Gọi điện"][i]}
            />
          </a>
        ))}
      </aside>
    </footer>
  );
}

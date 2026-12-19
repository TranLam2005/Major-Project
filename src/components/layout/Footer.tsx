import { contacts, footer } from "@/data";

export default function Footer() {
  return (
    <footer className="bg-brand text-white">
      <div className="wrap grid gap-6 md:grid-cols-2 lg:grid-cols-4 py-8">
        {footer.map((group) => (
          <section key={group.name}>
            <h3 className="font-bold mb-3 uppercase">{group.name}</h3>
            {group.links.length ? (
              <ul className="space-y-2">
                {group.links.map((a) => (
                  <li key={a.url}>
                    <a href={a.url}>{a.name}</a>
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
        <section className="md:col-span-2 leading-7">
          <h3 className="font-bold mb-2">THÔNG TIN LIÊN HỆ</h3>Hộ Kinh doanh
          PARFUMERIE
          <br />
          Số ĐKKD 41H8185878 cấp ngày 24/3/2022 tại UBND Quận 8, TPHCM
          <br />
          Địa chỉ: 1F Quốc lộ 50, P.5, Q.8, TPHCM
          <br />
          Điện thoại: <a href="tel:0888070308">0888070308</a>
          <br />
          Email: <a href="mailto:info@parfumerie.vn">info@parfumerie.vn</a>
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

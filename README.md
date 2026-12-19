# Trang chủ Parfumerie

React 19, TypeScript, Tailwind CSS 4, Vite 6. Dùng Node.js 22.12 trở lên và npm.

## Chạy trên máy

Mở terminal trong thư mục có package.json rồi chạy lần lượt

```sh
npm ci
npm run dev
```

Mở địa chỉ Local do Vite hiển thị. Để kiểm tra TypeScript và tạo bản tĩnh trong dist, chạy `npm run build`. Dùng `npm run preview` để xem bản đã build.

## shadcn/ui

Đã cấu hình shadcn/ui với Radix, style Nova và màu Neutral. Cấu hình nằm trong `components.json`, theme nằm trong `src/styles.css`. Alias `@/` trỏ đến `src/`.

Component `Button` đã có sẵn:

```tsx
import { Button } from "@/components/ui/button";

export function Example() {
  return <Button>Thêm vào giỏ hàng</Button>;
}
```

Thêm component khác bằng CLI:

```sh
npx shadcn@latest add input card dialog
```

Nếu PowerShell chặn script `npx.ps1`, dùng `npx.cmd` thay cho `npx`.

Tài liệu: [shadcn/ui cho Vite](https://ui.shadcn.com/docs/installation/vite).

## Thay đổi nội dung

- Sửa src/data/home.json để thay menu, banner, sản phẩm, tin tức, liên kết và thông tin hỗ trợ. Đặt ảnh trong public/images, dùng đường dẫn ./images/ten-anh.webp.
- Thêm một đối tượng vào categories gồm name, url, banner và products. Mỗi sản phẩm có name, url, image và price. Catalog tự tạo CategorySection, SearchBar tự cập nhật danh sách gợi ý.
- Carousel<T> dùng chung cho sản phẩm và bài viết. Truyền items, render, label và columns. Khi bổ sung bố cục, dùng tên lớp Tailwind đầy đủ để công cụ build nhận diện.
- ProductCard nhận product và onSelect. Catalog giữ sản phẩm đang chọn và dùng một QuickView cho mọi danh mục.
- Header ghép Navigation và SearchBar. Hero xử lý tự chuyển ảnh, vuốt và tạm dừng. Đổi màu chủ đạo tại --color-brand trong src/styles.css.

## Phạm vi

Bản mô phỏng trang chủ dựa trên https://parfumerie.vn/. Ảnh và thương hiệu thuộc chủ sở hữu tương ứng. Kiểm tra quyền sử dụng trước khi phát hành công khai. Giá và nội dung là dữ liệu tĩnh. Gợi ý tìm kiếm và xem nhanh hoạt động tại chỗ. Gửi tìm kiếm, mở tài khoản, giỏ hàng, sản phẩm hoặc bài viết sẽ dẫn đến trang gốc. Số lượng trên biểu tượng giỏ hàng là dữ liệu minh họa. Không có backend hoặc chức năng thanh toán.

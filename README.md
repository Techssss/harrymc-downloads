# HarryMC Downloads

Trang tải **một launcher dùng chung Cobblemon và Pixelmon**. Ba bản Windows, macOS, Android PE. HTML/CSS/JS tĩnh, GitHub Pages.

## Điền link tải

Mở [downloads.js](downloads.js), dán URL HTTPS của bộ cài chính thức vào `url` của nền tảng tương ứng. Ví dụ minh họa:

```js
windows: { url: "https://example.com/HarryMC.zip", version: "1.0.0", size: "80 MB" }
```

`version` và `size` tùy chọn. URL trống hoặc không hợp lệ sẽ hiển thị Sắp có. Dán link Discord vào `discord` nếu muốn hiển thị hỗ trợ.

Commit vào main, GitHub Pages tự cập nhật. Chỉ điền URL bộ cài đã xác minh (không phải link ZIP modpack hoặc APK unsigned). Không để token, access key hay URL ký tạm trong repo.

Xem local: mở index.html trực tiếp, không cần npm.
## Video hướng dẫn

Sửa trực tiếp downloads.js, điền videoUrl cho từng nền tảng (windows, macos, android). Chỉ dùng URL HTTPS. Để chuỗi rỗng "" nếu chưa có video: nút tự ẩn. Không cần sửa HTML.

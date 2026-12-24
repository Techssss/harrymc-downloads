# HarryMC Downloads

Trang tải tĩnh cho **Cobblemon** và **Pixelmon**, gồm Windows, macOS và Android PE. Không cần npm/build/backend.

## Điền các link tải game

1. Mở file [`downloads.js`](downloads.js).
2. Dán link HTTPS của file launcher đã phát hành vào `url` của từng game/nền tảng. Ví dụ minh họa:

```js
windows: {
  url: "https://example.com/harrymc/windows/HarryMC.zip",
  version: "1.0.0",
  size: "80 MB"
}
```

3. `version` / `size` là tùy chọn, có thể để rỗng. Nút tự đổi từ “Sắp có” sang “Tải xuống” khi URL HTTPS hợp lệ. Nếu dùng chung launcher, điền cùng URL cho cả hai game.
4. Dán URL Discord chính thức vào `discord` (không bắt buộc).
5. Commit/push lên `main`. GitHub Pages sẽ cập nhật nếu đã được bật.

**Không điền URL modpack vào nút tải launcher.** Modpack do launcher quản lý riêng. Chỉ dùng bộ cài đã được xác minh, không public bản QA/unsigned. Không đặt access key, token hoặc link ký tạm thời trong repo.

## Xem local

Mở `index.html` trực tiếp bằng trình duyệt. Không cần chạy localhost, cài thư viện hay mở dev server.

## GitHub Pages

Vào Settings > Pages > Deploy from a branch > main / (root), Save. GitHub Pages chỉ phục vụ HTML/CSS/JS và assets của trang. Bộ cài nằm trên CDN/host tải riêng.
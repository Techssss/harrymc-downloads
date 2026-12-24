// Chỉ cần dán URL HTTPS của bản phát hành đã xác minh vào url.
// Để url rỗng = nút "Sắp có" (không tạo link chết).
// version và size là thông tin tùy chọn; không điền nếu chưa xác minh.
// Cùng một launcher có thể dùng cùng một URL ở cả hai game.
window.HARRYMC_DOWNLOADS = {
  discord: "",
  cobblemon: {
    windows: { url: "", version: "", size: "" },
    macos:   { url: "", version: "", size: "" },
    android: { url: "", version: "", size: "" }
  },
  pixelmon: {
    windows: { url: "", version: "", size: "" },
    macos:   { url: "", version: "", size: "" },
    android: { url: "", version: "", size: "" }
  }
};
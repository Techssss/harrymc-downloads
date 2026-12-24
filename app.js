(function () {
  "use strict";
  const data = window.HARRYMC_DOWNLOADS || {};
  const platforms = [
    { id: "windows", name: "Windows", desc: "PC · x64", ext: ".EXE / .ZIP", icon: '<path d="M3 4.5 11 3v8H3zm10-1.9 8-1.6v10h-8zM3 13h8v8L3 19.5zm10 0h8v10l-8-1.6z" fill="currentColor" stroke="none"/>' },
    { id: "macos", name: "macOS", desc: "Mac · phiên bản đang chuẩn bị", ext: ".APP / .DMG", icon: '<path d="M17.7 12.2c0-2.2 1.6-3.1 1.7-3.2-1-1.5-2.5-1.7-3-1.7-1.3-.1-2.6.8-3.2.8-.7 0-1.7-.8-2.9-.8-1.6 0-3.1.9-3.9 2.3-1.7 2.9-.4 7.1 1.1 9.4.8 1.1 1.7 2.3 2.9 2.2 1.1 0 1.6-.7 3-.7s1.8.7 3 .7 2.1-1.1 2.9-2.2c.8-1.3 1.2-2.5 1.2-2.5-.1 0-2.8-1.1-2.8-4.3ZM15.5 5.8c.7-.9 1.1-2 .9-3.1-1 .1-2.2.7-2.9 1.5-.6.7-1.1 1.9-1 3 1.1.1 2.3-.6 3-1.4Z" fill="currentColor" stroke="none"/>' },
    { id: "android", name: "Android PE", desc: "Điện thoại · Android 10+ · ARM64", ext: ".APK", icon: '<path d="m7 7-2-3m12 3 2-3M3 18v-4a9 9 0 0 1 18 0v4H3Z" stroke-width="1.8" stroke-linecap="round"/><circle cx="8" cy="13" r="1" fill="currentColor" stroke="none"/><circle cx="16" cy="13" r="1" fill="currentColor" stroke="none"/>' }
  ];
  const svg = (inner, cls) => '<svg class="' + cls + '" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor">' + inner + '</svg>';
  function safeURL(value) {
    if (typeof value !== "string" || !value.trim()) return null;
    try {
      const u = new URL(value.trim());
      return u.protocol === "https:" && u.hostname && !u.username && !u.password ? u.href : null;
    } catch (_) { return null; }
  }
  function el(tag, cls, value) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (value) n.textContent = value;
    return n;
  }
  let ready = 0;
  for (const game of ["cobblemon", "pixelmon"]) {
    const list = document.getElementById(game + "-platforms");
    for (const p of platforms) {
      const item = (data[game] || {})[p.id] || {};
      const url = safeURL(item.url);
      const row = el("div", "platform-row");
      const icon = el("span", "platform-icon");
      icon.innerHTML = svg(p.icon, "os-icon");
      const details = el("div", "platform-info");
      details.append(el("h4", "", p.name));
      const subtitle = [p.id === "macos" && url ? "Máy Mac" : p.desc, item.version, item.size].filter(x => typeof x === "string" && x.trim()).join(" · ");
      details.append(el("p", "", subtitle));
      const ext = el("span", "extension", p.ext);
      let control;
      if (url) {
        ready++;
        control = el("a", "download-button ready");
        control.href = url;
        control.rel = "noopener noreferrer";
        control.setAttribute("aria-label", "Tải " + game + " cho " + p.name);
        control.textContent = "Tải xuống";
        control.insertAdjacentHTML("beforeend", svg('<path d="M12 3v12m-5-5 5 5 5-5M5 20h14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>', "download-icon"));
      } else {
        control = el("span", "download-button pending", "Sắp có");
        control.setAttribute("aria-label", p.name + ": chưa có bản tải");
        control.insertAdjacentHTML("beforeend", svg('<circle cx="12" cy="12" r="8" stroke-width="1.7"/><path d="M12 7v5l3 2" stroke-width="1.7" stroke-linecap="round"/>', "download-icon"));
      }
      row.append(icon, details, ext, control);
      list.append(row);
    }
  }
  const summary = document.getElementById("release-summary");
  if (ready) {
    summary.textContent = ready === 6 ? "Đã có bản tải" : ready + "/6 bản tải đã có";
    summary.classList.add("has-ready");
  }
  const discord = safeURL(data.discord);
  if (discord) for (const id of ["discord-link", "support-link"]) {
    const anchor = document.getElementById(id);
    anchor.href = discord;
    anchor.rel = "noopener noreferrer";
    anchor.target = "_blank";
    anchor.hidden = false;
  }
})();
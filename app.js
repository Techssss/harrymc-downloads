(function () {
  "use strict";
  const data = window.HARRYMC_DOWNLOADS || {};
  const platforms = [
    { id:"windows", name:"Windows", desc:"PC · 64-bit", ext:".EXE / .ZIP", icon:'<path d="M3 4.5 11 3v8H3zm10-1.9 8-1.6v10h-8zM3 13h8v8L3 19.5zm10 0h8v10l-8-1.6z" fill="currentColor" stroke="none"/>' },
    { id:"macos", name:"macOS", desc:"Máy Mac", ext:".APP / .DMG", icon:'<path d="M17.7 12.2c0-2.2 1.6-3.1 1.7-3.2-1-1.5-2.5-1.7-3-1.7-1.3-.1-2.6.8-3.2.8-.7 0-1.7-.8-2.9-.8-1.6 0-3.1.9-3.9 2.3-1.7 2.9-.4 7.1 1.1 9.4.8 1.1 1.7 2.3 2.9 2.2 1.1 0 1.6-.7 3-.7s1.8.7 3 .7 2.1-1.1 2.9-2.2c.8-1.3 1.2-2.5 1.2-2.5-.1 0-2.8-1.1-2.8-4.3ZM15.5 5.8c.7-.9 1.1-2 .9-3.1-1 .1-2.2.7-2.9 1.5-.6.7-1.1 1.9-1 3 1.1.1 2.3-.6 3-1.4Z" fill="currentColor" stroke="none"/>' },
    { id:"android", name:"Android", desc:"PE · Android 10+ · ARM64", ext:".APK", icon:'<path d="m7 7-2-3m12 3 2-3M3 18v-4a9 9 0 0 1 18 0v4H3Z" stroke-width="1.8" stroke-linecap="round"/><circle cx="8" cy="13" r="1" fill="currentColor" stroke="none"/><circle cx="16" cy="13" r="1" fill="currentColor" stroke="none"/>' }
  ];
  const svg=(s,c)=>'<svg class="'+c+'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor">'+s+'</svg>';
  const make=(t,c,v)=>{const e=document.createElement(t);if(c)e.className=c;if(v)e.textContent=v;return e;};
  function safeURL(value){if(typeof value!=="string"||!value.trim())return null;try{const u=new URL(value.trim());return u.protocol==="https:"&&u.hostname&&!u.username&&!u.password?u.href:null;}catch{return null;}}
  let ready=0;
  for(const p of platforms){
    const item=data[p.id]||{}; const url=safeURL(item.url); const card=make("article","platform-card");
    const icon=make("span","platform-icon");icon.innerHTML=svg(p.icon,"os-icon");
    const title=make("div","platform-title");title.append(make("h3","",p.name),make("p","",p.desc));
    const top=make("div","platform-top");top.append(icon,title);
    const meta=make("div","platform-meta");meta.append(make("span","extension",p.ext));
    const info=[item.version,item.size].filter(v=>typeof v==="string"&&v.trim()).join(" · ");
    if(info)meta.append(make("span","version",info));
    let ctl;
    if(url){ready++;ctl=make("a","download-button ready","Tải xuống");ctl.href=url;ctl.rel="noopener noreferrer";ctl.setAttribute("aria-label","Tải HarryMC cho "+p.name);ctl.insertAdjacentHTML("beforeend",svg('<path d="M12 3v12m-5-5 5 5 5-5M5 20h14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',"download-icon"));}
    else{ctl=make("span","download-button pending","Sắp có");ctl.setAttribute("aria-label",p.name+": chưa có bản tải");}
    card.append(top,meta,ctl);document.getElementById("platforms").append(card);
  }
  if(ready){const s=document.getElementById("release-summary");s.textContent=ready===3?"Đã có bản tải":ready+"/3 bản tải đã có";s.classList.add("has-ready");}
  const discord=safeURL(data.discord);
  if(discord)for(const id of ["discord-link","support-link"]){const a=document.getElementById(id);a.href=discord;a.rel="noopener noreferrer";a.target="_blank";a.hidden=false;}
})();
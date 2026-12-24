(function(){
"use strict";
const data=window.HARRYMC_DOWNLOADS||{};
function safeURL(value){if(typeof value!=="string"||!value.trim())return null;try{const u=new URL(value.trim());return u.protocol==="https:"&&u.hostname&&!u.username&&!u.password?u.href:null;}catch{return null;}}
let ready=0;
for(const card of document.querySelectorAll(".platform-card")){
 const id=card.dataset.platform;const item=data[id]||{};
 const video=card.querySelector(".video-guide");
 const videoURL=safeURL(item.videoUrl);
 if(video&&videoURL){video.href=videoURL;video.hidden=false;video.setAttribute("aria-label","Video hướng dẫn "+card.querySelector("h3").textContent);}
 const url=safeURL(item.url);
 const version=[item.version,item.size].filter(v=>typeof v==="string"&&v.trim()).join(" · ");
 card.querySelector(".version").textContent=version;
 if(!url)continue;
 ready++;
 const a=document.createElement("a");a.className="download-button ready";a.href=url;a.rel="noopener noreferrer";a.textContent="Tải xuống";
 a.setAttribute("aria-label","Tải HarryMC cho "+card.querySelector("h3").textContent);
 const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("aria-hidden","true");svg.setAttribute("fill","none");svg.setAttribute("stroke","currentColor");svg.setAttribute("width","17");svg.setAttribute("height","17");
 const path=document.createElementNS("http://www.w3.org/2000/svg","path");path.setAttribute("d","M12 3v12m-5-5 5 5 5-5M5 20h14");path.setAttribute("stroke-width","2");path.setAttribute("stroke-linecap","round");path.setAttribute("stroke-linejoin","round");svg.append(path);a.append(svg);
 card.querySelector(".pending").replaceWith(a);
}
if(ready){const status=document.getElementById("release-summary");status.textContent=ready===3?"Đã có bản tải":ready+"/3 bản tải đã có";status.classList.add("has-ready");}
const discord=safeURL(data.discord);
if(discord)for(const id of ["discord-link","support-link"]){const a=document.getElementById(id);a.href=discord;a.rel="noopener noreferrer";a.target="_blank";a.hidden=false;}
})();
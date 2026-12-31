(() => {
"use strict";
const OWNER="the-MrWar",REPO="files",ROOT="files";
const list=document.getElementById("files"),search=document.getElementById("search"),count=document.getElementById("count"),empty=document.getElementById("empty"),error=document.getElementById("error");
const body=document.body;body.classList.add("intro-finished");const languageToggle=document.getElementById("languageToggle"),languageLabel=document.getElementById("languageLabel");
let entries=[];
const raw=path=>`https://raw.githubusercontent.com/${OWNER}/${REPO}/main/${path}`;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function language(){return body.classList.contains("fa")?"fa":"en";}
function setLanguage(lang){
 const selected=lang==="fa"?"fa":"en";
 document.documentElement.lang=selected;document.documentElement.dir=selected==="fa"?"rtl":"ltr";body.classList.toggle("fa",selected==="fa");
 document.querySelectorAll("[data-en][data-fa]").forEach(el=>{el.textContent=el.dataset[selected];});
 search.placeholder=search.dataset[selected==="fa"?"placeholderFa":"placeholderEn"]|| (selected==="fa"?"جستجو بین فایل‌ها...":"Search files...");
 search.setAttribute("aria-label",search.placeholder);
 languageLabel.textContent=selected==="en"?"فارسی":"English";
 languageToggle.setAttribute("aria-label",selected==="en"?"Switch to Persian":"Switch to English");
 try{localStorage.setItem("mw-language",selected);}catch(e){}
 render();
}
let saved="en";try{saved=localStorage.getItem("mw-language")||"en";}catch(e){}
setLanguage(saved);
languageToggle.addEventListener("click",()=>setLanguage(language()==="fa"?"en":"fa"));
function render(){
 const lang=language(),q=search.value.trim().toLocaleLowerCase();
 const shown=entries.filter(x=>(x.title+" "+x.description+" "+x.category+" "+(x.title_en||"")+" "+(x.description_en||"")).toLocaleLowerCase().includes(q));
 count.textContent=lang==="fa"?shown.length+" فایل":shown.length+" FILES";
 empty.hidden=shown.length!==0;
 list.innerHTML=shown.map(x=>{
  const title=lang==="en"?(x.title_en||x.title):x.title;
  const description=lang==="en"?(x.description_en||x.description):x.description;
  const category=lang==="en"?(x.category_en||x.category||"FILE"):(x.category||"FILE");
  return `<article class="file-card"><img class="file-image" src="${esc(x.image)}" alt="" loading="lazy"><div class="file-info"><h2 class="file-title">${esc(title)}</h2><p class="file-description">${esc(description)}</p><div class="file-meta">${esc(category)} · ${esc(x.date||"")}</div></div>${x.download?`<a class="download" href="${esc(x.download)}" target="_blank" rel="noopener" download aria-label="${lang==="fa"?"دانلود":"Download"}"><svg viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M4 18v3h16v-3"/></svg></a>`:`<span class="download disabled" title="${lang==="fa"?"هنوز فایلی اضافه نشده":"No file uploaded yet"}"><svg viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M4 18v3h16v-3"/></svg></span>`}</article>`;
 }).join("");
}
async function load(){
 try{
  const response=await fetch(`https://api.github.com/repos/${OWNER}/${REPO}/contents/${ROOT}`);
  if(!response.ok)throw Error("GitHub API "+response.status);
  const dirs=await response.json();
  // Only the three current file folders are shown; legacy duplicate resource-pack folders are ignored.
  const folders=dirs.filter(x=>x.type==="dir"&&/^file-\d+$/.test(x.name));
  const data=await Promise.all(folders.map(async d=>{
   try{const res=await fetch(raw(`${ROOT}/${d.name}/info.json`));if(!res.ok)return null;const info=await res.json();
    return {...info,image:raw(`${ROOT}/${d.name}/${info.image||"image.svg"}`),download:info.file?raw(`${ROOT}/${d.name}/${info.file}`):null};
   }catch(e){return null;}
  }));
  entries=data.filter(Boolean).sort((a,b)=>(b.date||"").localeCompare(a.date||""));render();
 }catch(e){list.innerHTML="";error.hidden=false;count.textContent=language()==="fa"?"خطا":"ERROR";}
}
search.addEventListener("input",render);
document.addEventListener("keydown",e=>{if(e.key==="/"&&document.activeElement!==search){e.preventDefault();search.focus();}});
document.getElementById("year").textContent=String(new Date().getFullYear());
const progress=document.getElementById("scrollProgress"),header=document.getElementById("siteHeader");
function updateScroll(){const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?window.scrollY/max*100:0)+"%";header.classList.toggle("scrolled",window.scrollY>24);}
window.addEventListener("scroll",updateScroll,{passive:true});updateScroll();
const particles=document.getElementById("ambientParticles");
if(particles&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){for(let i=0;i<17;i++){const p=document.createElement("span");p.style.setProperty("--x",(4+Math.random()*92)+"%");p.style.setProperty("--y",(8+Math.random()*84)+"%");p.style.setProperty("--delay",(-Math.random()*16)+"s");p.style.setProperty("--duration",(12+Math.random()*13)+"s");particles.appendChild(p);}}
load();
})();
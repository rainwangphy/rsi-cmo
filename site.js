// Shared by every page, loaded in <head>: language, the one navigation bar, small helpers.
const T=(zh,en)=>`<t-zh>${zh}</t-zh><t-en>${en}</t-en>`;   // both languages go into the page; the <html> class shows one
const isEn=()=>document.documentElement.classList.contains("en");
function setLang(en,save){
 document.documentElement.classList.toggle("en",en);
 document.documentElement.lang=en?"en":"zh-CN";
 if(save)try{localStorage.setItem("lang",en?"en":"zh")}catch{}
 dispatchEvent(new Event("lang"));
}
{ // ?lang= first, then the last choice, then the browser's language
 let l=new URLSearchParams(location.search).get("lang");
 try{l=l||localStorage.getItem("lang")}catch{}
 setLang(l?l==="en":!/^zh/i.test(navigator.language||""));
}
function siteNav(page){
 const home=page==="home"?"":"./";
 const links=[["#project","原理","Method"],["#video","教程","Tutorials"],["#result","成绩","Results"],["#history","复盘","Replays"]];
 document.write(`<nav class="dark"><div class="wrap"><a class="brand" href="${home||"#top"}">RSI-CMO</a><div class="links">`+
  links.map(([h,zh,en])=>`<a href="${home+h}">${T(zh,en)}</a>`).join("")+
  `<a href="live.html" id="navlive"${page==="live"?' aria-current="page"':""}>${T("直播","Live")}</a>`+
  `<a class="ext" href="https://github.com/rainwangphy/rsi-cmo">GitHub</a></div>`+
  `<button class="lang" type="button">${T("English","中文")}</button></div></nav>`);
 document.querySelector(".lang").onclick=()=>{
  setLang(!isEn(),true);
  history.replaceState(null,"",location.pathname+location.hash);
 };
}

/* تم روشن/تاریک با ذخیره انتخاب کاربر */
(function(){
  const key="nail-shop-theme";
  let theme="light";
  try{theme=localStorage.getItem(key)||"light";}catch(e){}
  document.documentElement.dataset.theme=theme;
  function paint(){document.querySelectorAll("[data-theme-toggle]").forEach(btn=>{btn.textContent=document.documentElement.dataset.theme==="dark"?"☀":"☾";btn.setAttribute("aria-label",document.documentElement.dataset.theme==="dark"?"فعال‌کردن حالت روشن":"فعال‌کردن حالت تاریک");btn.title=btn.getAttribute("aria-label")})}
  document.addEventListener("DOMContentLoaded",()=>{paint();document.querySelectorAll("[data-theme-toggle]").forEach(btn=>btn.addEventListener("click",()=>{const next=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=next;try{localStorage.setItem(key,next)}catch(e){}paint()}))});
})();

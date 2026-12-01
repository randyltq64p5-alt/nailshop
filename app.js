(function(){
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const grid=$("#product-grid"),cartKey="goli-studio-cart-v1";
  let products=[],domain="nails",category="همه",query="",sort="featured",cart=loadCart(),toastTimer,activeProduct=null,activeImages=[],imageIndex=0,touchStartX=0;
  function loadCart(){try{return JSON.parse(localStorage.getItem(cartKey)||"[]")}catch{return[]}}
  function saveCart(){localStorage.setItem(cartKey,JSON.stringify(cart));renderCart()}
  function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2600)}
  function safe(text){return String(text??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
  function currentPrice(p){return Number(p.sale_price)>0&&Number(p.sale_price)<Number(p.price)?Number(p.sale_price):Number(p.price)}
  function renderCategoryFilters(){
    const items=domain==="all"?["همه",...new Set(Object.values(NailStore.categories).flatMap(x=>x.items))]:["همه",...(NailStore.categories[domain]?.items||[])];
    if(!items.includes(category))category="همه";
    $("#filter-chips").innerHTML=items.map((name,i)=>`<button class="chip ${name===category?"active":""}" type="button" data-category="${safe(name)}">${name==="همه"?"همه":safe(name)}</button>`).join("");
    $$("#domain-tabs .domain-tab").forEach(b=>{b.classList.toggle("active",b.dataset.domain===domain);b.setAttribute("aria-selected",String(b.dataset.domain===domain))});
  }
  function renderProducts(){
    let list=products.filter(p=>(domain==="all"||((p.group||"nails")===domain))&&(category==="همه"||p.category===category)&&(`${p.name} ${p.category} ${p.description||""}`).toLowerCase().includes(query.toLowerCase()));
    if(sort==="newest")list=list.slice().reverse();if(sort==="price-asc")list.sort((a,b)=>currentPrice(a)-currentPrice(b));if(sort==="price-desc")list.sort((a,b)=>currentPrice(b)-currentPrice(a));if(sort==="featured")list.sort((a,b)=>Number(!!b.featured)-Number(!!a.featured));
    $("#product-total").textContent=`${new Intl.NumberFormat("fa-IR").format(list.length)} محصول`;
    if(!list.length){grid.innerHTML='<div class="empty-state">محصولی با این مشخصات پیدا نشد. عبارت جستجو یا فیلتر را تغییر بده.</div>';return}
    grid.innerHTML=list.map(p=>{const price=currentPrice(p),discount=price<Number(p.price)?Math.round((1-price/Number(p.price))*100):0,images=NailStore.images(p);return `<article class="product-card" data-detail="${safe(p.id)}" tabindex="0" role="button" aria-label="مشاهده جزئیات ${safe(p.name)}">
      <div class="product-image">${discount?`<span class="discount-badge">${new Intl.NumberFormat("fa-IR").format(discount)}٪ تخفیف</span>`:""}<img loading="lazy" src="${safe(images[0])}" alt="${safe(p.name)}" onerror="this.src='assets/images/product-default.svg'"><span class="image-count">${images.length>1?`▧ ${images.length} تصویر`:"مشاهده محصول"}</span></div>
      <div class="product-info"><span class="product-category">${safe(p.category||"محصول")}</span><h3>${safe(p.name)}</h3><div class="product-rating">★ ${safe(p.rating||"۵")} <span>رضایت مشتریان</span></div>
      <div class="product-price-row"><div class="price-wrap"><strong class="price-current">${NailStore.formatPrice(price)}</strong>${discount?`<del class="price-old">${NailStore.formatPrice(p.price)}</del>`:""}</div>${Number(p.stock)>0?`<button class="add-cart" data-add="${safe(p.id)}" aria-label="افزودن به سبد خرید">＋</button>`:'<span class="out-of-stock">ناموجود</span>'}</div></div></article>`}).join("");
  }
  function openDetails(id){const p=products.find(x=>String(x.id)===String(id));if(!p)return;activeProduct=p;activeImages=NailStore.images(p);imageIndex=0;$("#detail-category").textContent=p.category||"محصول";$("#detail-title").textContent=p.name;$("#detail-description").textContent=p.description||"برای این محصول هنوز توضیحاتی ثبت نشده است.";$("#detail-price").textContent=NailStore.formatPrice(currentPrice(p));$("#detail-stock").textContent=Number(p.stock)>0?`موجود در انبار: ${new Intl.NumberFormat("fa-IR").format(p.stock)} عدد`:"در حال حاضر ناموجود";$("#detail-add").disabled=Number(p.stock)<1;$("#detail-add").textContent=Number(p.stock)>0?"افزودن به سبد خرید":"ناموجود";paintGallery();$("#product-modal").classList.add("open");$("#detail-backdrop").classList.add("open");$("#product-modal").setAttribute("aria-hidden","false");document.body.classList.add("modal-open")}
  function closeDetails(){$("#product-modal").classList.remove("open");$("#detail-backdrop").classList.remove("open");$("#product-modal").setAttribute("aria-hidden","true");document.body.classList.remove("modal-open");activeProduct=null}
  function paintGallery(){$("#detail-image").src=activeImages[imageIndex]||"assets/images/product-default.svg";$("#detail-image").alt=activeProduct?.name||"تصویر محصول";$("#gallery-dots").innerHTML=activeImages.map((_,i)=>`<button class="gallery-dot ${i===imageIndex?"active":""}" data-image-index="${i}" aria-label="نمایش تصویر ${i+1}"></button>`).join("");const multi=activeImages.length>1;$("#gallery-prev").hidden=!multi;$("#gallery-next").hidden=!multi;$("#gallery-dots").hidden=!multi}
  function moveImage(step){if(activeImages.length<2)return;imageIndex=(imageIndex+step+activeImages.length)%activeImages.length;paintGallery()}
  function addToCart(id){const p=products.find(x=>String(x.id)===String(id));if(!p||Number(p.stock)<1)return;const row=cart.find(x=>String(x.id)===String(id));if(row){if(row.qty>=Number(p.stock)){toast("تعداد انتخابی بیشتر از موجودی محصول است.");return}row.qty++}else cart.push({id:p.id,qty:1});saveCart();toast("محصول به سبد خرید اضافه شد.")}
  function renderCart(){
    const count=cart.reduce((s,x)=>s+x.qty,0);$("#cart-count").textContent=new Intl.NumberFormat("fa-IR").format(count);
    const items=cart.map(row=>{const p=products.find(x=>String(x.id)===String(row.id));return p?{...p,qty:row.qty}:null}).filter(Boolean);
    cart=items.map(p=>({id:p.id,qty:Math.min(p.qty,Math.max(1,Number(p.stock)||1))}));localStorage.setItem(cartKey,JSON.stringify(cart));
    $("#cart-items").innerHTML=items.length?items.map(p=>`<div class="cart-item"><img src="${safe(NailStore.image(p))}" alt=""><div><h4>${safe(p.name)}</h4><small>${NailStore.formatPrice(currentPrice(p))}</small><div class="qty-control"><button data-qty="-1" data-id="${safe(p.id)}">−</button><span>${new Intl.NumberFormat("fa-IR").format(p.qty)}</span><button data-qty="1" data-id="${safe(p.id)}">＋</button></div></div><button class="remove-item" data-remove="${safe(p.id)}" aria-label="حذف">×</button></div>`).join(""):'<div class="empty-cart">سبد خریدت هنوز خالیه <span>♡</span></div>';
    const total=items.reduce((s,p)=>s+currentPrice(p)*p.qty,0);$("#cart-total").textContent=NailStore.formatPrice(total);$("#checkout-button").disabled=!items.length;$("#checkout-button").style.opacity=items.length?"1":".5";
  }
  function openCart(){$("#overlay").classList.add("open");$("#cart-drawer").classList.add("open")}
  function closeCart(){$("#overlay").classList.remove("open");$("#cart-drawer").classList.remove("open")}
  function checkout(){
    const items=cart.map(row=>{const p=products.find(x=>String(x.id)===String(row.id));return p?{...p,qty:row.qty}:null}).filter(Boolean);if(!items.length){toast("سبد خرید خالی است.");return}
    const total=items.reduce((s,p)=>s+currentPrice(p)*p.qty,0),lines=items.map((p,i)=>`${i+1}. ${p.name}\n   کد محصول: ${p.sku||p.id}\n   تعداد: ${p.qty}\n   قیمت واحد: ${NailStore.formatPrice(currentPrice(p))}\n   جمع: ${NailStore.formatPrice(currentPrice(p)*p.qty)}`),message=`سلام، برای ثبت سفارش از GOLI STUDIO پیام می‌دهم.\n\n${lines.join("\n\n")}\n\nمبلغ کل: ${NailStore.formatPrice(total)}\n\nلطفاً برای تکمیل سفارش راهنمایی‌ام کنید.`;
    const destination=window.open("https://sapp.ir/Nila_ad","_blank");if(destination)destination.opener=null;
    if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(message).then(()=>toast("متن سفارش کپی شد؛ آن را در صفحه سروش پلاس وارد کن.")).catch(()=>toast("صفحه سروش پلاس باز شد؛ متن سفارش را وارد کن."));else toast("صفحه سروش پلاس باز شد؛ جزئیات سفارش را از سبد خرید وارد کن.");
  }
  grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b){e.stopPropagation();addToCart(b.dataset.add);return}const card=e.target.closest("[data-detail]");if(card)openDetails(card.dataset.detail)});
  grid.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-detail]")){e.preventDefault();openDetails(e.target.dataset.detail)}});
  $("#detail-close").addEventListener("click",closeDetails);$("#detail-backdrop").addEventListener("click",closeDetails);$("#gallery-prev").addEventListener("click",()=>moveImage(-1));$("#gallery-next").addEventListener("click",()=>moveImage(1));$("#gallery-dots").addEventListener("click",e=>{const b=e.target.closest("[data-image-index]");if(b){imageIndex=Number(b.dataset.imageIndex);paintGallery()}});$("#detail-add").addEventListener("click",()=>{if(activeProduct){addToCart(activeProduct.id);closeDetails()}});
  $("#detail-gallery").addEventListener("touchstart",e=>{touchStartX=e.changedTouches[0].screenX},{passive:true});$("#detail-gallery").addEventListener("touchend",e=>{const dx=e.changedTouches[0].screenX-touchStartX;if(Math.abs(dx)>35)moveImage(dx<0?1:-1)},{passive:true});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeDetails();closeCart()}if($("#product-modal").classList.contains("open")&&e.key==="ArrowLeft")moveImage(1);if($("#product-modal").classList.contains("open")&&e.key==="ArrowRight")moveImage(-1)});
  $("#cart-items").addEventListener("click",e=>{const q=e.target.closest("[data-qty]"),r=e.target.closest("[data-remove]");if(r){cart=cart.filter(x=>String(x.id)!==r.dataset.remove);saveCart()}if(q){const row=cart.find(x=>String(x.id)===q.dataset.id);if(row){row.qty+=Number(q.dataset.qty);if(row.qty<1)cart=cart.filter(x=>x!==row);saveCart()}}});
  $("#cart-open").addEventListener("click",openCart);$("#cart-close").addEventListener("click",closeCart);$("#overlay").addEventListener("click",closeCart);$("#checkout-button").addEventListener("click",checkout);
  $("#search-form").addEventListener("submit",e=>{e.preventDefault();query=$("#search-input").value.trim();renderProducts();$("#products").scrollIntoView({behavior:"smooth"})});$("#search-input").addEventListener("input",e=>{query=e.target.value.trim();renderProducts()});$("#sort-select").addEventListener("change",e=>{sort=e.target.value;renderProducts()});
  $("#filter-chips").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;category=b.dataset.category;$(".chip.active")?.classList.remove("active");b.classList.add("active");renderProducts()});
  $("#domain-tabs").addEventListener("click",e=>{const b=e.target.closest("[data-domain]");if(!b)return;domain=b.dataset.domain;category="همه";renderCategoryFilters();renderProducts()});
  $$(".nav-inner [data-domain]").forEach(a=>a.addEventListener("click",()=>{domain=a.dataset.domain;category="همه";renderCategoryFilters();renderProducts()}));
  $$(".category-card").forEach(b=>b.addEventListener("click",()=>{category=b.dataset.category;$(".chip.active")?.classList.remove("active");$(".chip[data-category=\""+category+"\"]")?.classList.add("active");renderProducts();$("#products").scrollIntoView({behavior:"smooth"})}));
  $$(".nav-inner [data-filter]").forEach(a=>a.addEventListener("click",()=>{category=a.dataset.filter;$(".chip.active")?.classList.remove("active");$(".chip[data-category=\""+category+"\"]")?.classList.add("active");setTimeout(renderProducts,0)}));
  function init(){products=NailStore.demo;renderCategoryFilters();renderProducts();renderCart()}init();
})();

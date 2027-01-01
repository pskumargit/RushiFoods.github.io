(() => {
  const $ = (s) => document.querySelector(s);
  const config = window.RUSHI_CONFIG || {};
  const translations = {
    en:{shop:"Shop",ourStory:"Our story",contact:"Contact",heroEyebrow:"A LITTLE TASTE OF HOME",heroTitle:'Traditional flavours.<br><em>Made with care.</em>',heroDescription:"Explore our range of masala powders, sweets and family favourites.",exploreProducts:"Explore products",carefullyMade:"Carefully made",familyBusiness:"Family business",orderOnWhatsapp:"Order on WhatsApp",ourCollection:"OUR COLLECTION",shopFavourites:"Shop our favourites",catalogueIntro:"A small selection of traditional favourites.",searchPlaceholder:"Search products...",fromOurFamily:"FROM OUR FAMILY TO YOURS",storyTitle:"Good food brings everyone together.",storyText:"Rushi Foods is a family business sharing the flavours we love. Browse our products and message us directly to place an order.",haveAQuestion:"HAVE A QUESTION?",talkToUs:"We'd love to hear from you.",yourSelection:"YOUR SELECTION",yourCart:"Your cart",subtotal:"Subtotal",deliveryNote:"Delivery charges and final availability will be confirmed on WhatsApp.",continueOrder:"Continue to order",almostThere:"ALMOST THERE",deliveryDetails:"Your details",fullName:"Name",mobileNumber:"Mobile number",deliveryAddress:"Delivery address / area",orderNotes:"Notes (optional)",orderSubtotal:"Order subtotal",whatsappDisclosure:"WhatsApp will open with your order details. Please press Send in WhatsApp to submit your order.",sendWhatsApp:"Send order on WhatsApp",footerNote:"Made with care. Shared with love.",all:"All",masala:"Masala powders",sweets:"Sweets",snacks:"Snacks",add:"Add to cart",added:"Added to cart",empty:"Your cart is empty.",remove:"Remove",noResults:"No products found.",choose:"Choose pack size",invalidPhone:"The business WhatsApp number has not been configured yet. Please contact the business directly.",invalidCart:"Your cart is empty.",currency:"₹"},
    ta:{shop:"பொருட்கள்",ourStory:"எங்களைப் பற்றி",contact:"தொடர்பு",heroEyebrow:"வீட்டின் சுவை",heroTitle:'பாரம்பரிய சுவைகள்.<br><em>அக்கறையுடன் தயாரிப்பு.</em>',heroDescription:"மசாலா பொடிகள், இனிப்புகள் மற்றும் குடும்பத்தின் விருப்பமான உணவுகளைப் பாருங்கள்.",exploreProducts:"பொருட்களைப் பாருங்கள்",carefullyMade:"அக்கறையுடன் தயாரிப்பு",familyBusiness:"குடும்பத் தொழில்",orderOnWhatsapp:"WhatsApp-ல் ஆர்டர்",ourCollection:"எங்கள் தயாரிப்புகள்",shopFavourites:"எங்கள் விருப்பமானவை",catalogueIntro:"பாரம்பரிய சுவைகளின் சிறிய தொகுப்பு.",searchPlaceholder:"பொருட்களைத் தேடுங்கள்...",fromOurFamily:"எங்கள் குடும்பத்திலிருந்து உங்களுக்கு",storyTitle:"நல்ல உணவு அனைவரையும் ஒன்றிணைக்கிறது.",storyText:"ருஷி ஃபுட்ஸ் எங்கள் குடும்பம் விரும்பும் சுவைகளை உங்களுடன் பகிரும் சிறு குடும்பத் தொழில். பொருட்களைப் பார்த்து WhatsApp மூலம் ஆர்டர் செய்யுங்கள்.",haveAQuestion:"கேள்விகள் உள்ளதா?",talkToUs:"எங்களுடன் பேசுங்கள்.",yourSelection:"உங்கள் தேர்வு",yourCart:"உங்கள் கூடை",subtotal:"மொத்தம்",deliveryNote:"டெலிவரி கட்டணம் மற்றும் இருப்பு WhatsApp-ல் உறுதி செய்யப்படும்.",continueOrder:"ஆர்டரைத் தொடரவும்",almostThere:"இன்னும் கொஞ்சம்",deliveryDetails:"உங்கள் விவரங்கள்",fullName:"பெயர்",mobileNumber:"கைபேசி எண்",deliveryAddress:"முகவரி / பகுதி",orderNotes:"குறிப்புகள் (விருப்பம்)",orderSubtotal:"ஆர்டர் தொகை",whatsappDisclosure:"ஆர்டர் விவரங்களுடன் WhatsApp திறக்கும். ஆர்டரை அனுப்ப WhatsApp-ல் Send அழுத்தவும்.",sendWhatsApp:"WhatsApp-ல் ஆர்டர் அனுப்பவும்",footerNote:"அக்கறையுடன் தயாரித்து அன்புடன் பகிர்கிறோம்.",all:"அனைத்தும்",masala:"மசாலா பொடிகள்",sweets:"இனிப்புகள்",snacks:"சிற்றுண்டிகள்",add:"கூடையில் சேர்க்க",added:"கூடையில் சேர்க்கப்பட்டது",empty:"உங்கள் கூடை காலியாக உள்ளது.",remove:"நீக்கு",noResults:"பொருட்கள் எதுவும் இல்லை.",choose:"அளவைத் தேர்வு செய்யவும்",invalidPhone:"வணிக WhatsApp எண்ணை இன்னும் அமைக்கவில்லை. வணிகத்தை நேரடியாகத் தொடர்பு கொள்ளவும்.",invalidCart:"கூடை காலியாக உள்ளது.",currency:"₹"}
  };
  const pageTranslations = {
    en:{home:"Home",shop:"Products",ourStory:"About Us",heroTagline:"Traditional Taste, Made with Care",heroDescription:"Homemade Masalas, Traditional Sweets and More...",exploreProducts:"Explore Our Products",ourProducts:"Our Products",masala:"Masala Powders",moringa:"Moringa Powder",otherProducts:"Other Products",whatsappOpenError:"WhatsApp could not be opened. Please allow pop-ups and try again."},
    ta:{home:"முகப்பு",shop:"பொருட்கள்",ourStory:"எங்களைப் பற்றி",heroTagline:"பாரம்பரிய சுவை, அக்கறையுடன்",heroDescription:"வீட்டில் தயாரித்த மசாலா பொடிகள், பாரம்பரிய இனிப்புகள் மற்றும் பல...",exploreProducts:"எங்கள் தயாரிப்புகளைப் பாருங்கள்",ourProducts:"எங்கள் தயாரிப்புகள்",moringa:"முருங்கை பொடி",otherProducts:"மற்ற தயாரிப்புகள்",whatsappOpenError:"WhatsApp-ஐ திறக்க முடியவில்லை. பாப்-அப்களை அனுமதித்து மீண்டும் முயற்சிக்கவும்."}
  };
  let lang = localStorage.getItem("rushi-language") || "en";
  let products = [], category = "all", productFilter = null, cart = JSON.parse(localStorage.getItem("rushi-cart") || "[]");
  const money = n => "₹" + Number(n).toLocaleString("en-IN");
  const tr = k => (pageTranslations[lang] && pageTranslations[lang][k]) || (translations[lang] && translations[lang][k]) || translations.en[k] || k;
  const localized = obj => typeof obj === "string" ? obj : (obj?.[lang] || obj?.en || "");
  function setText(){
    document.documentElement.lang=lang;
    document.querySelectorAll("[data-i18n]").forEach(el => { const val=tr(el.dataset.i18n); if(val.includes("<br>")) el.innerHTML=val; else el.textContent=val; });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>el.placeholder=tr(el.dataset.i18nPlaceholder));
    $("#languageEnglish").classList.toggle("active",lang==="en");
    $("#languageToggle").classList.toggle("active",lang==="ta");
    $("#languageEnglish").setAttribute("aria-pressed",String(lang==="en"));
    $("#languageToggle").setAttribute("aria-pressed",String(lang==="ta"));
    renderCategories(); renderProducts(); renderCart();
  }
  function saveCart(){localStorage.setItem("rushi-cart",JSON.stringify(cart));renderCart();}
  function renderCategories(){
    const cats=["all","masala","sweets","snacks"];
    $("#categoryTabs").innerHTML=cats.map(c=>`<button type="button" class="${category===c?"active":""}" data-category="${c}">${tr(c)}</button>`).join("");
    $("#categoryTabs").querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{category=b.dataset.category;productFilter=null;renderCategories();renderProducts();}));
  }
  function renderProducts(){
    const q=$("#searchInput").value.trim().toLowerCase();
    const shown=products.filter(p=>p.active && (!productFilter||p.id===productFilter) && (category==="all"||p.category===category) && (localized(p.name).toLowerCase().includes(q)||localized(p.description).toLowerCase().includes(q)));
    $("#productGrid").innerHTML=shown.length?shown.map(p=>`<article class="product-card">
      <img class="product-image" src="${escapeAttr(p.image)}" alt="${escapeAttr(localized(p.name))}" loading="lazy">
      <div class="product-info"><span class="product-category">${tr(p.category)}</span><h3>${escapeHtml(localized(p.name))}</h3><p>${escapeHtml(localized(p.description))}</p>
      <div class="product-actions"><select aria-label="${escapeAttr(tr("choose"))}" id="variant-${escapeAttr(p.id)}">${p.variants.map(v=>`<option value="${escapeAttr(v.id)}">${escapeHtml(localized(v.label))} · ${money(v.price)}</option>`).join("")}</select><button class="add-button" data-add="${escapeAttr(p.id)}">${tr("add")}</button></div></div></article>`).join(""):`<p class="no-results">${tr("noResults")}</p>`;
    $("#productGrid").querySelectorAll("[data-add]").forEach(btn=>btn.addEventListener("click",()=>addToCart(btn.dataset.add,$("#variant-"+CSS.escape(btn.dataset.add)).value)));
  }
  function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function escapeAttr(s){return escapeHtml(s);}
  function addToCart(pid,vid){
    const p=products.find(x=>x.id===pid), v=p?.variants.find(x=>x.id===vid); if(!p||!v)return;
    const key=pid+"|"+vid, existing=cart.find(x=>x.key===key);
    if(existing)existing.quantity++;else cart.push({key,productId:pid,variantId:vid,quantity:1});
    saveCart();toast(tr("added"));
  }
  function cartDetails(){
    return cart.map(item=>{const p=products.find(x=>x.id===item.productId),v=p?.variants.find(x=>x.id===item.variantId);return p&&v?{...item,product:p,variant:v,lineTotal:v.price*item.quantity}:null;}).filter(Boolean);
  }
  function renderCart(){
    const items=cartDetails(),count=items.reduce((s,x)=>s+x.quantity,0),total=items.reduce((s,x)=>s+x.lineTotal,0);
    $("#cartCount").textContent=count;$("#cartTotal").textContent=money(total);$("#checkoutTotal").textContent=money(total);
    $("#cartItems").innerHTML=items.length?items.map(x=>`<div class="cart-row"><div><strong>${escapeHtml(localized(x.product.name))}</strong><small>${escapeHtml(localized(x.variant.label))} · ${money(x.variant.price)} each</small><small>${money(x.lineTotal)}</small></div><div class="quantity-controls"><button data-minus="${escapeAttr(x.key)}" aria-label="Decrease">−</button><span>${x.quantity}</span><button data-plus="${escapeAttr(x.key)}" aria-label="Increase">+</button><button data-remove="${escapeAttr(x.key)}" aria-label="${tr("remove")}">×</button></div></div>`).join(""):`<div class="empty-cart">${tr("empty")}</div>`;
    $("#cartItems").querySelectorAll("[data-minus]").forEach(b=>b.onclick=()=>changeQty(b.dataset.minus,-1));
    $("#cartItems").querySelectorAll("[data-plus]").forEach(b=>b.onclick=()=>changeQty(b.dataset.plus,1));
    $("#cartItems").querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{cart=cart.filter(x=>x.key!==b.dataset.remove);saveCart();});
  }
  function changeQty(key,delta){const x=cart.find(i=>i.key===key);if(!x)return;x.quantity+=delta;if(x.quantity<=0)cart=cart.filter(i=>i.key!==key);saveCart();}
  function openCart(){ $("#overlay").classList.add("open");$("#cartDrawer").classList.add("open");$("#cartDrawer").setAttribute("aria-hidden","false"); }
  function closeCart(){ $("#overlay").classList.remove("open");$("#cartDrawer").classList.remove("open");$("#cartDrawer").setAttribute("aria-hidden","true"); }
  function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),1800);}
  function showCheckout(){if(!cartDetails().length){toast(tr("invalidCart"));return;}closeCart();$("#checkoutModal").classList.add("open");}
  function submitOrder(e){
    e.preventDefault();$("#formError").textContent="";
    const digits=String(config.whatsappNumber||"").replace(/\D/g,"");
    if(digits.length<10||/X/i.test(config.whatsappNumber||"")){$("#formError").textContent=tr("invalidPhone");return;}
    const fd=new FormData(e.currentTarget),items=cartDetails();if(!items.length){$("#formError").textContent=tr("invalidCart");return;}
    const total=items.reduce((s,x)=>s+x.lineTotal,0);
    let msg=`Hello Rushi Foods! I would like to place an order.\n\n`;
    items.forEach((x,i)=>{msg+=`${i+1}. ${localized(x.product.name)} - ${localized(x.variant.label)} x ${x.quantity} - ${money(x.lineTotal)}\n`;});
    msg+=`\nSubtotal: ${money(total)}\n\nName: ${fd.get("customerName")}\nMobile: ${fd.get("mobile")}\nDelivery address/area: ${fd.get("address")}`;
    if(fd.get("notes"))msg+=`\nNotes: ${fd.get("notes")}`;
    msg+="\n\nPlease confirm availability and delivery charges. Thank you.";
    const url=`https://wa.me/${digits}?text=${encodeURIComponent(msg)}`;
    const whatsappWindow=window.open(url,"_blank");
    if(!whatsappWindow){$("#formError").textContent=tr("whatsappOpenError");return;}
    whatsappWindow.opener=null;
    cart=[];saveCart();
    $("#checkoutModal").classList.remove("open");
  }
  function setLanguage(next){lang=next;localStorage.setItem("rushi-language",lang);setText();}
  $("#languageEnglish").addEventListener("click",()=>setLanguage("en"));
  $("#languageToggle").addEventListener("click",()=>setLanguage("ta"));
  $("#openCart").addEventListener("click",openCart);$("#closeCart").addEventListener("click",closeCart);$("#overlay").addEventListener("click",closeCart);
  $("#checkoutButton").addEventListener("click",showCheckout);$("#closeCheckout").addEventListener("click",()=>$("#checkoutModal").classList.remove("open"));
  $("#checkoutForm").addEventListener("submit",submitOrder);$("#searchInput").addEventListener("input",()=>{productFilter=null;renderProducts();});
  document.querySelectorAll("[data-home-category]").forEach(card=>card.addEventListener("click",()=>{const target=card.dataset.homeCategory;category=target==="moringa"?"masala":target==="other"?"all":target;productFilter=card.dataset.homeProduct||null;$("#searchInput").value="";renderCategories();renderProducts();}));
  // Accessible rotating homepage showcase; pauses when the page is hidden.
  const heroSlides=[...document.querySelectorAll(".hero-slide")], heroDots=[...document.querySelectorAll(".slider-dots button")];
  let heroIndex=0, heroTimer=null;
  function showHero(i){if(!heroSlides.length)return;heroIndex=(i+heroSlides.length)%heroSlides.length;heroSlides.forEach((s,n)=>s.classList.toggle("active",n===heroIndex));heroDots.forEach((d,n)=>d.classList.toggle("active",n===heroIndex));}
  function startHero(){if(heroTimer)clearInterval(heroTimer);heroTimer=setInterval(()=>showHero(heroIndex+1),5500);}
  $("#heroPrev")?.addEventListener("click",()=>{showHero(heroIndex-1);startHero();});
  $("#heroNext")?.addEventListener("click",()=>{showHero(heroIndex+1);startHero();});
  heroDots.forEach(d=>d.addEventListener("click",()=>{showHero(Number(d.dataset.go));startHero();}));
  document.addEventListener("visibilitychange",()=>{if(document.hidden){clearInterval(heroTimer);heroTimer=null;}else startHero();});
  startHero();
  $("#year").textContent=new Date().getFullYear();
  const phone=String(config.whatsappNumber||"").replace(/\D/g,"");
  $("#contactWhatsApp").href=phone.length>=10?`https://wa.me/${phone}`:"#";
  $("#contactWhatsApp").addEventListener("click",e=>{if(phone.length<10||/X/i.test(config.whatsappNumber||"")){e.preventDefault();toast(tr("invalidPhone"));}});
  fetch("data/products.json").then(r=>{if(!r.ok)throw new Error("Could not load catalogue");return r.json();}).then(data=>{products=data;setText();}).catch(err=>{$("#productGrid").innerHTML='<p class="no-results">Unable to load products. Please check that data/products.json is available.</p>';console.error(err);});
})();
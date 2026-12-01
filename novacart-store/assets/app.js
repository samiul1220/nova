const products=[
{id:1,name:"Everyday Linen Shirt",cat:"Fashion",price:1850,old:2200,rating:"★★★★★",img:"https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=700&q=80"},
{id:2,name:"Minimal Leather Tote",cat:"Accessories",price:2450,old:2900,rating:"★★★★★",img:"https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=700&q=80"},
{id:3,name:"Ceramic Coffee Set",cat:"Home",price:1290,old:0,rating:"★★★★☆",img:"https://images.unsplash.com/photo-1514228742587-6b1558f31bcb?auto=format&fit=crop&w=700&q=80"},
{id:4,name:"Wireless Headphones",cat:"Tech",price:3250,old:3800,rating:"★★★★★",img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80"},
{id:5,name:"Classic Everyday Sneakers",cat:"Fashion",price:2800,old:3200,rating:"★★★★☆",img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80"},
{id:6,name:"Sculpted Table Lamp",cat:"Home",price:2150,old:0,rating:"★★★★★",img:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80"},
{id:7,name:"Everyday Sunglasses",cat:"Accessories",price:990,old:1250,rating:"★★★★☆",img:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=80"},
{id:8,name:"Smart Desk Essentials",cat:"Tech",price:1750,old:0,rating:"★★★★☆",img:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=700&q=80"}];
const money=n=>"৳"+Number(n).toLocaleString("en-BD");
let cart=JSON.parse(localStorage.getItem("novacart-cart")||"{}");
function toast(s){let t=document.getElementById("toast");if(!t)return;t.textContent=s;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function save(){localStorage.setItem("novacart-cart",JSON.stringify(cart));updateCart()}
function addToCart(id){cart[id]=(cart[id]||0)+1;save();toast("Product added to your bag")}
function removeItem(id){delete cart[id];save()}
function updateCart(){let count=Object.values(cart).reduce((a,b)=>a+b,0),badge=document.getElementById("cartCount");if(badge)badge.textContent=count;let n=document.getElementById("bagItems");if(n)n.textContent=`(${count})`;let box=document.getElementById("cartItems");if(!box)return;let total=0,html="";Object.entries(cart).forEach(([id,qty])=>{let p=products.find(x=>x.id==id);if(!p)return;total+=p.price*qty;html+=`<div class="cart-item"><img src="${p.img}" alt="${p.name}"><div><h4>${p.name}</h4><p>${money(p.price)} × ${qty}</p><button class="remove" onclick="removeItem(${id})">Remove</button></div><b>${money(p.price*qty)}</b></div>`});box.innerHTML=html||'<div class="empty">Your bag is empty.<br><br>Find something you love ✦</div>';let sub=document.getElementById("subtotal");if(sub)sub.textContent=money(total)}
function openCart(){document.getElementById("drawer")?.classList.add("open");document.getElementById("overlay")?.classList.add("open")}
function closeCart(){document.getElementById("drawer")?.classList.remove("open");document.getElementById("overlay")?.classList.remove("open")}
function checkout(){if(!Object.keys(cart).length){toast("Your bag is empty");return}toast("Demo checkout: payment gateway is not connected yet")}
function copyCode(){if(navigator.clipboard?.writeText){navigator.clipboard.writeText("WELCOME10").then(()=>toast("WELCOME10 copied!")).catch(()=>toast("Use coupon: WELCOME10"))}else toast("Use coupon: WELCOME10")}
function productCard(p){return `<article class="product"><div class="photo"><img src="${p.img}" alt="${p.name}" loading="lazy"></div><div class="details"><div class="category">${p.cat}</div><h3>${p.name}</h3><div class="rating">${p.rating}</div><div class="price-row"><div class="price">${money(p.price)} ${p.old?`<span class="old">${money(p.old)}</span>`:""}</div><button class="add" onclick="addToCart(${p.id})" aria-label="Add ${p.name}">+</button></div></div></article>`}
function initShop(){let grid=document.getElementById("productGrid");if(!grid)return;let category="All";function draw(){let q=(document.getElementById("searchProducts")?.value||"").toLowerCase();let list=products.filter(p=>(category==="All"||p.cat===category)&&(p.name.toLowerCase().includes(q)||p.cat.toLowerCase().includes(q)));grid.innerHTML=list.map(productCard).join("")||"<p>No products found. Try another search.</p>"}document.getElementById("categories")?.addEventListener("click",e=>{if(!e.target.matches("button"))return;category=e.target.dataset.cat;document.querySelectorAll(".chip").forEach(b=>b.classList.toggle("active",b===e.target));draw()});document.getElementById("searchProducts")?.addEventListener("input",draw);draw()}
document.getElementById("cartBtn")?.addEventListener("click",openCart);document.getElementById("closeCart")?.addEventListener("click",closeCart);document.getElementById("overlay")?.addEventListener("click",closeCart);document.getElementById("contactForm")?.addEventListener("submit",e=>{e.preventDefault();document.getElementById("formNotice").style.display="block";e.target.reset()});updateCart();initShop();


// NovaCart assistant: frontend demo replies. Connect an AI backend/API for real AI conversations.
(function initNovaAssistant(){
 const launcher=document.getElementById("aiLauncher"), panel=document.getElementById("aiChat");
 const close=document.getElementById("aiClose"), form=document.getElementById("aiChatForm");
 const input=document.getElementById("aiChatInput"), messages=document.getElementById("aiMessages");
 if(!launcher||!panel||!form||!messages)return;
 function toggle(open){panel.classList.toggle("open",open);panel.setAttribute("aria-hidden",String(!open));if(open)setTimeout(()=>input?.focus(),120)}
 launcher.addEventListener("click",()=>toggle(!panel.classList.contains("open")));
 close?.addEventListener("click",()=>toggle(false));
 function addMessage(text,who){const el=document.createElement("div");el.className="ai-message "+who;el.textContent=text;messages.appendChild(el);messages.scrollTop=messages.scrollHeight}
 function answer(text){
  const q=text.toLowerCase();
  if(/hello|hi\b|hey|salam|assalamu/.test(q))return "Hello! 😊 Welcome to NovaCart. What are you looking for today?";
  if(/popular|product|shop|shirt|bag|headphone|sneaker|shoe|lamp|sunglass|coffee/.test(q)){
   const picks=products.slice(0,4).map(p=>`${p.name} — ${money(p.price)}`).join(" · ");
   return `Here are a few products from our demo catalogue: ${picks}. Visit the Shop page to browse and add items to your bag.`;
  }
  if(/offer|discount|coupon|promo|welcome10/.test(q))return "You can use the demo coupon WELCOME10 for 10% off orders of ৳2,000 or more. Visit the Offers page for details.";
  if(/deliver|shipping|delivery/.test(q))return "Our demo store advertises free shipping on orders over ৳2,500 and easy 7-day returns. Actual delivery terms should be confirmed by the store team.";
  if(/contact|email|support|help/.test(q))return "You can reach the demo store at hello@novacart.example or use the Contact page. The contact form currently shows a demo confirmation and does not send email.";
  if(/cart|bag|checkout|payment/.test(q))return "You can add products to your bag and review the subtotal in the cart. Checkout is only a frontend demo; no real payment is collected.";
  if(/thank/.test(q))return "You're welcome! Let me know if you need help finding anything. ✨";
  return "Thanks for your message! I'm the NovaCart demo assistant, so my replies are limited. Try asking about products, offers, delivery, your cart, or contact details.";
 }
 function send(text){const clean=text.trim();if(!clean)return;addMessage(clean,"user");input.value="";const typing=document.createElement("div");typing.className="ai-message bot";typing.textContent="Nova is typing…";messages.appendChild(typing);messages.scrollTop=messages.scrollHeight;setTimeout(()=>{typing.remove();addMessage(answer(clean),"bot")},450)}
 form.addEventListener("submit",e=>{e.preventDefault();send(input.value)});
 messages.addEventListener("click",e=>{const b=e.target.closest("[data-chat]");if(b)send(b.dataset.chat)});
})();

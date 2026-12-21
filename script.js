const products=[
 {id:1,name:"LED Bulb 9W",category:"Lighting",price:99,desc:"Energy-saving everyday light",symbol:"💡",tag:"BESTSELLER"},
 {id:2,name:"LED Panel Light",category:"Lighting",price:349,desc:"Clean, modern ceiling lighting",symbol:"◉",tag:"POPULAR"},
 {id:3,name:"Decorative Ceiling Light",category:"Lighting",price:1299,desc:"A statement for your space",symbol:"✧",tag:"STYLE PICK"},
 {id:4,name:"Ceiling Fan",category:"Fans",price:1899,desc:"Comfort for every room",symbol:"✥",tag:"POPULAR"},
 {id:5,name:"Modular Switch",category:"Switches",price:79,desc:"Neat and reliable control",symbol:"▣",tag:"ESSENTIAL"},
 {id:6,name:"5A Socket",category:"Switches",price:119,desc:"Everyday power connection",symbol:"◫",tag:"ESSENTIAL"},
 {id:7,name:"Electrical Wire Roll",category:"Wires",price:899,desc:"For your electrical projects",symbol:"〰",tag:"PROJECT"},
 {id:8,name:"MCB Circuit Breaker",category:"Wires",price:249,desc:"Electrical circuit protection",symbol:"▤",tag:"SAFETY"}
];
let cart=[];
const grid=document.getElementById('productGrid');
function renderProducts(filter='All'){grid.innerHTML=products.filter(p=>filter==='All'||p.category===filter).map(p=>`<article class="product"><div class="product-visual"><span class="tag">${p.tag}</span><span class="symbol">${p.symbol}</span></div><h3>${p.name}</h3><p>${p.desc}</p><div class="product-bottom"><span class="price">₹${p.price.toLocaleString('en-IN')}</span><button class="add" onclick="addToCart(${p.id})">+ Add</button></div></article>`).join('')}
function addToCart(id){const p=products.find(x=>x.id===id),item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({...p,qty:1});updateCart();document.getElementById('cartOverlay').classList.add('show')}
function updateCart(){document.getElementById('cartCount').textContent=cart.reduce((n,p)=>n+p.qty,0);document.getElementById('cartTotal').textContent='₹'+cart.reduce((n,p)=>n+p.price*p.qty,0).toLocaleString('en-IN');document.getElementById('cartItems').innerHTML=cart.length?cart.map(p=>`<div class="cart-line"><span><b>${p.name}</b><br>₹${p.price} × ${p.qty}</span><span>₹${(p.price*p.qty).toLocaleString('en-IN')}<br><button onclick="removeItem(${p.id})">Remove</button></span></div>`).join(''):'<p class="empty">Your cart is waiting for something bright.</p>'}
function removeItem(id){cart=cart.filter(p=>p.id!==id);updateCart()}
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderProducts(b.dataset.filter)}));
document.querySelectorAll('.category').forEach(b=>b.addEventListener('click',()=>{const f=b.dataset.filter;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x.dataset.filter===f));renderProducts(f)}));
document.getElementById('cartOpen').onclick=()=>document.getElementById('cartOverlay').classList.add('show');
document.getElementById('cartClose').onclick=()=>document.getElementById('cartOverlay').classList.remove('show');
document.getElementById('cartOverlay').addEventListener('click',e=>{if(e.target.id==='cartOverlay')e.currentTarget.classList.remove('show')});
document.getElementById('checkoutBtn').onclick=()=>{if(!cart.length){alert('Please add a product to your cart first.');return}document.getElementById('checkoutModal').classList.add('show')};
document.getElementById('modalClose').onclick=()=>document.getElementById('checkoutModal').classList.remove('show');
document.getElementById('checkoutForm').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.target),lines=cart.map(p=>`${p.name} x ${p.qty} = Rs ${p.price*p.qty}`).join('%0A');const total=cart.reduce((n,p)=>n+p.price*p.qty,0);const msg=`Hello Karma Electrical & Lighting,%0AI would like to place an order:%0A${lines}%0AEstimated total: Rs ${total}%0AName: ${d.get('name')}%0APhone: ${d.get('phone')}%0AAddress: ${d.get('address')}%0APayment: ${d.get('payment')}%0APlease confirm stock, final price and delivery.`;window.open('https://wa.me/916232087158?text='+encodeURIComponent(decodeURIComponent(msg)),'_blank');});
document.getElementById('menuToggle').onclick=()=>document.querySelector('.header nav').classList.toggle('open');
document.getElementById('year').textContent=new Date().getFullYear();
renderProducts();
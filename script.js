const products=[
{id:1,name:"Polycab Power Cable",category:"Cables & Wires",brand:"Polycab",desc:"Industrial and commercial cable requirements",symbol:"〰",tag:"CABLES"},
{id:2,name:"Havells Electrical Wire",category:"Cables & Wires",brand:"Havells",desc:"Wiring solutions for projects and installations",symbol:"〰",tag:"WIRES"},
{id:3,name:"MCB / MCCB Circuit Breaker",category:"Switchgear",brand:"ABB · Schneider · Siemens · L&T",desc:"Circuit protection and distribution",symbol:"▤",tag:"PROTECTION"},
{id:4,name:"RCCB / MPCB",category:"Switchgear",brand:"ABB · Schneider · Siemens · L&T",desc:"Electrical safety and motor protection",symbol:"▣",tag:"SAFETY"},
{id:5,name:"Contactor & Sensor",category:"Switchgear",brand:"ABB · Schneider · Siemens · L&T",desc:"Industrial control and automation",symbol:"⚙",tag:"AUTOMATION"},
{id:6,name:"LED Panel Light",category:"Lighting",brand:"Havells · Philips",desc:"Commercial and industrial panel lighting",symbol:"◉",tag:"LIGHTING"},
{id:7,name:"Street / Flood Light",category:"Lighting",brand:"Havells · Philips",desc:"Outdoor and area illumination",symbol:"✦",tag:"OUTDOOR"},
{id:8,name:"Decorative Light",category:"Lighting",brand:"Havells · Philips",desc:"Decorative lighting solutions",symbol:"✧",tag:"DECOR"},
{id:9,name:"Cat-6 Cable & Connector",category:"Networking & CCTV",brand:"D-Link",desc:"Structured networking accessories",symbol:"⌁",tag:"NETWORKING"},
{id:10,name:"PoE Switch & Network Rack",category:"Networking & CCTV",brand:"D-Link",desc:"Networking infrastructure products",symbol:"▦",tag:"NETWORKING"},
{id:11,name:"CCTV Camera / DVR / NVR",category:"Networking & CCTV",brand:"CP Plus",desc:"Video surveillance and recording systems",symbol:"◉",tag:"SECURITY"},
{id:12,name:"Modular Switch & Socket",category:"Modular Accessories",brand:"Havells",desc:"Switches, sockets and modular plates",symbol:"▣",tag:"ACCESSORIES"},
{id:13,name:"Conduit Pipe & PVC Box",category:"Conduit & Boxes",brand:"Polycab",desc:"Conduit pipes and PVC junction boxes",symbol:"▱",tag:"INSTALLATION"},
{id:14,name:"Metal Electrical Box",category:"Conduit & Boxes",brand:"Karma Brothers",desc:"Metal boxes for electrical installations",symbol:"▣",tag:"INSTALLATION"}
];
let cart=[];
const grid=document.getElementById('productGrid');
function quoteProduct(id){const p=products.find(x=>x.id===id);const msg=`Hello Karma Brothers, please share your best price and availability for: ${p.name} (Brand: ${p.brand}). Quantity: __. Delivery location: __.`;window.open('https://wa.me/918120702868?text='+encodeURIComponent(msg),'_blank','noopener');}
function renderProducts(filter='All'){grid.innerHTML=products.filter(p=>filter==='All'||p.category===filter).map(p=>`<article class="product"><div class="product-visual"><span class="tag">${p.tag}</span><span class="symbol">${p.symbol}</span></div><h3>${p.name}</h3><p>${p.desc}</p><p><small>${p.brand}</small></p><div class="product-bottom"><span class="price">Price on request</span><button class="add" onclick="quoteProduct(${p.id})">Get Quote ↗</button></div></article>`).join('')}
function addToCart(id){const p=products.find(x=>x.id===id),item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({...p,qty:1});updateCart();document.getElementById('cartOverlay').classList.add('show')}
function updateCart(){document.getElementById('cartCount').textContent=cart.reduce((n,p)=>n+p.qty,0);document.getElementById('cartTotal').textContent='Price on request';document.getElementById('cartItems').innerHTML=cart.length?cart.map(p=>`<div class="cart-line"><span><b>${p.name}</b><br><small>${p.brand}</small><br>Qty: ${p.qty}</span><span><button onclick="removeItem(${p.id})">Remove</button></span></div>`).join(''):'<p class="empty">Your enquiry list is empty.</p>'}
function removeItem(id){cart=cart.filter(p=>p.id!==id);updateCart()}
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderProducts(b.dataset.filter)}));
document.querySelectorAll('.category[data-filter]').forEach(b=>b.addEventListener('click',()=>{const f=b.dataset.filter;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x.dataset.filter===f));renderProducts(f)}));
document.getElementById('cartOpen').onclick=()=>document.getElementById('cartOverlay').classList.add('show');
document.getElementById('cartClose').onclick=()=>document.getElementById('cartOverlay').classList.remove('show');
document.getElementById('cartOverlay').addEventListener('click',e=>{if(e.target.id==='cartOverlay')e.currentTarget.classList.remove('show')});
document.getElementById('checkoutBtn').onclick=()=>{if(!cart.length){alert('Please add products to your enquiry list first.');return}const lines=cart.map(p=>`${p.name} | ${p.brand} | Qty: ${p.qty}`).join('\n');const msg=`Hello Karma Brothers, please share a quotation for:\n${lines}\nPlease confirm rates, stock and delivery.`;window.open('https://wa.me/918120702868?text='+encodeURIComponent(msg),'_blank','noopener')};
document.getElementById('modalClose').onclick=()=>document.getElementById('checkoutModal').classList.remove('show');
document.getElementById('checkoutForm').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.target),lines=cart.map(p=>`${p.name} x ${p.qty}`).join('\n');const msg=`Hello Karma Brothers, please share a quotation for:\n${lines}\nName: ${d.get('name')}\nPhone: ${d.get('phone')}\nAddress: ${d.get('address')}\nPayment preference: ${d.get('payment')}\nPlease confirm rates, stock and delivery.`;window.open('https://wa.me/918120702868?text='+encodeURIComponent(msg),'_blank','noopener')});
document.getElementById('menuToggle').onclick=()=>document.querySelector('.header nav').classList.toggle('open');
document.getElementById('year').textContent=new Date().getFullYear();
renderProducts();

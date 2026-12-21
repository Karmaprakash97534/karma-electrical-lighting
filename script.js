const products=[
{id:1,name:"Polycab Power Cable",category:"Cables & Wires",brand:"Polycab",desc:"Industrial and commercial cable requirements",symbol:"〰",tag:"CABLES",image:"https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80"},
{id:2,name:"Havells Electrical Wire",category:"Cables & Wires",brand:"Havells",desc:"Wiring solutions for projects and installations",symbol:"〰",tag:"WIRES",image:"https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80"},
{id:3,name:"MCB / MCCB Circuit Breaker",category:"Switchgear",brand:"ABB · Schneider · Siemens · L&T",desc:"Circuit protection and distribution",symbol:"▤",tag:"PROTECTION",image:"https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=80"},
{id:4,name:"RCCB / MPCB",category:"Switchgear",brand:"ABB · Schneider · Siemens · L&T",desc:"Electrical safety and motor protection",symbol:"▣",tag:"SAFETY"},
{id:5,name:"Contactor & Sensor",category:"Switchgear",brand:"ABB · Schneider · Siemens · L&T",desc:"Industrial control and automation",symbol:"⚙",tag:"AUTOMATION"},
{id:6,name:"LED Panel Light",category:"Lighting",brand:"Havells · Philips",desc:"Commercial and industrial panel lighting",symbol:"◉",tag:"LIGHTING",image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80"},
{id:7,name:"Street / Flood Light",category:"Lighting",brand:"Havells · Philips",desc:"Outdoor and area illumination",symbol:"✦",tag:"OUTDOOR"},
{id:8,name:"Decorative Light",category:"Lighting",brand:"Havells · Philips",desc:"Decorative lighting solutions",symbol:"✧",tag:"DECOR"},
{id:9,name:"Cat-6 Cable & Connector",category:"Networking & CCTV",brand:"D-Link",desc:"Structured networking accessories",symbol:"⌁",tag:"NETWORKING",image:"https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80"},
{id:10,name:"PoE Switch & Network Rack",category:"Networking & CCTV",brand:"D-Link",desc:"Networking infrastructure products",symbol:"▦",tag:"NETWORKING"},
{id:11,name:"CCTV Camera / DVR / NVR",category:"Networking & CCTV",brand:"CP Plus",desc:"Video surveillance and recording systems",symbol:"◉",tag:"SECURITY",image:"https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=900&q=80"},
{id:12,name:"Modular Switch & Socket",category:"Modular Accessories",brand:"Havells",desc:"Switches, sockets and modular plates",symbol:"▣",tag:"ACCESSORIES"},
{id:13,name:"Conduit Pipe & PVC Box",category:"Conduit & Boxes",brand:"Polycab",desc:"Conduit pipes and PVC junction boxes",symbol:"▱",tag:"INSTALLATION"},
{id:14,name:"Metal Electrical Box",category:"Conduit & Boxes",brand:"Karma Brothers",desc:"Metal boxes for electrical installations",symbol:"▣",tag:"INSTALLATION"}
];
const grid=document.getElementById('productGrid');
function quoteProduct(id){const p=products.find(x=>x.id===id);const msg=`Hello Karma Brothers, please share product details, availability and quotation for: ${p.name} (Brand: ${p.brand}). Quantity: __. Delivery location: __.`;window.open('https://wa.me/918120702868?text='+encodeURIComponent(msg),'_blank','noopener');}
function renderProducts(filter='All'){grid.innerHTML=products.filter(p=>filter==='All'||p.category===filter).map(p=>`<article class="product"><div class="product-visual"><span class="tag">${p.tag}</span><img class="product-photo" src="${p.image||"https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80"}" alt="${p.name} product photo" loading="lazy"><span class="symbol">${p.symbol}</span></div><h3>${p.name}</h3><p>${p.desc}</p><p><small>${p.brand}</small></p><div class="product-bottom"><span class="price">Enquire for details</span><button class="add" onclick="quoteProduct(${p.id})">WhatsApp Enquiry ↗</button></div></article>`).join('')}
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderProducts(b.dataset.filter)}));
document.querySelectorAll('.category[data-filter]').forEach(b=>b.addEventListener('click',()=>{const f=b.dataset.filter;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x.dataset.filter===f));renderProducts(f)}));
document.getElementById('menuToggle').onclick=()=>document.querySelector('.header nav').classList.toggle('open');
document.getElementById('year').textContent=new Date().getFullYear();
renderProducts();


document.getElementById('inquiryForm')?.addEventListener('submit',function(event){
  event.preventDefault();
  const form=event.currentTarget;
  const data=new FormData(form);
  const name=String(data.get('customerName')||'').trim();
  const phone=String(data.get('customerPhone')||'').trim();
  const product=String(data.get('product')||'').trim();
  const quantity=String(data.get('quantity')||'').trim();
  const location=String(data.get('location')||'').trim();
  const message=String(data.get('message')||'').trim();
  const error=document.getElementById('inquiryError');
  if(!form.reportValidity()) return;
  if(!/^[6-9][0-9]{9}$/.test(phone)){error.textContent='Please enter a valid 10-digit Indian mobile number.';return;}
  error.textContent='';
  const textMessage=[
    'Hello Karma Brothers, I would like to make an enquiry.',
    'Name: '+name,
    'Mobile: '+phone,
    'Requirement: '+product,
    'Quantity: '+(quantity||'Not specified'),
    'Delivery location: '+location,
    'Message: '+(message||'Not specified')
  ].join('\n');
  window.open('https://wa.me/918120702868?text='+encodeURIComponent(textMessage),'_blank','noopener,noreferrer');
});

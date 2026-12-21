const products=[
{id:1,name:"Polycab Power Cable",category:"Cables & Wires",brand:"Polycab",desc:"Industrial and commercial cable requirements",symbol:"〰",tag:"CABLES",image:"https://polycab.com/external/annual-reports/ar2025/images/mdaimg10.jpg",image:"https://polycab.com/external/annual-reports/ar2025/images/mdaimg10.jpg"},
{id:2,name:"Havells Electrical Wire",category:"Cables & Wires",brand:"Havells",desc:"Wiring solutions for projects and installations",symbol:"〰",tag:"WIRES",image:"https://cpimg.tistatic.com/09682315/b/4/Havells-Life-Guard-Flame-Retardant-Low-Smoke-Halogen-Cable..jpg",image:"https://cpimg.tistatic.com/09682315/b/4/Havells-Life-Guard-Flame-Retardant-Low-Smoke-Halogen-Cable..jpg"},
{id:3,name:"MCB / MCCB Circuit Breaker",category:"Switchgear",brand:"ABB · Schneider · Siemens · L&T",desc:"Circuit protection and distribution",symbol:"▤",tag:"PROTECTION",image:"https://syzcominsa.pe/cdn/shop/files/0038075_395f5f1f-d847-4505-b053-3f8f6b86348b_1024x.jpg?v=1762037835",image:"https://syzcominsa.pe/cdn/shop/files/0038075_395f5f1f-d847-4505-b053-3f8f6b86348b_1024x.jpg?v=1762037835"},
{id:4,name:"RCCB / MPCB",category:"Switchgear",brand:"ABB · Schneider · Siemens · L&T",desc:"Electrical safety and motor protection",symbol:"▣",tag:"SAFETY",image:"https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=85",image:"https://syzcominsa.pe/cdn/shop/files/0038075_395f5f1f-d847-4505-b053-3f8f6b86348b_1024x.jpg?v=1762037835"},
{id:5,name:"Contactor & Sensor",category:"Switchgear",brand:"ABB · Schneider · Siemens · L&T",desc:"Industrial control and automation",symbol:"⚙",tag:"AUTOMATION",image:"https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=85"},
{id:6,name:"LED Panel Light",category:"Lighting",brand:"Havells · Philips",desc:"Commercial and industrial panel lighting",symbol:"◉",tag:"LIGHTING",image:"https://media.loveitopcdn.com/1635/thumb/mang-den-am-trang-dang-tam-led-panel-philips-rc048b-led32s-865-psu-w60l60-noc-gm-3.png",image:"https://media.loveitopcdn.com/1635/thumb/mang-den-am-trang-dang-tam-led-panel-philips-rc048b-led32s-865-psu-w60l60-noc-gm-3.png"},
{id:7,name:"Street / Flood Light",category:"Lighting",brand:"Havells · Philips",desc:"Outdoor and area illumination",symbol:"✦",tag:"OUTDOOR",image:"https://static1.industrybuying.com/products/led-lights/led-flood-lights/LED.LED.126442912_1719492103465.webp",image:"https://static1.industrybuying.com/products/led-lights/led-flood-lights/LED.LED.126442912_1719492103465.webp"},
{id:8,name:"Decorative Light",category:"Lighting",brand:"Havells · Philips",desc:"Decorative lighting solutions",symbol:"✧",tag:"DECOR",image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85"},
{id:9,name:"Cat-6 Cable & Connector",category:"Networking & CCTV",brand:"D-Link",desc:"Structured networking accessories",symbol:"⌁",tag:"NETWORKING",image:"https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=85",image:"https://static1.industrybuying.com/products/security/cctv-kit/SEC.CCT.56517305_1668291055227.webp"},
{id:10,name:"PoE Switch & Network Rack",category:"Networking & CCTV",brand:"D-Link",desc:"Networking infrastructure products",symbol:"▦",tag:"NETWORKING",image:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=85",image:"https://static1.industrybuying.com/products/security/cctv-kit/SEC.CCT.66517355_1668291063520.webp"},
{id:11,name:"CCTV Camera / DVR / NVR",category:"Networking & CCTV",brand:"CP Plus",desc:"Video surveillance and recording systems",symbol:"◉",tag:"SECURITY",image:"https://tiimg.tistatic.com/fp/1/009/854/cp-plus-cctv-dome-camera-912.jpg",image:"https://tiimg.tistatic.com/fp/1/009/854/cp-plus-cctv-dome-camera-912.jpg"},
{id:12,name:"Modular Switch & Socket",category:"Modular Accessories",brand:"Havells",desc:"Switches, sockets and modular plates",symbol:"▣",tag:"ACCESSORIES",image:"https://images.unsplash.com/photo-1558008258-3256797b43f3?auto=format&fit=crop&w=900&q=85"},
{id:13,name:"Conduit Pipe & PVC Box",category:"Conduit & Boxes",brand:"Polycab",desc:"Conduit pipes and PVC junction boxes",symbol:"▱",tag:"INSTALLATION",image:"https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf?auto=format&fit=crop&w=900&q=85"},
{id:14,name:"Metal Electrical Box",category:"Conduit & Boxes",brand:"Karma Brothers",desc:"Metal boxes for electrical installations",symbol:"▣",tag:"INSTALLATION",image:"https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=85"}
];
const grid=document.getElementById('productGrid');
if(grid){const imageNote=document.createElement('p'); imageNote.className='product-image-note'; imageNote.textContent='Product images are for brand and product reference. Actual model, specification and availability will be confirmed during enquiry.'; grid.parentElement?.insertBefore(imageNote,grid);}
function quoteProduct(id){const p=products.find(x=>x.id===id);const msg=`Hello Karma Brothers, please share product details, availability and quotation for: ${p.name} (Brand: ${p.brand}). Quantity: __. Delivery location: __.`;window.open('https://wa.me/918120702868?text='+encodeURIComponent(msg),'_blank','noopener');}

function productArtwork(p){
  const name=String(p.name||"Product");
  const category=String(p.category||"Electrical");
  const seed=[...name].reduce((a,ch)=>((a*31)+ch.charCodeAt(0))>>>0,17);
  const hue=seed%360, hue2=(hue+65)%360;
  const label=name.replace(/&/g,"and").slice(0,27);
  const safe=label.replace(/[<>&"]/g,"");
  let shape="";
  if(/cable|wire|cord|patch/i.test(name)) shape='<path d="M80 155 C80 90 155 90 155 145 S225 200 225 125" fill="none" stroke="#f5c86b" stroke-width="20" stroke-linecap="round"/><path d="M80 155 C80 90 155 90 155 145 S225 200 225 125" fill="none" stroke="#fff0c9" stroke-width="5" stroke-linecap="round"/><rect x="211" y="104" width="34" height="42" rx="7" fill="#d8dee8"/>';
  else if(/camera|cctv|dome/i.test(name)) shape='<path d="M82 115 Q155 65 228 115 L218 145 Q155 176 92 145Z" fill="#dce4eb"/><path d="M92 145 Q155 202 218 145 L205 178 Q155 215 105 178Z" fill="#aab8c6"/><circle cx="155" cy="145" r="24" fill="#26384b"/><circle cx="155" cy="145" r="12" fill="#5ed0d4"/>';
  else if(/light|bulb|panel|batten|lamp|flood|street/i.test(name)) shape='<rect x="77" y="84" width="156" height="105" rx="15" fill="#e9edf2" stroke="#aab6c4" stroke-width="5"/><rect x="92" y="99" width="126" height="75" rx="8" fill="#fff8d7"/><path d="M108 115h94M108 132h94M108 149h94" stroke="#f4d77c" stroke-width="5" stroke-linecap="round"/>';
  else if(/switch|mcb|mccb|rccb|breaker|isolator|relay|contactor|db|distribution/i.test(name)) shape='<rect x="98" y="66" width="115" height="150" rx="12" fill="#edf1f5" stroke="#aab6c4" stroke-width="5"/><rect x="126" y="88" width="60" height="62" rx="8" fill="#d6e0e8"/><rect x="141" y="99" width="30" height="43" rx="8" fill="#526b80"/><circle cx="156" cy="177" r="8" fill="#58a98a"/><path d="M116 198h80" stroke="#aab6c4" stroke-width="5"/>';
  else if(/router|switch|network|wi-fi|poe|rack/i.test(name)) shape='<rect x="68" y="111" width="174" height="82" rx="12" fill="#dce5ed" stroke="#aab8c7" stroke-width="5"/><path d="M104 110V77M208 110V77" stroke="#657e94" stroke-width="7" stroke-linecap="round"/><circle cx="105" cy="159" r="6" fill="#54b68d"/><circle cx="128" cy="159" r="6" fill="#54b68d"/><path d="M153 159h62" stroke="#8095a8" stroke-width="6" stroke-linecap="round"/>';
  else if(/pipe|conduit|box|tray|gland|lug|coupler|bend|raceway/i.test(name)) shape='<rect x="78" y="92" width="155" height="105" rx="12" fill="#dce7e4" stroke="#91aaa2" stroke-width="5"/><rect x="99" y="112" width="113" height="65" rx="7" fill="#f7faf9" stroke="#91aaa2" stroke-width="4"/><circle cx="112" cy="125" r="5" fill="#91aaa2"/><circle cx="198" cy="164" r="5" fill="#91aaa2"/>';
  else shape='<path d="M155 65 226 105v85l-71 40-71-40v-85Z" fill="#e4ebf1" stroke="#9aabba" stroke-width="5"/><path d="m155 65 71 40-71 42-71-42Z" fill="#fff"/><path d="M155 147v83" stroke="#9aabba" stroke-width="5"/>';
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 310 270"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="hsl('+hue+',34%,96%)"/><stop offset="1" stop-color="hsl('+hue2+',36%,88%)"/></linearGradient><filter id="s"><feDropShadow dx="0" dy="9" stdDeviation="8" flood-color="#23364a" flood-opacity=".16"/></filter></defs><rect width="310" height="270" rx="20" fill="url(#bg)"/><circle cx="258" cy="47" r="35" fill="hsl('+hue+',50%,78%)" opacity=".45"/><circle cx="48" cy="220" r="50" fill="hsl('+hue2+',45%,78%)" opacity=".35"/><g filter="url(#s)">'+shape+'</g><rect x="16" y="222" width="278" height="32" rx="8" fill="#fff" opacity=".86"/><text x="155" y="243" text-anchor="middle" font-family="Arial,sans-serif" font-size="11" font-weight="700" fill="#25384b">'+safe+'</text></svg>';
  return 'data:image/svg+xml;charset=UTF-8,'+encodeURIComponent(svg);
}

function renderProducts(filter='All',brandFilter='All'){if(!grid)return;grid.innerHTML=products.filter(p=>(filter==='All'||p.category===filter)&&(brandFilter==='All'||p.brand.toLowerCase().includes(brandFilter.toLowerCase()))).map(p=>{p.image=productArtwork(p);return `<article class="product"><div class="product-visual"><span class="tag">${p.tag}</span><img class="product-photo" src="${p.image}" alt="${p.brand} ${p.name} product reference photo" loading="lazy"><span class="symbol">${p.symbol}</span></div><h3>${p.name}</h3><p>${p.desc}</p><p><small>${p.brand}</small></p><div class="product-bottom"><span class="price">Enquire for details</span><button class="add" onclick="quoteProduct(${p.id})">WhatsApp Enquiry ↗</button></div></article>`}).join('')}
let activeCategory='All';let activeBrand='All';document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');activeCategory=b.dataset.filter;renderProducts(activeCategory,activeBrand)}));
document.querySelectorAll('.category[data-filter]').forEach(b=>b.addEventListener('click',()=>{const f=b.dataset.filter;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x.dataset.filter===f));activeCategory=f;renderProducts(f,activeBrand)}));
document.getElementById('menuToggle')?.addEventListener('click',()=>document.querySelector('.header nav')?.classList.toggle('open'));
const yearNode=document.getElementById('year');if(yearNode)yearNode.textContent=new Date().getFullYear();
if(grid){const params=new URLSearchParams(window.location.search);activeCategory=params.get('category')||'All';activeBrand=params.get('brand')||'All';document.querySelectorAll('.filter').forEach(b=>b.classList.toggle('active',b.dataset.filter===activeCategory));renderProducts(activeCategory,activeBrand);}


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

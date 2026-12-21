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
function renderProducts(filter='All',brandFilter='All'){if(!grid)return;grid.innerHTML=products.filter(p=>(filter==='All'||p.category===filter)&&(brandFilter==='All'||p.brand.toLowerCase().includes(brandFilter.toLowerCase()))).map(p=>`<article class="product"><div class="product-visual"><span class="tag">${p.tag}</span><img class="product-photo" src="${p.image}" alt="${p.brand} ${p.name} product reference photo" loading="lazy"><span class="symbol">${p.symbol}</span></div><h3>${p.name}</h3><p>${p.desc}</p><p><small>${p.brand}</small></p><div class="product-bottom"><span class="price">Enquire for details</span><button class="add" onclick="quoteProduct(${p.id})">WhatsApp Enquiry ↗</button></div></article>`).join('')}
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


/* Rotate featured manufacturer names one at a time */
(function(){
  const node=document.getElementById('brandRotator');
  if(!node) return;
  const brands=[
    {name:'POLYCAB',className:'polycab'},
    {name:'HAVELLS',className:'havells'},
    {name:'ABB',className:'abb'},
    {name:'Schneider Electric',className:'schneider'},
    {name:'SIEMENS',className:'siemens'},
    {name:'L&T',className:'lt'},
    {name:'PHILIPS',className:'philips'},
    {name:'D-Link',className:'dlink'},
    {name:'CP PLUS',className:'cpplus'}
  ];
  let index=0;
  window.setInterval(()=>{
    node.classList.add('brand-rotator-out');
    window.setTimeout(()=>{
      index=(index+1)%brands.length;
      node.textContent=brands[index].name;
      node.className='brand-word brand-rotator '+brands[index].className+' brand-rotator-in';
      window.setTimeout(()=>node.classList.remove('brand-rotator-in'),650);
    },320);
  },2100);
})();

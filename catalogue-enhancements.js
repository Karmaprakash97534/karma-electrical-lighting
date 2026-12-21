/* Interactive IndiaMART-style catalogue for Karma Brothers */
(function(){
  const extra=[
    ["LED Bulb 9W / 12W / 15W","Lighting","Philips · Havells","Energy-efficient LED bulbs","BULBS"],
    ["LED Batten & Tube Light","Lighting","Philips · Havells","Linear lighting for homes and commercial spaces","TUBE LIGHTS"],
    ["High Bay Industrial Light","Lighting","Philips · Havells","Industrial lighting for warehouses and factories","INDUSTRIAL"],
    ["Wipro / Philips Street Light","Lighting","Philips","Outdoor road and campus lighting","STREET"],
    ["Copper Flexible Wire","Cables & Wires","Polycab · Havells","Flexible copper wire for electrical installations","COPPER WIRE"],
    ["Armoured Power Cable","Cables & Wires","Polycab","Power cable options for industrial projects","POWER CABLE"],
    ["House Wire FR / FRLS","Cables & Wires","Polycab · Havells","Residential and commercial wiring options","HOUSE WIRE"],
    ["Cable Gland & Lugs","Cables & Wires","Karma Brothers","Cable termination and connection accessories","ACCESSORIES"],
    ["Distribution Board (DB)","Switchgear","Schneider · ABB · L&T","Single and three-phase distribution boards","DB"],
    ["MCB Changeover & Isolator","Switchgear","Schneider · ABB · Siemens","Switching and isolation products","SWITCHGEAR"],
    ["Overload Relay","Switchgear","Siemens · Schneider · L&T","Motor control and overload protection","RELAY"],
    ["Industrial Push Button","Switchgear","Siemens · Schneider","Control station and panel accessories","CONTROL"],
    ["Modular Switch Plate","Modular Accessories","Havells","Modular plates and switch combinations","MODULAR"],
    ["USB Socket & Fan Regulator","Modular Accessories","Havells","Electrical modular accessories","SOCKET"],
    ["PVC Junction Box","Conduit & Boxes","Karma Brothers","Junction boxes for wiring installations","JUNCTION BOX"],
    ["PVC Conduit Bend & Coupler","Conduit & Boxes","Polycab","Conduit fittings and installation accessories","FITTINGS"],
    ["CCTV Bullet Camera","Networking & CCTV","CP Plus","Indoor and outdoor surveillance options","CCTV"],
    ["CCTV Dome Camera","Networking & CCTV","CP Plus","Dome cameras for commercial premises","CCTV"],
    ["NVR / DVR Recorder","Networking & CCTV","CP Plus","Recording solutions for CCTV systems","RECORDER"],
    ["Cat-6 Patch Cord","Networking & CCTV","D-Link","Network patch cords and connectivity","NETWORK"],
    ["Network Switch 8 / 16 / 24 Port","Networking & CCTV","D-Link","Business networking switch options","NETWORK"],
    ["Wi-Fi Router & Access Point","Networking & CCTV","D-Link","Wireless networking products","WI-FI"],
    ["Earthing Strip & Accessories","Earthing & Safety","Karma Brothers","Earthing and electrical safety materials","EARTHING"],
    ["Cable Tray & Raceway","Installation Materials","Karma Brothers","Cable management for projects","CABLE MANAGEMENT"],
    ["Electrical Panel Accessories","Switchgear","ABB · Schneider · Siemens","Panel accessories and control components","PANEL"]
  ];
  const brandExpansion = [
    ["FR / FRLS House Wire","Cables & Wires","Polycab","Residential and commercial building wire range","HOUSE WIRE"],
    ["Armoured LT Power Cable","Cables & Wires","Polycab","Power cable range for commercial and industrial projects","POWER CABLE"],
    ["Polycab MCB & Distribution Board","Switchgear","Polycab","Low-voltage protection and distribution range","SWITCHGEAR"],
    ["Havells MCB / RCCB","Switchgear","Havells","Circuit protection products for electrical distribution","MCB RCCB"],
    ["Havells Modular Switches & Sockets","Modular Accessories","Havells","Switches, sockets and wiring accessories","SWITCHES"],
    ["Havells LED Panel & Flood Light","Lighting","Havells","Indoor and outdoor LED lighting range","LED LIGHTING"],
    ["Philips LED Panel Light","Lighting","Philips","LED panel and downlight range for indoor spaces","PANEL LIGHT"],
    ["Philips LED Bulb & Batten","Lighting","Philips","LED bulbs and linear lighting products","LED BULB"],
    ["Philips Flood / Street Light","Lighting","Philips","Outdoor and area lighting range","OUTDOOR LIGHT"],
    ["ABB MCB / MCCB","Switchgear","ABB","Low-voltage circuit protection products","MCB MCCB"],
    ["ABB Contactor & Overload Relay","Switchgear","ABB","Motor control and protection components","CONTACTOR"],
    ["ABB Distribution & Panel Components","Switchgear","ABB","Electrical distribution and panel components","PANEL"],
    ["Schneider Acti9 MCB / RCCB","Switchgear","Schneider","Modular circuit protection product family","ACTI9"],
    ["Schneider EasyPact MCCB","Switchgear","Schneider","Moulded case circuit breaker product family","MCCB"],
    ["Schneider Contactor & Control Relay","Switchgear","Schneider","Industrial control and motor switching products","CONTROL"],
    ["Siemens MCB / MCCB","Switchgear","Siemens","Low-voltage protection and switching products","PROTECTION"],
    ["Siemens Contactor & Overload Relay","Switchgear","Siemens","Motor control and overload protection products","MOTOR CONTROL"],
    ["Siemens Industrial Control Components","Switchgear","Siemens","Industrial control and automation components","AUTOMATION"],
    ["L&T / Lauritz Knudsen MCB","Switchgear","L&T","Low-voltage circuit protection range","MCB"],
    ["L&T / Lauritz Knudsen MCCB","Switchgear","L&T","Moulded case circuit breaker range","MCCB"],
    ["L&T / Lauritz Knudsen Contactor","Switchgear","L&T","Contactors and motor control products","CONTACTOR"],
    ["D-Link Cat6 Network Cable","Networking & CCTV","D-Link","Structured cabling and network connectivity","CAT6"],
    ["D-Link 8 / 16 Port Network Switch","Networking & CCTV","D-Link","Wired network switching products","NETWORK SWITCH"],
    ["D-Link Wi-Fi Router & Access Point","Networking & CCTV","D-Link","Wireless networking products for offices and homes","WI-FI"],
    ["CP PLUS Bullet CCTV Camera","Networking & CCTV","CP Plus","Outdoor video surveillance camera range","BULLET CAMERA"],
    ["CP PLUS Dome CCTV Camera","Networking & CCTV","CP Plus","Indoor video surveillance camera range","DOME CAMERA"],
    ["CP PLUS DVR / NVR Recorder","Networking & CCTV","CP Plus","Video recording and surveillance system products","DVR NVR"]
  ];
  brandExpansion.forEach((x,i)=>products.push({
    id:40+i,name:x[0],category:x[1],brand:x[2],desc:x[3],symbol:"✦",tag:x[4],
    image:imagePool[i%imagePool.length]
  }));
  const imagePool=[
    "https://images.unsplash.com/photo-1558008258-3256797b43f3?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=85"
  ];
  extra.forEach((x,i)=>products.push({id:15+i,name:x[0],category:x[1],brand:x[2],desc:x[3],symbol:"✦",tag:x[4],image:imagePool[i%imagePool.length]}));
  const section=document.querySelector(".products-section");
  const heading=section?.querySelector(".section-heading");
  if(!section||!heading||!grid)return;
  const toolbar=document.createElement("div");
  toolbar.className="catalogue-toolbar";
  toolbar.innerHTML='<div class="catalogue-search"><span>⌕</span><input id="catalogueSearch" type="search" placeholder="Search products, brands or specifications..." aria-label="Search products"></div><select id="brandSelect" aria-label="Filter by brand"><option value="All">All brands</option><option>Polycab</option><option>Havells</option><option>Philips</option><option>ABB</option><option>Schneider</option><option>Siemens</option><option>L&amp;T</option><option>D-Link</option><option>CP Plus</option></select><select id="sortProducts" aria-label="Sort products"><option value="popular">Recommended</option><option value="az">Name: A to Z</option><option value="za">Name: Z to A</option></select><span class="catalogue-count" id="catalogueCount"></span>';
  heading.insertAdjacentElement("afterend",toolbar);
  const categoryBar=document.createElement("div");
  categoryBar.className="catalogue-categories";
  categoryBar.innerHTML=['All','Cables & Wires','Switchgear','Lighting','Networking & CCTV','Modular Accessories','Conduit & Boxes','Earthing & Safety','Installation Materials'].map((c,i)=>'<button type="button" class="catalogue-chip '+(i===0?'active':'')+'" data-category="'+c+'">'+(c==='All'?'All products':c)+'</button>').join("");
  toolbar.insertAdjacentElement("afterend",categoryBar);
  let chosenCategory=new URLSearchParams(location.search).get("category")||"All";
  let chosenBrand=new URLSearchParams(location.search).get("brand")||"All";
  let term="";
  let sort="popular";
  function paint(){
    let found=products.filter(p=>(chosenCategory==="All"||p.category===chosenCategory)&&(chosenBrand==="All"||p.brand.toLowerCase().includes(chosenBrand.toLowerCase()))&&[p.name,p.category,p.brand,p.desc,p.tag].join(" ").toLowerCase().includes(term));
    if(sort==="az")found.sort((a,b)=>a.name.localeCompare(b.name));
    if(sort==="za")found.sort((a,b)=>b.name.localeCompare(a.name));
    document.getElementById("catalogueCount").textContent=found.length+" products";
    categoryBar.querySelectorAll("button").forEach(b=>b.classList.toggle("active",b.dataset.category===chosenCategory));
    grid.innerHTML=found.map(p=>'<article class="product"><div class="product-visual"><span class="tag">'+p.tag+'</span><img class="product-photo" src="'+p.image+'" alt="'+p.name+' product reference" loading="lazy" onerror="this.style.display=\'none\'"><span class="symbol">'+p.symbol+'</span></div><div class="product-meta">'+p.category+'</div><h3>'+p.name+'</h3><p>'+p.desc+'</p><p class="product-brand">'+p.brand+'</p><div class="product-bottom"><span class="price">Price on request</span><button class="add" type="button" data-quote="'+p.id+'">Get Best Price ↗</button></div></article>').join("")||'<div class="catalogue-empty">No matching products. Try another search or category.</div>';
  }
  categoryBar.addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;chosenCategory=b.dataset.category;paint();});
  toolbar.querySelector("#catalogueSearch").addEventListener("input",e=>{term=e.target.value.trim().toLowerCase();paint();});
  toolbar.querySelector("#brandSelect").addEventListener("change",e=>{chosenBrand=e.target.value;paint();});
  toolbar.querySelector("#sortProducts").addEventListener("change",e=>{sort=e.target.value;paint();});
  grid.addEventListener("click",e=>{const b=e.target.closest("[data-quote]");if(!b)return;const p=products.find(x=>x.id===Number(b.dataset.quote));if(!p)return;const msg='Hello Karma Brothers, please share the best price, specifications and availability. Product: '+p.name+'. Category: '+p.category+'. Brand: '+p.brand+'. Quantity: __. Delivery location: __.';window.open('https://wa.me/918120702868?text='+encodeURIComponent(msg),'_blank','noopener');});
  paint();
})();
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
  const imagePool=[
    "https://images.unsplash.com/photo-1558008258-3256797b43f3?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=85"
  ];
  brandExpansion.forEach((x,i)=>products.push({
    id:40+i,name:x[0],category:x[1],brand:x[2],desc:x[3],symbol:"✦",tag:x[4],
    image:imagePool[i%imagePool.length]
  }));
  extra.forEach((x,i)=>products.push({id:15+i,name:x[0],category:x[1],brand:x[2],desc:x[3],symbol:"✦",tag:x[4],image:imagePool[i%imagePool.length]}));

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

  products.forEach(p=>{p.image=productArtwork(p);});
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
  const brandControl=toolbar.querySelector("#brandSelect");
  const searchControl=toolbar.querySelector("#catalogueSearch");
  const sortControl=toolbar.querySelector("#sortProducts");
  brandControl.value=chosenBrand;
  const clearButton=document.createElement("button");
  clearButton.type="button";
  clearButton.className="catalogue-clear";
  clearButton.textContent="Clear filters";
  clearButton.setAttribute("aria-label","Clear all catalogue filters");
  toolbar.appendChild(clearButton);
  document.getElementById("catalogueCount").setAttribute("aria-live","polite");
  function paint(){
    let found=products.filter(p=>(chosenCategory==="All"||p.category===chosenCategory)&&(chosenBrand==="All"||p.brand.toLowerCase().includes(chosenBrand.toLowerCase()))&&[p.name,p.category,p.brand,p.desc,p.tag].join(" ").toLowerCase().includes(term));
    if(sort==="az")found.sort((a,b)=>a.name.localeCompare(b.name));
    if(sort==="za")found.sort((a,b)=>b.name.localeCompare(a.name));
    document.getElementById("catalogueCount").textContent=found.length+" products";
    categoryBar.querySelectorAll("button").forEach(b=>b.classList.toggle("active",b.dataset.category===chosenCategory));
    grid.setAttribute("aria-live","polite");
    grid.innerHTML=found.map(p=>'<article class="product"><div class="product-visual"><span class="tag">'+p.tag+'</span><img class="product-photo" src="'+productArtwork(p)+'" alt="Illustration of '+p.name+'" loading="lazy" onerror="this.style.display=\'none\'"><span class="symbol">'+p.symbol+'</span></div><div class="product-meta">'+p.category+'</div><h3>'+p.name+'</h3><p>'+p.desc+'</p><p class="product-brand">'+p.brand+'</p><p class="product-availability">Model, specification &amp; stock: confirm on enquiry</p><div class="product-bottom"><span class="price">Price on request</span><button class="add" type="button" data-quote="'+p.id+'">Get Best Price ↗</button></div></article>').join("")||'<div class="catalogue-empty"><strong>No matching products found.</strong><p>Try a different keyword or clear your filters.</p><button type="button" class="catalogue-reset">Show all products</button></div>';
  }
  categoryBar.addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;chosenCategory=b.dataset.category;paint();});
  searchControl.addEventListener("input",e=>{term=e.target.value.trim().toLowerCase();paint();});
  brandControl.addEventListener("change",e=>{chosenBrand=e.target.value;paint();});
  sortControl.addEventListener("change",e=>{sort=e.target.value;paint();});
  function resetFilters(){chosenCategory="All";chosenBrand="All";term="";sort="popular";searchControl.value="";brandControl.value="All";sortControl.value="popular";paint();}
  clearButton.addEventListener("click",resetFilters);
  grid.addEventListener("click",e=>{if(e.target.closest(".catalogue-reset"))resetFilters();});
  grid.addEventListener("click",e=>{const b=e.target.closest("[data-quote]");if(!b)return;const p=products.find(x=>x.id===Number(b.dataset.quote));if(!p)return;const msg='Hello Karma Brothers, please share the best price, specifications and availability. Product: '+p.name+'. Category: '+p.category+'. Brand: '+p.brand+'. Quantity: __. Delivery location: __.';window.open('https://wa.me/918120702868?text='+encodeURIComponent(msg),'_blank','noopener');});
  paint();
})();
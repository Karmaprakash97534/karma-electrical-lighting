(() => {
  const $ = id => document.getElementById(id);
  let client = null, apiBase = localStorage.getItem("kb_api_url") || "";
  const say = message => $("status").textContent = message;
  const token = async () => { const {data}=await client.auth.getSession(); return data.session?.access_token; };
  const api = async (path, options={}) => {
    const accessToken = await token();
    const response = await fetch(apiBase.replace(/\/$/,"") + path, {
      ...options, headers: { "Content-Type":"application/json", ...(accessToken?{Authorization:"Bearer "+accessToken}:{}), ...(options.headers||{}) }
    });
    const body = await response.json().catch(()=>({}));
    if (!response.ok) throw new Error(body.error || "Request failed ("+response.status+")");
    return body.data;
  };
  function connect() {
    const url = localStorage.getItem("kb_supabase_url"), key = localStorage.getItem("kb_supabase_key");
    apiBase = localStorage.getItem("kb_api_url") || "";
    if (url && key && window.supabase) client = window.supabase.createClient(url,key);
    $("supabaseUrl").value = url || ""; $("supabaseKey").value = key || "";
    $("setup").classList.toggle("hidden",!!client);
    $("dashboard").classList.add("hidden");
  }
  $("saveConfig").onclick = () => {
    const url=$("supabaseUrl").value.trim(), key=$("supabaseKey").value.trim();
    if(!url.startsWith("https://") || !key) return say("Please enter a valid Supabase URL and publishable/anon key.");
    localStorage.setItem("kb_supabase_url",url); localStorage.setItem("kb_supabase_key",key);
    const base=prompt("Enter deployed backend URL (for example https://your-api-host.example.com):",apiBase);
    if(base===null) return;
    localStorage.setItem("kb_api_url",base.trim()); connect(); say("Configuration saved on this device. Deploy and configure the backend before signing in.");
  };
  async function refresh() {
    try {
      const rows=await api("/api/inventory"); const alerts=rows.filter(x=>x.is_low_stock);
      $("productCount").textContent=rows.length; $("alertCount").textContent=alerts.length;
      $("inventory").innerHTML=rows.map(x=>'<div class="item"><b>'+escapeHtml(x.product_name)+'</b> <span class="muted">('+escapeHtml(x.brand||"No brand")+' • '+escapeHtml(x.model||"No model")+')</span><br><b>'+Number(x.current_stock).toLocaleString()+' '+escapeHtml(x.unit)+'</b> '+(x.is_low_stock?'<span class="danger">• LOW STOCK</span>':'')+'<br><small class="muted">ID: '+x.product_id+'</small></div>').join("") || "No products added yet.";
      say("Inventory refreshed.");
    } catch(e){say(e.message);}
  }
  function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  $("signIn").onclick=async()=>{try{if(!client||!apiBase)throw new Error("Save Supabase and backend configuration first.");const {error}=await client.auth.signInWithPassword({email:$("email").value.trim(),password:$("password").value});if(error)throw error;$("login").classList.add("hidden");$("setup").classList.add("hidden");$("dashboard").classList.remove("hidden");await refresh();}catch(e){say(e.message);}};
  $("signOut").onclick=async()=>{await client.auth.signOut();$("dashboard").classList.add("hidden");$("login").classList.remove("hidden");say("Signed out.");};
  $("refresh").onclick=refresh;
  $("addProduct").onclick=async()=>{try{await api("/api/products",{method:"POST",body:JSON.stringify({name:$("pName").value,brand:$("pBrand").value,category:$("pCategory").value,model:$("pModel").value,unit:$("pUnit").value,low_stock_threshold:Number($("pThreshold").value||0)})});say("Product saved.");await refresh();}catch(e){say(e.message);}};
  async function movement(type){try{await api("/api/stock/movements",{method:"POST",body:JSON.stringify({product_id:$("stockProduct").value.trim(),movement_type:type,quantity:Number($("stockQty").value),note:$("stockNote").value,location:$("stockLocation").value})});say("Stock movement recorded.");await refresh();}catch(e){say(e.message);}}
  $("stockIn").onclick=()=>movement("IN"); $("stockOut").onclick=()=>movement("OUT");
  connect();
})();

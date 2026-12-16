const seed=[
 {id:1,name:"Wireless Mouse",sku:"PRD-001",category:"Electronics",price:2499,stock:42,description:"2.4GHz wireless mouse"},
 {id:2,name:"Mechanical Keyboard",sku:"PRD-002",category:"Electronics",price:8999,stock:8,description:"Hot-swappable switches"},
 {id:3,name:"Notebook A5",sku:"PRD-003",category:"Stationery",price:450,stock:120,description:"200 ruled pages"},
 {id:4,name:"USB-C Cable",sku:"PRD-004",category:"Accessories",price:899,stock:0,description:"1 metre fast-charge cable"},
 {id:5,name:"Laptop Stand",sku:"PRD-005",category:"Accessories",price:3499,stock:15,description:"Aluminium adjustable stand"}
];
let products=JSON.parse(localStorage.getItem("lab12-products")||"null")||seed;
const $=id=>document.getElementById(id);
const money=n=>"Rs "+Number(n).toLocaleString("en-PK");
function save(){localStorage.setItem("lab12-products",JSON.stringify(products))}
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2200)}
function status(p){return p.stock===0?["Out of Stock","out"]:p.stock<=10?["Low Stock","low"]:["In Stock","ok"]}
function render(){
 const q=$("search").value.toLowerCase(),cat=$("categoryFilter").value,sort=$("sortBy").value;
 let rows=products.filter(p=>(!cat||p.category===cat)&&[p.name,p.category,p.sku].join(" ").toLowerCase().includes(q));
 rows.sort((a,b)=>sort==="price-low"?a.price-b.price:sort==="price-high"?b.price-a.price:sort==="stock-low"?a.stock-b.stock:a.name.localeCompare(b.name));
 $("productRows").innerHTML=rows.map(p=>{const[s,c]=status(p);return `<tr><td><div class="product-name">${p.name}</div><div class="muted">${p.sku} · ${p.description||""}</div></td><td>${p.category}</td><td>${money(p.price)}</td><td>${p.stock}</td><td><span class="badge ${c}">${s}</span></td><td><div class="actions"><button class="btn small" onclick="editProduct(${p.id})">Edit</button><button class="btn small danger" onclick="deleteProduct(${p.id})">Delete</button></div></td></tr>`}).join("");
 $("emptyState").hidden=rows.length>0;
 $("statTotal").textContent=products.length;
 $("statStock").textContent=products.reduce((s,p)=>s+p.stock,0);
 $("statValue").textContent=money(products.reduce((s,p)=>s+p.price*p.stock,0));
 $("statLow").textContent=products.filter(p=>p.stock<=10).length;
 const current=$("categoryFilter").value;
 $("categoryFilter").innerHTML='<option value="">All Categories</option>'+[...new Set(products.map(p=>p.category))].sort().map(c=>`<option ${c===current?"selected":""}>${c}</option>`).join("");
}
function openDialog(p){$("productForm").reset();$("dialogTitle").textContent=p?"Edit Product":"Add Product";$("productId").value=p?.id||"";if(p)for(const k of["name","sku","category","price","stock","description"])$(k).value=p[k]??"";$("productDialog").showModal()}
window.editProduct=id=>openDialog(products.find(p=>p.id===id));
window.deleteProduct=id=>{const p=products.find(x=>x.id===id);if(confirm(`Delete ${p.name}?`)){products=products.filter(x=>x.id!==id);save();render();toast("Product deleted")}};
$("openAdd").onclick=()=>openDialog();
$("closeDialog").onclick=$("cancelDialog").onclick=()=>$("productDialog").close();
$("productForm").onsubmit=e=>{e.preventDefault();const id=$("productId").value;const data={name:$("name").value.trim(),sku:$("sku").value.trim(),category:$("category").value.trim(),price:+$("price").value,stock:+$("stock").value,description:$("description").value.trim()};
 if(products.some(p=>p.sku.toLowerCase()===data.sku.toLowerCase()&&String(p.id)!==id)){alert("This SKU already exists.");return}
 if(id)products=products.map(p=>String(p.id)===id?{...p,...data}:p);else products.push({id:Date.now(),...data});
 save();render();$("productDialog").close();toast(id?"Product updated":"Product added")};
["search","categoryFilter","sortBy"].forEach(id=>$(id).addEventListener("input",render));
render();

// ===== CAR DATA: edit name, price (USD), photos and details here =====
const CARS=[
{name:"Toyota Seque",brand:"Toyota",year:2016,price:38500,km:78000,fuel:"Diesel",trans:"Automatic",img:"12764.jpg",desc:"Powerful 4x4, clean inside and out, ready for any road."},
{name:"ROlls royce",brand:"rolls royce",year:2015,price:18900,km:64000,fuel:"Petrol",trans:"Automatic",img:"12829.jpg",desc:"Comfortable family SUV with a smooth ride."},
{name:"Gwagon",brand:"mercedes-benz",year:2014,price:8200,km:92000,fuel:"Petrol",trans:"Automatic",img:"1353.jpg",desc:"Reliable and economical, great for daily use."},
{name:"Gwagon 900",brand:"Mercedes-benz",year:2015,price:12500,km:71000,fuel:"Petrol",trans:"Automatic",img:"1355.jpg",desc:"Spacious SUV with strong fuel economy."},
{name:"Hellcat",brand:"mustang",year:2013,price:9800,km:85000,fuel:"Petrol",trans:"Manual",img:"12807.jpg",desc:"Compact SUV, easy to drive and cheap to run."},
{name:"Mercedes-Benz 500",brand:"Mercedes-Benz",year:2016,price:24500,km:58000,fuel:"Petrol",trans:"Automatic",img:"1356.jpg",desc:"Elegant executive sedan with premium comfort."}];
const PHONE="255682640061",EMAIL="hendryj380@gmail.com";
const usd=n=>"$"+n.toLocaleString("en-US")+" USD";
const wa=t=>`https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`;
const $=id=>document.getElementById(id);
// Footer year, menu, WhatsApp links
if($("yr"))$("yr").textContent=new Date().getFullYear();
const hi=wa("Hello John, I visited your website and I need help finding a car.");
["wafab","wahero","wacontact"].forEach(i=>{if($(i))$(i).href=hi});
const b=$("burger"),menu=$("menu");
if(b)b.addEventListener("click",()=>{const o=menu.classList.toggle("open");b.setAttribute("aria-expanded",o)});
// Car cards
const card=(c,i)=>`<article class="card"><img src="${c.img}" alt="${c.name} ${c.year}" loading="lazy"><div class="in"><small>${c.brand} &middot; ${c.year}</small><h3>${c.name}</h3><div class="specs">${c.km.toLocaleString("en-US")} km &middot; ${c.fuel} &middot; ${c.trans}</div><div class="row"><span class="price">${usd(c.price)}</span><span><button class="btn sm" data-d="${i}">Details</button> <a class="btn sm wa" href="${wa(`Hello John, I am interested in the ${c.year} ${c.name} (${usd(c.price)}).`)}">WhatsApp</a></span></div></div></article>`;
if($("featured"))$("featured").innerHTML=CARS.slice(0,3).map(card).join("");
// Cars page: search, filter, sort, details
if($("cars")){
  [...new Set(CARS.map(c=>c.brand))].forEach(x=>$("brand").insertAdjacentHTML("beforeend",`<option>${x}</option>`));
  const draw=()=>{
    const q=$("q").value.toLowerCase(),br=$("brand").value,s=$("sort").value;
    let l=CARS.map((c,i)=>({c,i})).filter(({c})=>(br==="all"||c.brand===br)&&c.name.toLowerCase().includes(q));
    l.sort((a,b)=>s==="low"?a.c.price-b.c.price:s==="high"?b.c.price-a.c.price:b.c.year-a.c.year);
    $("cars").innerHTML=l.map(({c,i})=>card(c,i)).join("");
    $("count").textContent=l.length+" car(s) found";$("none").hidden=l.length>0};
  ["q","brand","sort"].forEach(i=>$(i).addEventListener("input",draw));draw();
  $("cars").addEventListener("click",e=>{const d=e.target.dataset.d;if(d===undefined)return;const c=CARS[d];
    $("dbody").innerHTML=`<img src="${c.img}" alt="${c.name}"><div class="dpad"><h2>${c.name}</h2><p class="price">${usd(c.price)}</p><p>${c.desc}</p><ul><li>Year: ${c.year}</li><li>Mileage: ${c.km.toLocaleString("en-US")} km</li><li>Fuel: ${c.fuel}</li><li>Transmission: ${c.trans}</li></ul><a class="btn wa" href="${wa(`Hello John, I am interested in the ${c.year} ${c.name} (${usd(c.price)}).`)}">Ask on WhatsApp</a></div>`;
    $("dlg").showModal()});
  $("dclose").addEventListener("click",()=>$("dlg").close());
  $("dlg").addEventListener("click",e=>{if(e.target===$("dlg"))$("dlg").close()});
}
// Contact form
const f=$("cform");
if(f)f.addEventListener("submit",e=>{e.preventDefault();let ok=true;
  f.querySelectorAll("input,textarea").forEach(x=>{const bad=!x.checkValidity();x.classList.toggle("bad",bad);if(bad)ok=false});
  if(!ok)return;
  location.href=`mailto:${EMAIL}?subject=${encodeURIComponent("Car enquiry: "+f.s.value)}&body=${encodeURIComponent(f.m.value+"\n\nFrom: "+f.n.value+" ("+f.e.value+")")}`;
  $("sent").hidden=false;f.reset()});
// Fungsi umum CALÉA
function getCartData(){try{return JSON.parse(localStorage.getItem("caleaCart"))||[]}catch(e){return[]}}
function updateCartCount(){const n=getCartData().reduce((s,p)=>s+Number(p.quantity||0),0);document.querySelectorAll(".cart-count").forEach(x=>x.textContent=n)}
function showToast(message){let t=document.getElementById("siteToast");if(!t){t=document.createElement("div");t.id="siteToast";t.className="toast";document.body.appendChild(t)}t.textContent=message;t.classList.add("show");clearTimeout(window.caleaToastTimer);window.caleaToastTimer=setTimeout(()=>t.classList.remove("show"),2300)}
document.addEventListener("DOMContentLoaded",()=>{const b=document.querySelector(".menu-toggle"),n=document.querySelector(".main-nav");if(b&&n)b.addEventListener("click",()=>{n.classList.toggle("open");b.setAttribute("aria-expanded",n.classList.contains("open"))});document.querySelectorAll(".current-year").forEach(x=>x.textContent=new Date().getFullYear());updateCartCount()});

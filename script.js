const services=[
 {title:"Luxury vehicles<br>& chauffeurs",desc:"From considered executive travel to exceptional performance vehicles, explore ground transportation sourced around your requirements.",caption:"GROUND TRANSPORTATION",image:"https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1500&q=88"},
 {title:"Private villas<br>& luxury stays",desc:"Discover private residences and exceptional stays selected around your destination, group and preferred style of travel.",caption:"PRIVATE STAYS & RESIDENCES",image:"https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1500&q=88"},
 {title:"Yacht charters",desc:"Explore private yacht charter possibilities and tailored experiences at sea through independent charter professionals.",caption:"LIFE ON THE WATER",image:"https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=1500&q=88"},
 {title:"Private aviation",desc:"Private aircraft charter enquiries sourced through appropriately authorised operators, subject to route and aircraft availability.",caption:"PRIVATE AVIATION",image:"https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=1500&q=88"},
 {title:"Exclusive<br>experiences",desc:"Considered experiences, sought-after occasions and selected activities arranged around what matters to you.",caption:"EXCEPTIONAL MOMENTS",image:"https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1500&q=88"},
 {title:"Bespoke lifestyle<br>arrangements",desc:"A considered starting point for requests that do not fit neatly into a category. Tell us what you have in mind.",caption:"MADE AROUND YOUR BRIEF",image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1500&q=88"}
];
const tabs=[...document.querySelectorAll(".service-tab")];
function showService(i){const s=services[i],img=document.getElementById("serviceImage");tabs.forEach((t,n)=>{t.classList.toggle("active",n===i);t.setAttribute("aria-selected",n===i?"true":"false")});img.style.opacity="0";setTimeout(()=>{img.style.backgroundImage=`url("${s.image}")`;img.style.opacity="1"},180);document.getElementById("serviceTitle").innerHTML=s.title;document.getElementById("serviceDesc").textContent=s.desc;document.getElementById("serviceNumber").textContent=`COLLECTION 0${i+1}`;document.getElementById("serviceCaption").textContent=s.caption;document.getElementById("serviceLink").onclick=()=>{document.querySelector("#enquire select[name=service]").value=["Luxury vehicles & chauffeurs","Private villas & stays","Yacht charters","Private aviation","Exclusive experiences","Bespoke arrangements"][i]}}
tabs.forEach(t=>t.addEventListener("click",()=>showService(Number(t.dataset.service))));
showService(0);
const menu=document.getElementById("mobileMenu"),toggle=document.getElementById("menuToggle");
toggle.addEventListener("click",()=>menu.classList.toggle("open"));menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>menu.classList.remove("open")));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
window.addEventListener("scroll",()=>{const max=document.documentElement.scrollHeight-innerHeight;document.getElementById("progress").style.width=(max>0?scrollY/max*100:0)+"%"},{passive:true});
document.getElementById("year").textContent=new Date().getFullYear();
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),3500)}
// Enquiry forms submit securely over HTTPS to FormSubmit, which forwards them to AUREL's Gmail inbox.
// The recipient must complete FormSubmit's one-time email activation before enquiries are delivered.

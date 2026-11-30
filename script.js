const menuBtn=document.getElementById("menuBtn"),navLinks=document.getElementById("navLinks");
menuBtn?.addEventListener("click",()=>{const isOpen=navLinks.classList.toggle("show");menuBtn.setAttribute("aria-expanded",String(isOpen));menuBtn.textContent=isOpen?"×":"☰"});
document.querySelectorAll(".nav-links a").forEach(link=>link.addEventListener("click",()=>{navLinks.classList.remove("show");menuBtn?.setAttribute("aria-expanded","false");if(menuBtn)menuBtn.textContent="☰"}));
const sections=[...document.querySelectorAll("main section[id]")],navItems=[...document.querySelectorAll(".nav-links a")];
const updateActiveLink=()=>{const position=window.scrollY+140;let current="home";sections.forEach(section=>{if(section.offsetTop<=position)current=section.id});navItems.forEach(item=>item.classList.toggle("active",item.getAttribute("href")===`#${current}`))};
window.addEventListener("scroll",updateActiveLink,{passive:true});
const filters=document.querySelectorAll(".filter"),projects=document.querySelectorAll(".project-card");
filters.forEach(button=>button.addEventListener("click",()=>{filters.forEach(item=>item.classList.remove("active"));button.classList.add("active");const selected=button.dataset.filter;projects.forEach(project=>{project.style.display=selected==="all"||project.dataset.category===selected?"":"none"})}));
document.querySelectorAll(".section-heading,.skill-card,.project-card,.timeline-item,.achievement-grid,.resume-card,.contact-card").forEach(element=>element.classList.add("reveal"));
const revealObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");revealObserver.unobserve(entry.target)}})},{threshold:.12});
document.querySelectorAll(".reveal").forEach(element=>revealObserver.observe(element));
const journeyLink=document.querySelector('.nav-links a[href="#journey"]');
const journeySection=document.getElementById("journey");
journeyLink?.addEventListener("click",()=> {
  if(!journeySection)return;
  journeySection.hidden=false;
  journeySection.classList.add("visible");
});

const skillTrack=document.getElementById("skillTrack");
const skillCards=[...document.querySelectorAll("#skillTrack .skill-card")];
let skillIndex=0;
const scrollToSkill=(index)=>{
  if(!skillTrack||skillCards.length===0)return;
  skillIndex=(index+skillCards.length)%skillCards.length;
  skillCards.forEach((card,cardIndex)=>{
    let offset=(cardIndex-skillIndex+skillCards.length)%skillCards.length;
    if(offset>skillCards.length/2)offset-=skillCards.length;
    card.dataset.position=String(offset);
  });
};
document.querySelector(".skill-prev")?.addEventListener("click",()=>scrollToSkill(skillIndex-1));
document.querySelector(".skill-next")?.addEventListener("click",()=>scrollToSkill(skillIndex+1));
let skillTimer=setInterval(()=>scrollToSkill(skillIndex+1),3000);
skillTrack?.addEventListener("mouseenter",()=>clearInterval(skillTimer));
skillTrack?.addEventListener("mouseleave",()=> {
  clearInterval(skillTimer);
  skillTimer=setInterval(()=>scrollToSkill(skillIndex+1),3000);
});
scrollToSkill(0);

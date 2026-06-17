/* ==========================
MOBILE HAMBURGER MENU
========================== */

const hamburger =
document.getElementById("hamburger");

const navbar =
document.getElementById("navbar");

const closeMenu =
document.getElementById("closeMenu");


if(hamburger){

hamburger.addEventListener(

"click",

function(){

navbar.classList.add("active");

}

);

}


if(closeMenu){

closeMenu.addEventListener(

"click",

function(){

navbar.classList.remove("active");

}

);

}


/* ==========================
CLOSE MENU WHEN LINK CLICKED
========================== */

const navLinks =

document.querySelectorAll(

".navbar ul li a"

);

navLinks.forEach(link=>{

link.addEventListener(

"click",

function(){

if(window.innerWidth<=768){

navbar.classList.remove(

"active"

);

}

}

);

});


/* ==========================
ACTIVE NAVIGATION
========================== */

const sections =

document.querySelectorAll("section");

window.addEventListener(

"scroll",

function(){

let current="";

sections.forEach(section=>{

const sectionTop=

section.offsetTop-150;

const sectionHeight=

section.clientHeight;

if(

window.scrollY>=sectionTop

){

current=

section.getAttribute("id");

}

});

document

.querySelectorAll(

'.navbar ul li a'

)

.forEach(link=>{

link.classList.remove(

"active-link"

);

if(

link.getAttribute("href")

==="#"+current

){

link.classList.add(

"active-link"

);

}

});

}

);


/* ==========================
SCROLL REVEAL ANIMATION
========================== */

const revealElements=

document.querySelectorAll(

".service-card,.process-card,.feature-card,.gallery-grid img,.testimonial-card"

);

function reveal(){

revealElements.forEach(

element=>{

const windowHeight=

window.innerHeight;

const revealTop=

element

.getBoundingClientRect()

.top;

if(

revealTop <

windowHeight-100

){

element.classList.add(

"show"

);

}

}

);

}

window.addEventListener(

"scroll",

reveal

);

reveal();


/* ==========================
FOOTER ACCORDION MOBILE
========================== */

const footerToggles=

document.querySelectorAll(

".footer-toggle"

);

footerToggles.forEach(toggle=>{

toggle.addEventListener(

"click",

function(){

if(window.innerWidth<=768){

const menu=

this.nextElementSibling;


/* close others */

document

.querySelectorAll(

".footer-menu"

)

.forEach(item=>{

if(item!==menu){

item.classList.remove(

"active"

);

}

});


/* open current */

menu.classList.toggle(

"active"

);

}

}

);

});


/* ==========================
AUTO OPEN FOOTER ON DESKTOP
========================== */

function footerDesktop(){

if(window.innerWidth>768){

document

.querySelectorAll(

".footer-menu"

)

.forEach(menu=>{

menu.classList.add(

"active"

);

});

}

else{

document

.querySelectorAll(

".footer-menu"

)

.forEach(menu=>{

menu.classList.remove(

"active"

);

});

}

}

footerDesktop();

window.addEventListener(

"resize",

footerDesktop

);
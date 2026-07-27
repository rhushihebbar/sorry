/*========================================================
        FOR RITHIIII ❤️
        script.js
========================================================*/

AOS.init({
    once: true,
    duration: 1000
});

const pages = document.querySelectorAll(".page");

const loader = document.getElementById("loader");

const music = document.getElementById("bgMusic");

const cursorGlow = document.getElementById("cursorGlow");

const startBtn = document.getElementById("startBtn");

const envelope = document.getElementById("envelope");

const continueBtn = document.getElementById("continueBtn");

const sunriseBtn = document.getElementById("sunriseBtn");

const memoryBtn = document.getElementById("memoryBtn");

const promiseBtn = document.getElementById("promiseBtn");

const endBtn = document.getElementById("endBtn");

const secretName = document.getElementById("secretName");

const rainCanvas = document.getElementById("rainCanvas");

let secretClicks = 0;

let musicStarted = false;

/*=========================
        LOADER
==========================*/

window.addEventListener("load",()=>{

setTimeout(()=>{

loader.style.opacity="0";

loader.style.transition=".8s";

setTimeout(()=>{

loader.remove();

},800);

},1800);

});

/*=========================
        HELPERS
==========================*/

function showPage(id){

pages.forEach(page=>{

page.classList.remove("active");

});

document.getElementById(id).classList.add("active");

window.scrollTo({

top:0,

behavior:"smooth"

});

}

/*=========================
      MUSIC
==========================*/

function playMusic(){

if(musicStarted) return;

music.volume=0;

music.play().catch(()=>{});

gsap.to(music,{

volume:.35,

duration:3

});

musicStarted=true;

}

/*=========================
      CURSOR
==========================*/

document.addEventListener("mousemove",(e)=>{

gsap.to(cursorGlow,{

left:e.clientX,

top:e.clientY,

duration:.15

});

});

/*=========================
      STARS
==========================*/

const stars=document.getElementById("stars");

for(let i=0;i<220;i++){

const star=document.createElement("div");

star.className="star";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.animationDelay=Math.random()*5+"s";

stars.appendChild(star);

}

/*=========================
      PARTICLES
==========================*/

const particles=document.getElementById("particles");

function particle(){

const dot=document.createElement("div");

dot.style.position="absolute";

dot.style.width="3px";

dot.style.height="3px";

dot.style.borderRadius="50%";

dot.style.background="white";

dot.style.left=Math.random()*100+"vw";

dot.style.top="105vh";

dot.style.opacity=Math.random();

particles.appendChild(dot);

gsap.to(dot,{

y:-window.innerHeight-200,

x:Math.random()*200-100,

duration:10+Math.random()*5,

ease:"none",

onComplete(){

dot.remove();

}

});

}

setInterval(particle,250);

/*=========================
      HERO
==========================*/

startBtn.onclick=()=>{

playMusic();

showPage("envelopePage");

};

/*=========================
      ENVELOPE
==========================*/

envelope.onclick=()=>{

envelope.classList.add("open");

gsap.to(".seal",{

scale:0,

duration:.4

});

setTimeout(()=>{

showPage("letterPage");

typeLetter();

},900);

};

/*=========================
      TYPEWRITER
==========================*/

function typeLetter(){

const lines=document.querySelectorAll("#typedText p");

lines.forEach(line=>{

line.style.opacity="0";

});

lines.forEach((line,index)=>{

gsap.to(line,{

opacity:1,

delay:index*.7,

duration:.6

});

});

}

/*=========================
      CONTINUE
==========================*/

continueBtn.onclick=()=>{

showPage("rainPage");

};

/*=========================
      RAIN
==========================*/

const ctx=rainCanvas.getContext("2d");

function resizeRain(){

rainCanvas.width=window.innerWidth;

rainCanvas.height=window.innerHeight;

}

resizeRain();

window.onresize=resizeRain;

const drops=[];

for(let i=0;i<350;i++){

drops.push({

x:Math.random()*rainCanvas.width,

y:Math.random()*rainCanvas.height,

l:10+Math.random()*20,

s:8+Math.random()*8

});

}

function rain(){

ctx.clearRect(0,0,rainCanvas.width,rainCanvas.height);

ctx.strokeStyle="rgba(255,255,255,.25)";

ctx.lineWidth=1;

drops.forEach(d=>{

ctx.beginPath();

ctx.moveTo(d.x,d.y);

ctx.lineTo(d.x-2,d.y+d.l);

ctx.stroke();

d.y+=d.s;

d.x--;

if(d.y>rainCanvas.height){

d.y=-20;

d.x=Math.random()*rainCanvas.width;

}

});

requestAnimationFrame(rain);

}

rain();

/*=========================
      SUNRISE
==========================*/

sunriseBtn.onclick=()=>{

showPage("sunrisePage");

gsap.from(".sun",{

y:250,

duration:3

});

};

/*=========================
      MEMORIES
==========================*/

memoryBtn.onclick=()=>{

confetti({

particleCount:180,

spread:110,

origin:{y:.6}

});

showPage("memoryPage");

};

/*=========================
      PROMISE
==========================*/

promiseBtn.onclick=()=>{

showPage("promisePage");

};

/*=========================
      END
==========================*/

endBtn.onclick=()=>{

showPage("endPage");

fireflies();

};

/*=========================
      SECRET
==========================*/

secretName.onclick=()=>{

secretClicks++;

if(secretClicks==7){

showPage("secretPage");

}

};

/*=========================
      FIREFLIES
==========================*/

function fireflies(){

setInterval(()=>{

const fly=document.createElement("div");

fly.innerHTML="✨";

fly.style.position="fixed";

fly.style.left=Math.random()*100+"vw";

fly.style.top=60+Math.random()*30+"vh";

fly.style.pointerEvents="none";

document.body.appendChild(fly);

gsap.to(fly,{

opacity:0,

y:-80,

duration:3,

onComplete(){

fly.remove();

}

});

},400);

}

/*=========================
      HEARTS
==========================*/

document.addEventListener("click",(e)=>{

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.left=e.clientX+"px";

heart.style.top=e.clientY+"px";

heart.style.pointerEvents="none";

heart.style.fontSize="22px";

document.body.appendChild(heart);

gsap.to(heart,{

y:-120,

opacity:0,

scale:1.8,

duration:2,

onComplete(){

heart.remove();

}

});

});

/*=========================
      LENIS
==========================*/

const lenis=new Lenis();

function raf(time){

lenis.raf(time);

requestAnimationFrame(raf);

}

requestAnimationFrame(raf);

console.log("❤️ Loaded Successfully");
/*========================================================
        FOR RITHIIII ❤️
        CLEAN FINAL JAVASCRIPT
        PART 1
========================================================*/


let showPage;

document.addEventListener("DOMContentLoaded",()=>{


console.log("❤️ Rithiiii Website JS Loaded");



/*========================================================
                    INITIALIZE LIBRARIES
========================================================*/


if(window.AOS){

AOS.init({

once:true,

duration:1200,

offset:80

});

}



if(window.Lenis){

const lenis = new Lenis({

smooth:true,

duration:1.2

});


function raf(time){

lenis.raf(time);

requestAnimationFrame(raf);

}


requestAnimationFrame(raf);

}





/*========================================================
                    ELEMENTS
========================================================*/


const pages=document.querySelectorAll(".page");


const loader=document.getElementById("loader");


const music=document.getElementById("bgMusic");


const startBtn=document.getElementById("startBtn");


const envelope=document.getElementById("envelope");


const continueBtn=document.getElementById("continueBtn");


let musicPlayed=false;





/*========================================================
                    PAGE SWITCH
========================================================*/
showPage = function(id){

    console.log("Opening:", id);


    document.querySelectorAll(".page").forEach(page=>{

        page.classList.remove("active");

        page.style.display="none";

    });



    const target=document.getElementById(id);



    if(!target){

        console.error("Missing page:",id);

        return;

    }



    target.classList.add("active");

    target.style.display="flex";



    console.log(
        "ACTIVE PAGE:",
        target.id
    );

};
/*========================================================
                    LOADER
========================================================*/


if(loader){


window.addEventListener("load",()=>{


setTimeout(()=>{


loader.style.opacity="0";


loader.style.pointerEvents="none";



setTimeout(()=>{

loader.remove();

},800);



},2200);



});


}









/*========================================================
                    MUSIC
========================================================*/


function startMusic(){


if(musicPlayed)return;


if(!music)return;



music.volume=0;



music.play()

.then(()=>{


let volume=0;


const fade=setInterval(()=>{


volume+=0.05;


music.volume=volume;



if(volume>=0.35){

clearInterval(fade);

}



},200);



})

.catch(()=>{

console.log(
"Music blocked by browser"
);

});



musicPlayed=true;


}










/*========================================================
                    HERO BUTTON
========================================================*/


if(startBtn){


startBtn.addEventListener("click",()=>{


console.log(
"❤️ Open My Heart clicked"
);



startMusic();



showPage(
"envelopePage"
);



});


}

else{


console.error(
"startBtn missing"
);


}








/*========================================================
                    ENVELOPE OPEN
========================================================*/


if(envelope){


envelope.addEventListener("click",()=>{


console.log(
"💌 Envelope opened"
);



envelope.classList.add(
"open"
);



const flap=
document.querySelector(".flap");


const letter=
document.querySelector(".letterPeek");


const seal=
document.querySelector(".seal");



if(flap){


flap.style.transform=
"rotateX(180deg)";


}



if(letter){


letter.style.transform=
"translateX(-50%) translateY(-70px)";


}



if(seal){


seal.style.transform=
"translateX(-50%) scale(0)";


}




setTimeout(()=>{


showPage(
"letterPage"
);



},1200);



});


}

else{


console.error(
"Envelope missing"
);

}









/*========================================================
                    CONTINUE LETTER
========================================================*/


if(continueBtn){


continueBtn.addEventListener("click",()=>{


console.log(
"Continue clicked"
);



showPage(
"rainPage"
);



});


}







console.log(
"❤️ PART 1 READY"
);



});
/*========================================================
                    PART 2
          LETTER + RAIN + SUNRISE
========================================================*/


/*========================================================
                    LETTER REVEAL
========================================================*/


function animateLetter(){


const paragraphs =
document.querySelectorAll("#typedText p");



paragraphs.forEach((p,index)=>{


p.style.opacity="0";

p.style.transform=
"translateY(20px)";



setTimeout(()=>{


p.style.transition=
"all .8s ease";


p.style.opacity="1";


p.style.transform=
"translateY(0)";



},index*250);



});



}



const letterPage =
document.getElementById("letterPage");



if(letterPage){


const observer =
new MutationObserver(()=>{


if(letterPage.classList.contains("active")){


animateLetter();


}


});



observer.observe(
letterPage,
{

attributes:true,

attributeFilter:[
"class"
]

}

);


}







/*========================================================
                    RAIN CANVAS
========================================================*/


const rainCanvas =
document.getElementById("rainCanvas");



if(rainCanvas){



const ctx =
rainCanvas.getContext("2d");



let rainDrops=[];



function resizeRain(){


rainCanvas.width =
window.innerWidth;


rainCanvas.height =
window.innerHeight;



}



window.addEventListener(
"resize",
resizeRain
);



resizeRain();






function createRain(){


rainDrops=[];



for(let i=0;i<220;i++){


rainDrops.push({


x:
Math.random()*rainCanvas.width,


y:
Math.random()*rainCanvas.height,


length:
10+Math.random()*25,


speed:
5+Math.random()*12



});


}



}



createRain();






function drawRain(){



ctx.clearRect(

0,

0,

rainCanvas.width,

rainCanvas.height

);



ctx.strokeStyle=
"rgba(255,255,255,.25)";

ctx.lineWidth=1;



rainDrops.forEach(drop=>{



ctx.beginPath();


ctx.moveTo(

drop.x,

drop.y

);



ctx.lineTo(

drop.x-2,

drop.y+drop.length

);



ctx.stroke();



drop.y += drop.speed;



if(drop.y >
rainCanvas.height){


drop.y=-30;


drop.x=
Math.random()*rainCanvas.width;


}



});



requestAnimationFrame(
drawRain
);



}



drawRain();



}








/*========================================================
                    LIGHTNING
========================================================*/


function lightningFlash(){



const flash =
document.querySelector(".lightning");



if(!flash)return;



flash.style.opacity=".7";



setTimeout(()=>{


flash.style.opacity="0";


},120);



}



setInterval(()=>{


const rainPage=
document.getElementById("rainPage");


if(
rainPage &&
rainPage.classList.contains("active")
){


if(Math.random()>.5){

lightningFlash();

}


}



},6000);








/*========================================================
                    SUNRISE BUTTON
========================================================*/


const sunriseBtn =
document.getElementById("sunriseBtn");



if(sunriseBtn){



sunriseBtn.addEventListener(
"click",
()=>{


showPage(
"sunrisePage"
);



sunriseAnimation();



});


}








function sunriseAnimation(){



const sun =
document.querySelector(".sun");



if(sun){


sun.style.transform=
"translateX(-50%) translateY(150px)";


sun.style.opacity="0";



setTimeout(()=>{


sun.style.transition=
"all 3s ease";


sun.style.opacity="1";


sun.style.transform=
"translateX(-50%) translateY(-20px)";



},100);



}




const sunriseCard =
document.querySelector(".sunriseCard");



if(sunriseCard){



sunriseCard.style.opacity="0";



setTimeout(()=>{


sunriseCard.style.transition=
"1.2s";


sunriseCard.style.opacity="1";


},500);



}



}





console.log(
"🌧️ PART 2 READY"
);
/*========================================================
                    PART 3
          MEMORY + PROMISE + WISH
========================================================*/


/*========================================================
                    MEMORY PAGE
========================================================*/


const memoryBtn =
document.getElementById("memoryBtn");



if(memoryBtn){


memoryBtn.addEventListener("click",()=>{


showPage(
"memoryPage"
);



animateMemory();



});



}





function animateMemory(){



const cards =
document.querySelectorAll(".memoryItem");



cards.forEach((card,index)=>{


card.style.opacity="0";


card.style.transform=
"translateY(50px)";



setTimeout(()=>{


card.style.transition=
"all .8s ease";


card.style.opacity="1";


card.style.transform=
"translateY(0)";



},index*200);



});



}







/*========================================================
                MEMORY CARD TILT
========================================================*/


document
.querySelectorAll(".memoryItem")
.forEach(card=>{


card.addEventListener(
"mousemove",
(e)=>{


const box =
card.getBoundingClientRect();



const x =
e.clientX-box.left;


const y =
e.clientY-box.top;



const rotateX =
((y-box.height/2)/15)*-1;


const rotateY =
((x-box.width/2)/15);



card.style.transform =
`
perspective(800px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
scale(1.04)
`;



});




card.addEventListener(
"mouseleave",
()=>{


card.style.transform=
"";



});


});








/*========================================================
                    PROMISE PAGE
========================================================*/


const promiseBtn =
document.getElementById("promiseBtn");



if(promiseBtn){


promiseBtn.addEventListener(
"click",
()=>{


showPage(
"promisePage"
);



animatePromises();



});


}







function animatePromises(){



const items =
document.querySelectorAll(".promiseItem");



items.forEach((item,index)=>{


item.style.opacity="0";


item.style.transform=
"translateX(-60px)";



setTimeout(()=>{


item.style.transition=
"all .8s ease";


item.style.opacity="1";


item.style.transform=
"translateX(0)";



},index*250);



});



}








/*========================================================
                    WISH PAGE
========================================================*/


const wishBtn =
document.getElementById("wishBtn");



if(wishBtn){


wishBtn.addEventListener(
"click",
()=>{


showPage(
"wishPage"
);



wishAnimation();



});


}







function wishAnimation(){



const card =
document.querySelector(".wishCard");



if(card){



card.style.opacity="0";


card.style.transform=
"scale(.8)";



setTimeout(()=>{


card.style.transition=
"1s";


card.style.opacity="1";


card.style.transform=
"scale(1)";



},100);



}



createWishStars();



}







/*========================================================
                    WISH STARS
========================================================*/


function createWishStars(){



const page =
document.getElementById("wishPage");



if(!page)return;



for(let i=0;i<50;i++){



const star =
document.createElement("span");



star.innerHTML="✨";



star.style.position="absolute";


star.style.left =
Math.random()*100+"%";


star.style.top =
Math.random()*100+"%";


star.style.fontSize =
10+Math.random()*18+"px";


star.style.opacity =
Math.random();



page.appendChild(star);




setInterval(()=>{


star.style.transform=
`
translateY(-20px)
`;



setTimeout(()=>{


star.style.transform="";


},1000);



},2000);



}



}








/*========================================================
                    CONFETTI
========================================================*/


function celebrate(){



if(window.confetti){



confetti({

particleCount:120,

spread:100,

origin:{

y:.6

}

});


}



}



document.addEventListener(
"click",
(e)=>{


if(
e.target.id==="wishBtn" ||
e.target.id==="secretBtn"
){


celebrate();


}



});







console.log(
"✨ PART 3 READY"
);
/*========================================================
                    PART 4
          ENDING + SECRET + FINAL EFFECTS
========================================================*/


/*========================================================
                    END PAGE
========================================================*/


const endBtn =
document.getElementById("endBtn");



if(endBtn){


endBtn.addEventListener(
"click",
()=>{


showPage(
"endPage"
);



endingAnimation();



});


}







function endingAnimation(){



const card =
document.querySelector(".endCard");



if(card){


card.style.opacity="0";

card.style.transform=
"scale(.85) translateY(40px)";



setTimeout(()=>{


card.style.transition=
"all 1.2s ease";


card.style.opacity="1";


card.style.transform=
"scale(1) translateY(0)";



},200);



}



createFireflies();



heartExplosion();



}







/*========================================================
                    FIREFLIES
========================================================*/


function createFireflies(){



const page =
document.getElementById("endPage");



if(!page)return;



for(let i=0;i<35;i++){



const fire =
document.createElement("span");



fire.innerHTML="✨";


fire.style.position="absolute";


fire.style.left =
Math.random()*100+"%";


fire.style.top =
Math.random()*100+"%";


fire.style.fontSize =
10+Math.random()*20+"px";


fire.style.opacity=".7";


page.appendChild(fire);



const move = ()=>{


fire.animate(

[

{
transform:"translateY(0)",
opacity:.7
},

{
transform:
`translateY(-${80+Math.random()*120}px)`,
opacity:0
}

],

{

duration:
3000+Math.random()*3000,

iterations:Infinity

}

);


};


move();



}



}








/*========================================================
                    HEART EXPLOSION
========================================================*/


function heartExplosion(){



if(!window.confetti)return;



confetti({

particleCount:200,

spread:160,

origin:{

y:.55

}


});



for(let i=0;i<25;i++){



const heart =
document.createElement("div");



heart.innerHTML="❤️";


heart.style.position="fixed";


heart.style.left="50%";


heart.style.top="50%";


heart.style.fontSize="25px";


heart.style.zIndex="9999";


heart.style.pointerEvents="none";


document.body.appendChild(heart);



const x =
(Math.random()-.5)*600;


const y =
(Math.random()-.5)*600;



heart.animate(

[

{

transform:"translate(-50%,-50%) scale(1)",

opacity:1

},

{

transform:
`translate(${x}px,${y}px) scale(2)`,

opacity:0

}

],

{

duration:1800,

easing:"ease-out"

}

);



setTimeout(()=>{


heart.remove();


},2000);



}



}








/*========================================================
                    SECRET PAGE
========================================================*/


const secretBtn =
document.getElementById("secretBtn");



if(secretBtn){


secretBtn.addEventListener(
"click",
()=>{


showPage(
"secretPage"
);



secretAnimation();



});


}







function secretAnimation(){



const card =
document.querySelector(".secretCard");



if(card){



card.style.opacity="0";


card.style.transform=
"scale(.5)";



setTimeout(()=>{


card.style.transition=
"all 1.5s cubic-bezier(.2,.8,.2,1)";


card.style.opacity="1";


card.style.transform=
"scale(1)";



},200);



}



heartExplosion();



}








/*========================================================
                SECRET NAME CLICK
========================================================*/


const secretName =
document.getElementById("secretName");



if(secretName){



let clicks=0;



secretName.addEventListener(
"click",
()=>{


clicks++;



if(clicks>=5){


secretAnimation();



clicks=0;



}



});


}







/*========================================================
                    GLOBAL HEART CLICK
========================================================*/


document.addEventListener(
"click",
(e)=>{


const heart =
document.createElement("span");



heart.innerHTML="❤️";


heart.style.position="fixed";


heart.style.left =
e.clientX+"px";


heart.style.top =
e.clientY+"px";


heart.style.pointerEvents="none";


heart.style.zIndex="9999";


document.body.appendChild(heart);



heart.animate(

[

{

transform:"scale(1)",

opacity:1

},

{

transform:
"translateY(-100px) scale(1.8)",

opacity:0

}

],

{

duration:1200

}

);



setTimeout(()=>{


heart.remove();


},1300);



});







/*========================================================
                    MOBILE TOUCH FIX
========================================================*/


document.addEventListener(
"touchstart",
()=>{


document.body.style.cursor="none";


},
{
passive:true
}

);






console.log(
"❤️ COMPLETE RITHIIII EXPERIENCE READY"
);



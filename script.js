// ============================================
// PAGE NAVIGATION
// ============================================

const pages = document.querySelectorAll(".page");

function showPage(index){

    pages.forEach(page=>page.classList.remove("active"));

    pages[index].classList.add("active");

}

// ============================================
// BUTTONS
// ============================================

const startBtn=document.getElementById("startBtn");
const thankBtn=document.getElementById("thankBtn");
const replayBtn=document.getElementById("replayBtn");

startBtn.onclick=()=>showPage(1);

thankBtn.onclick=()=>{

    showPage(2);

    createBalloons();
    createFlowers();
    startFireworks();

}

replayBtn.onclick=()=>{

    location.reload();

}

// ============================================
// TYPEWRITER EFFECT
// ============================================

const message=

`Every friendship has a beautiful story.

Ours Friendship is starts from Hostel Room and continues till now.

Thank you for being my biggest support,
and Love u Bro.

Happy Friendship Day ❤️`;

const typing=document.getElementById("typingText");

let charIndex=0;

function typeWriter(){

    if(charIndex<message.length){

        typing.innerHTML+=message.charAt(charIndex);

        charIndex++;

        setTimeout(typeWriter,45);

    }

}

typeWriter();

// ============================================
// MUSIC
// ============================================

const music=document.getElementById("bgMusic");
const musicBtn=document.getElementById("musicBtn");

let playing=false;

musicBtn.onclick=()=>{

if(!playing){

music.play();

playing=true;

musicBtn.innerHTML='<i class="fa-solid fa-volume-high"></i>';

}

else{

music.pause();

playing=false;

musicBtn.innerHTML='<i class="fa-solid fa-music"></i>';

}

};

// ============================================
// STARS
// ============================================

const stars=document.getElementById("stars");

for(let i=0;i<180;i++){

const star=document.createElement("div");

star.className="star";

star.style.left=Math.random()*100+"%";

star.style.top=Math.random()*100+"%";

star.style.animationDelay=Math.random()*5+"s";

stars.appendChild(star);

}

// ============================================
// FLOATING HEARTS
// ============================================

const heartContainer=document.getElementById("hearts-container");

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"%";

heart.style.fontSize=(20+Math.random()*30)+"px";

heart.style.animationDuration=(4+Math.random()*4)+"s";

heartContainer.appendChild(heart);

setTimeout(()=>{

heart.remove();

},8000);

}

setInterval(createHeart,300);

// ============================================
// CONFETTI
// ============================================

const confettiContainer=document.getElementById("confetti-container");

const colors=[

"#ff4081",
"#ffeb3b",
"#00e5ff",
"#4caf50",
"#ffffff",
"#ff9800",
"#9c27b0"

];

function createConfetti(){

const piece=document.createElement("div");

piece.className="confetti";

piece.style.left=Math.random()*100+"%";

piece.style.background=

colors[Math.floor(Math.random()*colors.length)];

piece.style.animationDuration=

(3+Math.random()*3)+"s";

piece.style.transform=

`rotate(${Math.random()*360}deg)`;

confettiContainer.appendChild(piece);

setTimeout(()=>{

piece.remove();

},7000);

}

setInterval(createConfetti,120);
// ============================================
// IMAGE CAROUSEL
// ============================================

const slides = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentSlide = 0;

function showSlide(index){

    slides.forEach((slide)=>{
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");

}

function nextSlide(){

    currentSlide++;

    if(currentSlide >= slides.length){
        currentSlide = 0;
    }

    showSlide(currentSlide);

}

function prevSlide(){

    currentSlide--;

    if(currentSlide < 0){
        currentSlide = slides.length - 1;
    }

    showSlide(currentSlide);

}

nextBtn.addEventListener("click",nextSlide);
prevBtn.addEventListener("click",prevSlide);

// Auto Slide Every 4 Seconds
setInterval(nextSlide,4000);

// ============================================
// BALLOONS
// ============================================

const balloonContainer = document.getElementById("balloons");

const balloonColors=[
"#ff4d6d",
"#ffb703",
"#3a86ff",
"#06d6a0",
"#8338ec",
"#ff006e"
];

function createBalloons(){

    for(let i=0;i<20;i++){

        const balloon=document.createElement("div");

        balloon.className="balloon";

        balloon.style.left=Math.random()*100+"%";

        balloon.style.background=
        balloonColors[
        Math.floor(Math.random()*balloonColors.length)
        ];

        balloon.style.animationDuration=
        (8+Math.random()*6)+"s";

        balloon.style.animationDelay=
        Math.random()*5+"s";

        balloonContainer.appendChild(balloon);

    }

}

// ============================================
// FLOWERS
// ============================================

const flowerContainer=document.getElementById("flowers");

const flowerEmoji=[

"🌸",
"🌺",
"🌼",
"💮",
"🌷"

];

function createFlowers(){

    setInterval(()=>{

        const flower=document.createElement("div");

        flower.className="flower";

        flower.innerHTML=
        flowerEmoji[
        Math.floor(Math.random()*flowerEmoji.length)
        ];

        flower.style.left=
        Math.random()*100+"%";

        flower.style.fontSize=
        (20+Math.random()*25)+"px";

        flower.style.animationDuration=
        (5+Math.random()*5)+"s";

        flowerContainer.appendChild(flower);

        setTimeout(()=>{

            flower.remove();

        },10000);

    },250);

}

// ============================================
// MOUSE SPARKLE EFFECT
// ============================================

const sparkleContainer=document.getElementById("sparkles");

document.addEventListener("mousemove",(e)=>{

    const spark=document.createElement("div");

    spark.className="spark";

    spark.style.left=e.clientX+"px";
    spark.style.top=e.clientY+"px";

    spark.style.background=
    `hsl(${Math.random()*360},100%,70%)`;

    sparkleContainer.appendChild(spark);

    setTimeout(()=>{

        spark.remove();

    },700);

});

// ============================================
// SMOOTH PAGE TRANSITION
// ============================================

function changePage(pageNo){

    pages.forEach(page=>{

        page.style.opacity="0";

        page.style.transform="scale(.95)";

    });

    setTimeout(()=>{

        pages.forEach(page=>{

            page.classList.remove("active");

        });

        pages[pageNo].classList.add("active");

        pages[pageNo].style.opacity="1";

        pages[pageNo].style.transform="scale(1)";

    },500);

}

// Replace Previous Navigation

startBtn.onclick=()=>{

    changePage(1);

}

thankBtn.onclick=()=>{

    changePage(2);

    createBalloons();

    createFlowers();

    startFireworks();

}
// ============================================
// FIREWORKS SYSTEM
// ============================================

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");


function resizeCanvas(){

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

resizeCanvas();


window.addEventListener(
"resize",
resizeCanvas
);


// Firework particles

let particles=[];


class Particle{

    constructor(x,y,color){

        this.x=x;
        this.y=y;

        this.color=color;

        this.size=Math.random()*4+1;

        this.speedX=
        (Math.random()-0.5)*8;

        this.speedY=
        (Math.random()-0.5)*8;

        this.alpha=1;

    }


    update(){

        this.x+=this.speedX;

        this.y+=this.speedY;


        this.alpha-=0.015;


    }


    draw(){

        ctx.save();

        ctx.globalAlpha=this.alpha;

        ctx.fillStyle=this.color;

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI*2
        );

        ctx.fill();

        ctx.restore();

    }

}



// Create explosion

function createExplosion(x,y){


    const colors=[

        "#ff004f",
        "#ffbe0b",
        "#00f5d4",
        "#8338ec",
        "#ffffff",
        "#fb5607"

    ];


    for(let i=0;i<80;i++){


        particles.push(

            new Particle(

                x,
                y,

                colors[
                Math.floor(
                Math.random()*colors.length
                )
                ]

            )

        );

    }


}



// Animate fireworks

function animateFireworks(){


    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    particles.forEach(

        (particle,index)=>{


            particle.update();

            particle.draw();


            if(particle.alpha<=0){

                particles.splice(
                    index,
                    1
                );

            }


        }

    );


    requestAnimationFrame(
        animateFireworks
    );

}


animateFireworks();



// Start fireworks show

function startFireworks(){


    particles=[];


    let count=0;


    const interval=setInterval(()=>{


        let x=Math.random()
        *canvas.width;


        let y=Math.random()
        *(canvas.height/2);



        createExplosion(
            x,
            y
        );


        count++;


        if(count>=15){

            clearInterval(interval);

        }


    },500);


}



// ============================================
// GRAND CELEBRATION EFFECT
// ============================================


function celebration(){


    createConfetti();


    createHeart();


    createBalloons();


    createFlowers();


    startFireworks();


}



// ============================================
// REPLAY BUTTON
// ============================================


if(replayBtn){


replayBtn.addEventListener(
"click",
()=>{


    changePage(0);


    setTimeout(()=>{


        celebration();


    },500);


});


}



// ============================================
// INITIAL WEBSITE START
// ============================================


window.onload=()=>{


    // Create initial hearts

    for(let i=0;i<20;i++){

        createHeart();

    }


    // Start background music after click

    document.body.addEventListener(
    "click",
    ()=>{

        if(!playing){

            music.play()
            .catch(()=>{});

        }

    },
    {
        once:true
    });


};
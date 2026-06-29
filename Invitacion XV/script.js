/*=========================================================
        INVITACIÓN PREMIUM XV AÑOS
        PARTE 1
=========================================================*/


//=========================================================
// ABRIR INVITACIÓN
//=========================================================

const openBtn = document.getElementById("openInvitation");
const contenido = document.getElementById("contenido");
const hero = document.querySelector(".hero");


openBtn.addEventListener("click", () => {

    hero.style.height = "0";
    hero.style.opacity = "0";
    hero.style.overflow = "hidden";

    setTimeout(() => {

        hero.style.display = "none";

        contenido.style.display = "block";

music.play();

playing = true;

musicBtn.innerHTML =
'<i class="fa-solid fa-pause"></i>';

contenido.scrollIntoView({

    behavior:"smooth"

});

    },800);

});


//=========================================================
// MÚSICA
//=========================================================

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

let playing = false;

musicBtn.addEventListener("click",()=>{

    if(playing){

        music.pause();

        musicBtn.innerHTML =
        '<i class="fa-solid fa-music"></i>';

    }

    else{

        music.play();

playing = true;

musicBtn.innerHTML =
'<i class="fa-solid fa-pause"></i>';
    }

    playing=!playing;

});


//=========================================================
// CUENTA REGRESIVA
//=========================================================

const eventDate = new Date("September 12, 2026 17:00:00");

function countdown(){

    const now = new Date();

    const diff = eventDate - now;

    if(diff<=0){

        document.getElementById("days").textContent =
String(days).padStart(2,"0");

document.getElementById("hours").textContent =
String(hours).padStart(2,"0");

document.getElementById("minutes").textContent =
String(minutes).padStart(2,"0");

document.getElementById("seconds").textContent =
String(seconds).padStart(2,"0");
        return;

    }

    const days=Math.floor(diff/1000/60/60/24);

    const hours=Math.floor(diff/1000/60/60)%24;

    const minutes=Math.floor(diff/1000/60)%60;

    const seconds=Math.floor(diff/1000)%60;

    document.getElementById("days").innerHTML=days;

    document.getElementById("hours").innerHTML=hours;

    document.getElementById("minutes").innerHTML=minutes;

    document.getElementById("seconds").innerHTML=seconds;

}

setInterval(countdown,1000);

countdown();


//=========================================================
// REVEAL
//=========================================================

function reveal(){

    let reveals=document.querySelectorAll(".reveal");

    reveals.forEach((element)=>{

        let windowHeight=window.innerHeight;

        let top=element.getBoundingClientRect().top;

        let visible=120;

        if(top<windowHeight-visible){

            element.classList.add("active");

        }

    });

}

window.addEventListener("scroll",reveal);

reveal();


//=========================================================
// BARRA SUPERIOR
//=========================================================

window.addEventListener("scroll",()=>{

    let scroll=document.documentElement.scrollTop;

    let height=document.documentElement.scrollHeight-document.documentElement.clientHeight;

    let porcentaje=(scroll/height)*100;

    document.getElementById("progressBar").style.width=
    porcentaje+"%";

});


//=========================================================
// BOTÓN ARRIBA
//=========================================================

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }

});

topBtn.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};
/*=========================================================
        INVITACIÓN PREMIUM XV AÑOS
        PARTE 2
        PARTÍCULAS • DESTELLOS • MARIPOSAS
=========================================================*/


//=========================================================
// PARTÍCULAS
//=========================================================

const particles = document.getElementById("particles");

function createParticle() {

    const particle = document.createElement("div");

    particle.classList.add("particle");

    const size = Math.random() * 8 + 3;

    particle.style.width = size + "px";
    particle.style.height = size + "px";

    particle.style.left = Math.random() * 100 + "%";

    particle.style.animationDuration =
        (Math.random() * 8 + 8) + "s";

    particle.style.opacity = Math.random();

    particles.appendChild(particle);

    setTimeout(() => {

        particle.remove();

    },16000);

}

setInterval(createParticle,250);



//=========================================================
// DESTELLOS
//=========================================================

const sparkles = document.getElementById("sparkles");

function createSparkle(){

    const sparkle = document.createElement("div");

    sparkle.classList.add("sparkle");

    sparkle.style.left = Math.random()*100+"%";

    sparkle.style.top = Math.random()*100+"%";

    sparkle.style.animationDuration =
        (Math.random()*2+2)+"s";

    sparkles.appendChild(sparkle);

    setTimeout(()=>{

        sparkle.remove();

    },4000);

}

setInterval(createSparkle,500);



//=========================================================
// MARIPOSAS
//=========================================================

const butterflyContainer =
document.getElementById("butterflies");

function createButterfly(){

    const butterfly =
    document.createElement("div");

    butterfly.classList.add("butterfly");

    butterfly.style.backgroundImage =
    "url('mariposa.png')";

    butterfly.style.top =
    Math.random()*80+"%";

    butterfly.style.left="-80px";

    butterfly.style.animationDuration =
    (Math.random()*10+18)+"s";

    butterfly.style.animationDelay =
    (Math.random()*2)+"s";

    butterfly.style.transform =
    "scale("+(Math.random()*0.4+1.1)+")";

    butterflyContainer.appendChild(butterfly);

    setTimeout(()=>{

        butterfly.remove();

    },30000);

}

setInterval(createButterfly,5000);



//=========================================================
// PARALLAX HERO
//=========================================================

window.addEventListener("scroll",()=>{

    let scroll = window.pageYOffset;

    hero.style.backgroundPositionY =
    scroll * 0.4 + "px";

});



//=========================================================
// EFECTO BOTONES
//=========================================================

document.querySelectorAll(".btn").forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.transform="translateY(-6px) scale(1.05)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform="translateY(0px)";

    });

});



//=========================================================
// APARICIÓN SUAVE DEL HERO
//=========================================================

window.addEventListener("load",()=>{

    hero.style.opacity="0";

    hero.style.transform="scale(.95)";

    setTimeout(()=>{

        hero.style.transition="1.5s";

        hero.style.opacity="1";

        hero.style.transform="scale(1)";

    },300);

});



//=========================================================
// EFECTO BRILLO EN TARJETAS
//=========================================================

document.querySelectorAll(".glass-card").forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        card.style.background =
        `radial-gradient(circle at ${x}px ${y}px,
        rgba(255,255,255,.28),
        rgba(255,255,255,.14))`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.background =
        "rgba(255,255,255,.16)";

    });

});



//=========================================================
// MENSAJE CONSOLA
//=========================================================

console.log(
"%c✨ Invitación Premium cargada correctamente ✨",
"color:#3E8ED0;font-size:18px;font-weight:bold;"
);
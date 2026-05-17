
// TYPING EFFECT

const typing = document.querySelector(".typing");

const words = [
    "Java Full Stack Developer",
    "Frontend Developer",
    "Backend Developer",
    "UI Designer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect(){

    const currentWord = words[wordIndex];

    if(isDeleting){
        typing.textContent =
        currentWord.substring(0, charIndex--);
    }
    else{
        typing.textContent =
        currentWord.substring(0, charIndex++);
    }

    if(!isDeleting && charIndex === currentWord.length){

        isDeleting = true;

        setTimeout(typeEffect, 1000);

        return;
    }

    if(isDeleting && charIndex === 0){

        isDeleting = false;

        wordIndex = (wordIndex + 1) % words.length;
    }

    setTimeout(typeEffect, isDeleting ? 60 : 120);

}

typeEffect();


// MOBILE MENU

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.onclick = () => {
    navLinks.classList.toggle("active");
};


// THEME TOGGLE

const themeToggle = document.querySelector(".theme-toggle");

// LOAD SAVED THEME

if(localStorage.getItem("theme") === "light"){

    document.body.classList.add("light-mode");

    const icon =
    themeToggle.querySelector("i");

    const text =
    themeToggle.querySelector("span");

    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");

    text.textContent = "Light";

    const profilePic =
    document.getElementById("profile-pic");

    profilePic.src =
    "images/light-avatar.png";

}

themeToggle.onclick = () => {

    document.body.classList.toggle("light-mode");

    const icon = themeToggle.querySelector("i");
    const text = themeToggle.querySelector("span");

    const profilePic =
    document.getElementById("profile-pic");

    if(document.body.classList.contains("light-mode")){

        localStorage.setItem("theme", "light");

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

        text.textContent = "Light";

        profilePic.src =
        "images/light-avatar.png";

    }
    else{

        localStorage.setItem("theme", "dark");

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

        text.textContent = "Dark";

        profilePic.src =
        "images/dark-avatar.png";

    }

};


// SCROLL REVEAL

ScrollReveal({
    distance: '80px',
    duration: 2000,
    delay: 200
});

ScrollReveal().reveal('.content', {
    origin: 'left'
});

ScrollReveal().reveal('.image-box', {
    origin: 'right'
});

ScrollReveal().reveal('.section h2', {
    origin: 'top'
});

ScrollReveal().reveal('.card, .project-card', {
    origin: 'bottom',
    interval: 200
});


// ACTIVE NAVBAR LINKS

const sections = document.querySelectorAll("section");

const navItems =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if(pageYOffset >= sectionTop - 200){

            current =
            section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href")
        .includes(current)){

            link.classList.add("active");
        }

    });

});


// CURSOR GLOW

const cursorGlow =
document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {

    cursorGlow.style.left =
    e.clientX + "px";

    cursorGlow.style.top =
    e.clientY + "px";

});


// LOADER

window.addEventListener("load", () => {

    const loader =
    document.querySelector(".loader");

    setTimeout(() => {

        loader.classList.add("hidden");

    }, 1200);

});


// COUNTER

const counters =
document.querySelectorAll(".counter");

counters.forEach(counter => {

    counter.innerText = "0";

    const updateCounter = () => {

        const target =
        +counter.getAttribute("data-target");

        const current =
        +counter.innerText;

        const increment = target / 100;

        if(current < target){

            counter.innerText =
            `${Math.ceil(current + increment)}`;

            setTimeout(updateCounter, 20);

        }
        else{

            counter.innerText = target;
        }

    };

    updateCounter();

});


// SCROLL TO TOP BUTTON

const scrollBtn =
document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        scrollBtn.style.display = "block";
    }
    else{

        scrollBtn.style.display = "none";
    }

});

scrollBtn.onclick = () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

};


// CUSTOM CURSOR

// CUSTOM CURSOR

const cursor =
document.querySelector(".custom-cursor");

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";

    cursor.style.top = e.clientY + "px";

});

document.querySelectorAll("a, button").forEach(item => {

    item.addEventListener("mouseenter", () => {

        cursor.style.width = "45px";

        cursor.style.height = "45px";

        if(document.body.classList.contains("light-mode")){

            cursor.style.background =
            "rgba(255,79,163,0.18)";
        }
        else{

            cursor.style.background =
            "rgba(0,255,255,0.15)";
        }

    });

    item.addEventListener("mouseleave", () => {

        cursor.style.width = "22px";

        cursor.style.height = "22px";

        cursor.style.background = "transparent";

    });

});


particlesJS("particles-js", {

    particles: {

        number: {
            value: 60
        },

        color: {
            value: "#00ffff"
        },

        shape: {
            type: "circle"
        },

        opacity: {
            value: 0.3
        },

        size: {
            value: 3
        },

        move: {
            enable: true,
            speed: 2
        }

    }

});




themeToggle.addEventListener("click", () => {

    if(document.body.classList.contains("light-mode")){

        pJSDom[0].pJS.particles.color.value =
        "#ff4fa3";
    }
    else{

        pJSDom[0].pJS.particles.color.value =
        "#00ffff";
    }

    pJSDom[0].pJS.fn.particlesRefresh();

});


// EMAILJS

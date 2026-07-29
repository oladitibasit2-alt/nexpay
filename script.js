const button = document.querySelector(".started");

button.addEventListener("click", function() {
    alert("Welcome to Nexpay!");
});

// trusted hidden
            

window.addEventListener("DOMContentLoaded", () =>{

const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entries) => {

        if (entries.isIntersecting) {
            entries.target.classList.add("show");
        }

    });
});

hiddenElements.forEach((el) => observer.observe(el));

});

// const hidden = document.querySelector(".hidden");

// function hiddenselections (){
//     hidden.forEach(section => {
//         const windowHeight = window.innerHeight;
//         const sectionTop = getBoundingClientRect().top;
//         const revealPoint = 150;

//         if (sectionTop < windowHeight - revealPoint) {
//             section.classList.add("active");
//         }
//     });
// }

// window.addEventListener("scroll", revealSections);
// revealSections();


// counter

const counters = document.querySelectorAll(".counter");

counters.forEach(counter =>{

    const updateCounter = () => {

        const target = Number(counter.dataset.target);
        const current = Number(counter.innerText);

        const increment = target / 100;
        

        if (current < target) {
            counter.innerText = Math.ceil(current + increment);

            setTimeout(updateCounter, 20);

        } else {
            counter.innerText = target;
        }
        
    };

    updateCounter();

});





const text = "Fast, Secure & Smart Payments";

let i=0;

function typing(){
    if(i<text.length){
        document.getElementById("typing").innerHTML+=text.charAt(i);

        i++;

        setTimeout(typing, 500);
    }
}
typing();




const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
        header.classList.add("sticky");
    } else {
        header.classList.remove("sticky");
    }
});

// bars

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active")
});









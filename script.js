// script.js

// ==========================
// Page Loading Animation
// ==========================

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    setTimeout(() => {

        loader.classList.add("hide");

    }, 800);

});




// ==========================
// Smooth Scrolling Navigation
// ==========================

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", function(event){

        event.preventDefault();

        const section = document.querySelector(
            this.getAttribute("href")
        );

        section.scrollIntoView({

            behavior: "smooth"

        });

    });

});





// ==========================
// Fade In Sections On Scroll
// ==========================

const fadeElements = document.querySelectorAll(
    ".fade-section"
);



const observer = new IntersectionObserver(

(entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},

{

    threshold:0.15

}

);



fadeElements.forEach(element => {

    observer.observe(element);

});






// ==========================
// Project Card Interaction
// ==========================

const projectCards = document.querySelectorAll(
    ".project-card"
);



projectCards.forEach(card => {


    card.addEventListener("mouseenter", () => {

        card.style.transform =
        "translateY(-12px) scale(1.03)";

    });



    card.addEventListener("mouseleave", () => {

        card.style.transform =
        "translateY(0) scale(1)";

    });



});







// ==========================
// Animated Button Effects
// ==========================


const buttons = document.querySelectorAll(
    ".project-card button, .main-button"
);



buttons.forEach(button => {


    button.addEventListener("click", () => {


        button.style.transform =
        "scale(.92)";


        setTimeout(() => {


            button.style.transform =
            "";


        },150);


    });


});







// ==========================
// Floating Mouse Background Effect
// ==========================


const shapes = document.querySelectorAll(
    ".floating-shape"
);



document.addEventListener(
"mousemove",
(event) => {


    const x =
    event.clientX / window.innerWidth;


    const y =
    event.clientY / window.innerHeight;



    shapes.forEach((shape,index)=>{


        const movement =
        (index + 1) * 15;



        shape.style.transform =
        `
        translate(
        ${x * movement}px,
        ${y * movement}px
        )
        `;


    });



});







// ==========================
// Dynamic Gradient Movement
// ==========================


let position = 0;


function animateBackground(){


    position += .2;


    document.body.style.backgroundPosition =
    `${position}px ${position}px`;



    requestAnimationFrame(
        animateBackground
    );


}


animateBackground();

// ==========================
// Typing Effect For Hero Text
// ==========================


const subtitle =
document.querySelector(".hero h2");


const originalText =
subtitle.textContent;


subtitle.textContent = "";



let index = 0;



function typeText(){


    if(index < originalText.length){


        subtitle.textContent +=
        originalText.charAt(index);


        index++;


        setTimeout(
            typeText,
            45
        );


    }


}



setTimeout(
    typeText,
    1200
);






// ==========================
// Add Current Year Automatically
// ==========================


const footerText =
document.querySelector("footer p");



if(footerText){


    const year =
    new Date().getFullYear();



    footerText.innerHTML =
    `© ${year} Samara | Web Developer Portfolio`;


}
// Register GSAP ScrollTrigger

gsap.registerPlugin(ScrollTrigger);



// =========================
// Navbar Animation
// =========================

gsap.from(".navbar", {

    y:-80,

    opacity:0,

    duration:1

});





// =========================
// Hero Animation
// =========================


gsap.from(".hero h1", {

    y:80,

    opacity:0,

    duration:1,

    delay:.3

});


gsap.from(".hero h2", {

    y:50,

    opacity:0,

    duration:1,

    delay:.5

});


gsap.from(".hero p", {

    y:40,

    opacity:0,

    duration:1,

    delay:.7

});


gsap.from(".profile", {

    scale:0,

    opacity:0,

    duration:1,

    delay:.5

});





// =========================
// About Animation
// =========================


gsap.from(".about-img", {

    scrollTrigger:{

        trigger:".about-section",

        start:"top 80%"

    },


    x:-100,

    opacity:0,

    duration:1

});



gsap.from(".about-section h1", {

    scrollTrigger:{

        trigger:".about-section",

        start:"top 80%"

    },


    y:50,

    opacity:0,

    duration:1

});





// =========================
// Skills Animation
// =========================


gsap.from(".badge", {

    scrollTrigger:{

        trigger:".skills",

        start:"top 80%"

    },


    scale:0,

    opacity:0,

    stagger:.1,

    duration:.5

});





// =========================
// Projects Animation
// =========================


gsap.from(".project-card", {

    scrollTrigger:{

        trigger:".projects-section",

        start:"top 80%"

    },


    y:100,

    opacity:0,

    stagger:.2,

    duration:1

});





// =========================
// Contact Animation
// =========================


gsap.from(".contact-card", {

    scrollTrigger:{

        trigger:".contact-section",

        start:"top 80%"

    },


    x:100,

    opacity:0,

    duration:1

});





// =========================
// Footer Animation
// =========================


gsap.from(".footer", {

    scrollTrigger:{

        trigger:".footer",

        start:"top 90%"

    },


    y:50,

    opacity:0,

    duration:1

});
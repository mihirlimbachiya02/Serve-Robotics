const locomotiveScroll = new LocomotiveScroll();

let lastscroll = 0;


//navbar scroll
window.addEventListener("scroll", () => {
    let currentScroll = window.pageYOffset;
    if (currentScroll > 200) {
        if (currentScroll > lastscroll) {
            gsap.to("header", { y: -100 });
        } else {
            gsap.to("header", { y: 0 });
        }
    } else {
        gsap.to("header", { y: 0 });
    }

    lastscroll = currentScroll;
});



//about section picture zoom-in and zoom-out
var tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".about",
        start: "top top",
        end: "+=80",
        scrub: 2,
        pin: true,
    },
});

tl.to(".about svg", {
    scale: "0.6",
    filter: "blur(30px)",
});



//about section text apears 
let para = document.querySelector(".about .para");

para.innerHTML = para.textContent
    .split("")
    .map((char) => (char === " " ? " " : `<span>${char}</span>`))
    .join("");

gsap.from(".para span", {
    opacity: 0,
    stagger: 0.05,
    scrollTrigger: {
        trigger: ".para",
        start: "top 40%",
        end: "top 40%",
        scrub: 5,
    },
});



//vision section left-side bar fill, text and img change
let progress = gsap.timeline({
    scrollTrigger: {
        trigger: ".vision",
        start: "top top",
        end: "+=2000",
        pin: true,
        scrub: 2,
    },
});

progress
    .to(
        ".progress-bar-line img",
        {
            top: "100%",
            duration: 4,
        },
        "mihir",
    )

    .to(
        ".progress-fill",
        {
            height: "100%",
            duration: 4,
        },
        "mihir",
    )

    .to(
        ".vtc1",
        {
            opacity: 0,
        },
        0.4,
    )

    .to(
        ".vtc2",
        {
            y: -50,
            opacity: 1,
        },
        0.4,
    )

    .to(
        ".img-scroll",
        {
            y: "-80vh",
            duration: 0.5,
            ease: "none",
        },
        0.4,
    )

    .to(
        ".vtc2",
        {
            opacity: 0,
        },
        1.4,
    )

    .to(
        ".vtc3",
        {
            y: -50,
            opacity: 1,
        },
        1.4,
    )
    .to(
        ".img-scroll",
        {
            y: "-160vh",
            duration: 0.5,
            ease: "none",
        },
        1.4,
    )

    .to(
        ".vtc3",
        {
            opacity: 0,
        },
        2.4,
    )

    .to(
        ".vtc4",
        {
            y: -50,
            opacity: 1,
        },
        2.4,
    )

    .to(
        ".img-scroll",
        {
            y: "-240vh",
            duration: 0.5,
            ease: "none",
        },
        2.4,
    );



//robo-info sections robo speed and information changes
gsap.registerPlugin(ScrollTrigger);

gsap.to(".count1", {
    textContent: 13,
    duration: 2,
    ease: "power1.out",
    snap: { textContent: 1 },
    scrollTrigger: {
        trigger: ".robo-info",
        start: "top 10%",
        once: true, 
    },
});

gsap.to(".count2", {
    textContent: 11,
    duration: 2,
    ease: "power1.out",
    snap: { textContent: 1 },
    scrollTrigger: {
        trigger: ".robo-info",
        start: "top 10%",
        once: true,
    },
});
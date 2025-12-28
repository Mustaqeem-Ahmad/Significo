
function homepageAnimation() {
    gsap.set(".mqslides",{scale:5})

const tl = gsap.timeline({
scrollTrigger: {
        trigger: ".home",
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        
        
    
    },
})

tl.to(".videodiv",{   
    '--clip':'0%',
    ease: Power2.out,
},'a')

tl.to(".mqslides", {   
     scale: 1,
    ease: Power2.out, 
},'a')

tl.to(".lft",{
    xPercent: -10,
    ease: Power4,
    stagger: 0.05,

},'b')

tl.to(".rgt",{
   xPercent: 10,
    ease: Power4,
    stagger: 0.05,
},'b')
}

function realpageAnimation() {

    
gsap.to(".slide", {
    scrollTrigger: {
        trigger: ".slides",
        start: "top top",
        end: "bottom bottum",
        scrub: 1,
        pin: true,
        
    },
    xPercent: -300 ,
    ease: Power4,
})
}

function teampageAnimation() {
    document.querySelectorAll('.listelem').forEach((elem) => {
    elem.addEventListener('mousemove',function(dets){
        
        gsap.to(this.querySelector('.picture'),{opacity: 1,x:gsap.utils.mapRange(0, window.innerWidth, -200, 200, dets.clientX), duration: 0.5, ease: Power4.out})
        gsap.to(this.querySelector('.bluelayer'),{opacity:1, duration: 1, ease: Power4.out})
    })
    elem.addEventListener('mouseleave',function(dets){
        gsap.to(this.querySelector('.picture'),{opacity: 0, duration: 0.5, ease: Power4.out})
         gsap.to(this.querySelector('.bluelayer'),{opacity:0, duration: 1, ease: Power4.out})
    })
})
}

function parapageAnimation(){
let clutter ="";

document.querySelector(".textpara")
.textContent.split("").forEach((e) => {

    clutter += `<span>${e}</span>`;
});

document.querySelector(".textpara").innerHTML = clutter;

gsap.set(".textpara span", { 
    opacity: 0.1,
    y: 50,
});

gsap.to(".textpara span", {
    scrollTrigger: {
        trigger: ".para",
        start: "top 50%",
        end: "bottom 80%",
        scrub: 0.5,
    },
    opacity: 1,
    y: 0,
    ease: Power4,
    stagger: 0.05,
});


}

function LocomotiveScroll() { (function () {
        const locomotiveScroll = new LocomotiveScroll();
    });}
   


function capsuleAnimation() {
    gsap.to(".capsule:nth-child(2)",{
        scrollTrigger: {
            trigger: ".capsules",
            start: "top 70%",
            end: "bottom 30%",
            scrub: 0.5,
           
        },
        y:0,
        ease: Power4,
    });
}

function bodyColorChange() {
    document.querySelectorAll(".section")
.forEach((e)=>{
 ScrollTrigger.create({
    trigger: e,
    start: "top 50%",
    end: "bottom 50%",
    onEnter: () => {
        document.body.setAttribute("theme",e.dataset.color)
    },
    onEnterBack: () => {
        document.body.setAttribute("theme",e.dataset.color);
    },
    
 })
})
}




LocomotiveScroll();
homepageAnimation();
realpageAnimation();
teampageAnimation();
parapageAnimation();
capsuleAnimation();
bodyColorChange();
// gsap.utils.mapRange is a utility function in GSAP (GreenSock Animation Platform)
// gsap.utils.mapRange is used to map a range of values to another range.


// gsap.utils.mapRange left me pura lejayenge to image thodi left jayenge or same right
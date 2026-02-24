gsap.registerPlugin(ScrollTrigger);

const letters = gsap.utils.toArray(".headline-letter");
const stats = gsap.utils.toArray(".stat");
const progressBar = document.querySelector(".progress-bar");

gsap.set(".progress-thumb", { yPercent: -50 }); 
gsap.set(".progress-fill", { width: "0%" }); 
gsap.set(stats, { y: 20 }); 

// Infinite subtle pulse effect for the progress thumb
gsap.to(".progress-thumb", {
  boxShadow: "0 0 15px 4px rgba(56, 189, 248, 0.6)",
  scale: 1.3,
  repeat: -1, 
  yoyo: true,
  duration: 0.8,
  ease: "power1.inOut"
});

// Create a timeline 
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "+=150%", 
    scrub: 0.5,
    pin: true,
  }
});

tl.to(".progress-thumb", {
  x: () => progressBar.clientWidth, // Moves progress thumb exactly the width of the bar
  ease: "none",
  duration: 1
}, 0);

// Create the filling effect
tl.to(".progress-fill", {
  width: "100%", 
  ease: "none",
  duration: 1
}, 0);

// Stagger Letter Glow Effect
tl.to(letters, {
  color: "#38bdf8", 
  textShadow: "0px 0px 7px rgba(56, 189, 248, 0.9)", 
  ease: "none",
  duration:0.1,
  stagger: {
    amount: 0.9 
  }
}, 0);

// Show Stats One-by-One 
tl.to(stats, {
  opacity: 1,
  y: 0, 
  stagger: 0.15, 
  ease: "power2.out",
  duration: 0.3
}, 0.25);
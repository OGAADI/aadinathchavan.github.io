gsap.registerPlugin(ScrollTrigger);

// Hero animation
gsap.from(".hero h1", {
  y: 80,
  opacity: 0,
  duration: 1
});

gsap.from(".hero p, .hero span", {
  y: 40,
  opacity: 0,
  delay: 0.3,
  stagger: 0.2
});

// Section animations
gsap.utils.toArray(".section").forEach(section => {
  gsap.from(section, {
    scrollTrigger: {
      trigger: section,
      start: "top 85%"
    },
    y: 80,
    opacity: 0,
    duration: 1
  });
});
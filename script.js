gsap.registerPlugin(ScrollTrigger);
gsap.from(".hero", {
  y: 80,
  opacity: 0,
  duration: 1.2,
  ease: "power4.out"
});
const splitTextElement = document.querySelector(".split");
splitTextElement.innerHTML = splitTextElement.textContent
  .split("")
  .map(character => {
    if (character === " ") return "&nbsp;";
    return `<span>${character}</span>`;
  })
  .join("");
gsap.from(".split span", {
  scrollTrigger: {
    trigger: ".split",
    start: "top 80%"
  },
  y: 40,
  opacity: 0,
  stagger: 0.05,
  duration: 0.8
});
const cardElements = gsap.utils.toArray(".card");
cardElements.forEach((cardElement) => {
  gsap.from(cardElement, {
    y: 150,
    opacity: 0,
    scrollTrigger: {
      trigger: cardElement,
      start: "top 80%",
      scrub: true
    }
  });
});
const magneticButton = document.querySelector(".magnetic");
magneticButton.addEventListener("mousemove", mouseEvent => {
  const buttonBounds = magneticButton.getBoundingClientRect();
  const cursorOffsetX =
    mouseEvent.clientX - buttonBounds.left - buttonBounds.width / 2;
  const cursorOffsetY =
    mouseEvent.clientY - buttonBounds.top - buttonBounds.height / 2;
  gsap.to(magneticButton, {
    x: cursorOffsetX * 0.3,
    y: cursorOffsetY * 0.3,
    duration: 0.3
  });
});
magneticButton.addEventListener("mouseleave", () => {
  gsap.to(magneticButton, {
    x: 0,
    y: 0,
    duration: 0.4
  });
});
const rotatingIconElements = gsap.utils.toArray(".icon");
rotatingIconElements.forEach((iconElement, iconIndex) => {
  gsap.to(iconElement, {
    rotation: 360,
    repeat: -1,
    duration: 2 + iconIndex,
    ease: "linear"
  });
});
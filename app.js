const rect = document.querySelector("#rect");

window.addEventListener("mousemove", function (details) {
  const bounds = rect.getBoundingClientRect();

  // Calculate new X position
  const xval = gsap.utils.mapRange(
    0,
    window.innerWidth,
    200 + bounds.width / 2,
    window.innerWidth - (200 + bounds.width / 2),
    details.clientX
  );

  // Animate rectangle movement
  gsap.to("#rect", {
    left: xval,
    ease: "power3.out",
    duration: 0.5
  });

  // Map mouse X to color intensity (0 to 255)
  const center = window.innerWidth / 2;
  let r = 255, g = 255, b = 255; // Start with white

  if (details.clientX < center) {
    // Going left → red increases, blue decreases
    const redIntensity = gsap.utils.mapRange(0, center, 255, 0, details.clientX);
    r = 255;
    g = redIntensity;
    b = redIntensity;
  } else {
    // Going right → blue increases, red decreases
    const blueIntensity = gsap.utils.mapRange(center, window.innerWidth, 255, 0, details.clientX);
    r = blueIntensity;
    g = blueIntensity;
    b = 255;
  }

  // Apply background color smoothly using gsap
  gsap.to(document.body, {
    backgroundColor: `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`,
    duration: 0.3,
    ease: "power2.out"
  });
});

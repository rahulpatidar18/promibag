const links = document.querySelectorAll(".scroll-link");
const navbar = document.querySelector(".navbar");

links.forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();

    const id = this.getAttribute("href");
    const section = document.querySelector(id);

    const navHeight = navbar.offsetHeight;

    // exact position (no extra gap)
    const sectionTop = section.offsetTop - navHeight;

    smoothScroll(sectionTop, 800);
  });
});


function smoothScroll(target, duration) {
  const start = window.scrollY;
  const distance = target - start;
  let startTime = null;

  function animation(currentTime) {
    if (!startTime) startTime = currentTime;
    const timeElapsed = currentTime - startTime;

    const progress = ease(timeElapsed, start, distance, duration);
    window.scrollTo(0, progress);

    if (timeElapsed < duration) requestAnimationFrame(animation);
  }

  function ease(t, b, c, d) {
    t /= d/2;
    if (t < 1) return c/2*t*t + b;
    t--;
    return -c/2 * (t*(t-2) - 1) + b;
  }

  requestAnimationFrame(animation);
}
// ================= ACTIVE NAV LINK ON SCROLL =================
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".scroll-link");

window.addEventListener("scroll", () => {
  let current = "";
  const navHeight = navbar.offsetHeight;

  sections.forEach(section => {
    const sectionTop = section.offsetTop - navHeight - 50;
    const sectionHeight = section.offsetHeight;

    if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});
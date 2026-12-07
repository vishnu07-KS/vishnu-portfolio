
// Scroll Animations

const elements = document.querySelectorAll(
    ".section-heading, .info-card, .project-card, .about-content"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        } else {
            entry.target.classList.remove("active");
        }

    });

}, {
    threshold: 0.1
});

elements.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
});


// Active Navigation

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

function updateNavigation() {

    let current = "home";

    sections.forEach((section) => {

        if (window.scrollY >= section.offsetTop - 200) {
            current = section.id;
        }

    });

    navLinks.forEach((link) => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + current
        );

    });
}

window.addEventListener("scroll", updateNavigation);
updateNavigation();

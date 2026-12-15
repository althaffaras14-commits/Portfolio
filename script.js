
// =====================================
// ALTHAF FARAS - PORTFOLIO JAVASCRIPT
// =====================================


// 1. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});


// 2. MOBILE NAVIGATION AUTO CLOSE

const navigationLinks = document.querySelectorAll(
    ".nav-links .nav-link"
);

const navigationMenu = document.getElementById("portfolioMenu");

navigationLinks.forEach(link => {

    link.addEventListener("click", () => {

        if (
            navigationMenu &&
            navigationMenu.classList.contains("show")
        ) {

            const menu = bootstrap.Collapse.getOrCreateInstance(
                navigationMenu
            );

            menu.hide();
        }

    });

});


// 3. ACTIVE NAVIGATION LINK

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {

            currentSection = section.getAttribute("id");

        }

    });

    navigationLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + currentSection
        ) {

            link.classList.add("active");

        }

    });

});

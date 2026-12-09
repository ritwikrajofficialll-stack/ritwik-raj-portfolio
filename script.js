
/* =========================================
   RITWIK RAJ — PERSONAL PORTFOLIO
   JavaScript Functionality
========================================= */


/* ========== 1. SELECT ELEMENTS ========== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");
const header = document.querySelector(".header");


/* ========== 2. MOBILE NAVIGATION ========== */

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });


    // Close menu after clicking a navigation link

    navItems.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });


    // Close menu when clicking outside

    document.addEventListener("click", (event) => {

        const clickedInsideMenu =
            navLinks.contains(event.target);

        const clickedToggle =
            menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            navLinks.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

}


/* ========== 3. NAVBAR SCROLL EFFECT ========== */

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "rgba(8, 8, 8, 0.96)";
        header.style.boxShadow = "0 5px 25px rgba(0,0,0,0.2)";

    } else {

        header.style.background = "rgba(8, 8, 8, 0.82)";
        header.style.boxShadow = "none";

    }

}, { passive: true });


/* ========== 4. ACTIVE NAVIGATION LINK ========== */

const sections = document.querySelectorAll("main section[id]");

const updateActiveLink = () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 160;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {

            currentSection = section.getAttribute("id");

        }

    });


    navItems.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === `#${currentSection}`
        ) {

            link.classList.add("active");

        }

    });

};

window.addEventListener("scroll", updateActiveLink, {
    passive: true
});

updateActiveLink();


/* ========== 5. SMOOTH ANCHOR SCROLLING ========== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


/* ========== 6. SCROLL REVEAL ANIMATIONS ========== */

// Add reveal styling dynamically

const revealStyle = document.createElement("style");

revealStyle.textContent = `

    .reveal {
        opacity: 0;
        transform: translateY(25px);
        transition:
            opacity 0.8s ease,
            transform 0.8s ease;
    }

    .reveal.visible {
        opacity: 1;
        transform: translateY(0);
    }

    @media (prefers-reduced-motion: reduce) {
        .reveal {
            opacity: 1;
            transform: none;
            transition: none;
        }
    }

`;

document.head.appendChild(revealStyle);


// Elements to animate

const revealElements = document.querySelectorAll(
    ".section-label, " +
    ".about-heading, " +
    ".about-content, " +
    ".info-card, " +
    ".expertise-card, " +
    ".project-card, " +
    ".journey-item, " +
    ".contact-content"
);


// Add reveal class

revealElements.forEach(element => {

    element.classList.add("reveal");

});


// Intersection Observer

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(element => {

        element.classList.add("visible");

    });

}


/* ========== 7. DYNAMIC FOOTER YEAR ========== */

const footerText = document.querySelector(".footer-content p");

if (footerText) {

    footerText.textContent =
        `© ${new Date().getFullYear()} Ritwik Raj. Crafted with purpose.`;

}


/* ========== 8. CONSOLE BRANDING ========== */

console.log(
    "%c RITWIK RAJ ",
    "background: #c6a45c; color: #080808; font-size: 20px; font-weight: bold; padding: 10px;"
);

console.log(
    "%c Building ideas into reality.",
    "color: #c6a45c; font-size: 13px;"
);

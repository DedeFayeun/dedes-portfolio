
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

});


const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function(item) {
    item.addEventListener("click", function() {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


const floatingNote = document.querySelector(".floating-note");

if (floatingNote) {
    function toggleFloatingNote() {
        if (window.scrollY > 350) {
            floatingNote.classList.add("show");
        } else {
            floatingNote.classList.remove("show");
        }
    }

    window.addEventListener("scroll", toggleFloatingNote);

    toggleFloatingNote();
}

const magazineStack = document.getElementById("magazineStack");

if (magazineStack) {
    const magazines = magazineStack.querySelectorAll(".magazine");

    const descriptionTitle = document.getElementById("magazineDescriptionTitle");
    const descriptionText = document.getElementById("magazineDescriptionText");

    const magazineContent = {
        writing: {
            title: "Writing",
            description: "A home for thoughts, experiences and my documentation of life's micro expressions."
        },

        technology: {
            title: "Technology",
            description: "Exploring web development, digital experiences and creative possibilities."
        },

        culture: {
            title: "Culture & Style",
            description: "Finding inspiration in fashion, beauty, art and Africa's evolving culture."
        }
    };

    magazines.forEach((magazine) => {
        magazine.addEventListener("click", () => {

            // First tap opens the stack on touch devices.
            if (window.matchMedia("(max-width: 768px)").matches &&
            !magazineStack.classList.contains("is-open")) {

                magazineStack.classList.add("is-open");
                return;
            }

            // Select the magazine and update its description.
            let selectedMagazine;

            if (magazine.classList.contains("magazine-writing")) {
                selectedMagazine = "writing";
            } else if (magazine.classList.contains("magazine-technology")) {
                selectedMagazine = "technology";
            } else {
                selectedMagazine = "culture";
            }

            descriptionTitle.textContent = magazineContent[selectedMagazine].title;
            descriptionText.textContent = magazineContent[selectedMagazine].description;

            magazines.forEach((item) => {
                item.setAttribute("aria-pressed", String(item === magazine));
            });
        });
    });
}



/* ==================================
   PORTFOLIO — SCROLL REVEAL
================================== */

const portfolioRevealItems = document.querySelectorAll(
    ".portfolio-projects .project-card, .portfolio-development .development-card"
);

if (portfolioRevealItems.length > 0) {
    if ("IntersectionObserver" in window) {
        const portfolioObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.1
            }
        );

        portfolioRevealItems.forEach((item) => {
            portfolioObserver.observe(item);
        });
    } else {
        portfolioRevealItems.forEach((item) => {
            item.classList.add("is-visible");
        });
    }
}



/* HOME PAGE — SMART MOBILE HEADER */

document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector("header");
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    
    // Run only on Home and Portfolio
    const isHome = document.querySelector("#home");
    const isPortfolio = document.querySelector(".portfolio-hero");
    const isWriting = document.querySelector(".writing-hero");

    if ((!isHome && !isPortfolio && !isWriting) || !header) return;



    let lastScrollY = window.scrollY;

    window.addEventListener("scroll", () => {
        if (window.innerWidth > 768) return;

        const currentScrollY = window.scrollY;

        // Keep header visible when menu is open
        if (navLinks?.classList.contains("active")) {
            header.classList.remove("header-hidden");
            lastScrollY = currentScrollY;
            return;
        }

        // Always show header near the top
        if (currentScrollY < 100) {
            header.classList.remove("header-hidden");
        }
        // Hide when scrolling down
        else if (currentScrollY > lastScrollY + 5) {
            header.classList.add("header-hidden");
        }
        // Reveal when scrolling up
        else if (currentScrollY < lastScrollY - 5) {
            header.classList.remove("header-hidden");
        }

        lastScrollY = currentScrollY;
    }, { passive: true });

    // Keep header visible when opening navigation
    menuToggle?.addEventListener("click", () => {
        header.classList.remove("header-hidden");
    });

    // Reset header on desktop
    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            header.classList.remove("header-hidden");
        }
    });
});

const exploreButton = document.getElementById("explore-button");

if (exploreButton) {
    exploreButton.addEventListener("click", function () {
        this.href = window.innerWidth <= 768
            ? "#explore-mobile"
            : "#about";
    });
}


/* CONTACT PAGE — LIQUID GLASS DOCK REVEAL */

const contactDock = document.querySelector(".contact-glass-dock");
const contactFooter = document.querySelector("body:has(.contact-glass-dock) footer");

if (contactDock && contactFooter) {
    const dockObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                contactDock.classList.toggle(
                    "is-visible",
                    entry.isIntersecting
                );
            });
        },
        {
            threshold: 0.1
        }
    );

    dockObserver.observe(contactFooter);
}


/* WRITING PAGE — MOBILE CAROUSEL PAUSE */

const publicationSlider = document.querySelector(".publication-slider");
const publicationTrack = document.querySelector(".publication-track");

if (publicationSlider && publicationTrack) {
    let resumeTimer;

    publicationSlider.addEventListener("touchstart", () => {
        if (window.innerWidth > 768) return;

        clearTimeout(resumeTimer);
        publicationTrack.style.animationPlayState = "paused";
    }, { passive: true });

    publicationSlider.addEventListener("touchend", () => {
        if (window.innerWidth > 768) return;

        clearTimeout(resumeTimer);

        resumeTimer = setTimeout(() => {
            publicationTrack.style.animationPlayState = "running";
        }, 3000);
    }, { passive: true });
}


// LIFE, LATELY — POLAROID INTERACTION

const lifeTrack = document.querySelector(".life-track");

document.querySelectorAll(".life-slide").forEach((photo) => {
    photo.addEventListener("click", () => {
        const wasOpen = photo.classList.contains("polaroid-active");

        document.querySelectorAll(".life-slide").forEach((slide) => {
            slide.classList.remove("polaroid-active");
        });

        if (!wasOpen) {
            photo.classList.add("polaroid-active");
            lifeTrack.style.animationPlayState = "paused";
        } else {
            lifeTrack.style.animationPlayState = "running";
        }
    });
});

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

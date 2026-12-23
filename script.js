
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

});

// CLOSE MOBILE MENU WHEN TAPPING OUTSIDE

document.addEventListener("click", (event) => {
    if (
        navLinks.classList.contains("active") &&
        !event.target.closest(".navbar")
    ) {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    }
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
const digitalExperiences = document.querySelector(".portfolio-development");

if (floatingNote && digitalExperiences) {
    function toggleFloatingNote() {
        const sectionEnd = digitalExperiences.getBoundingClientRect().bottom;

        const shouldShow =
            window.scrollY > 350 &&
            sectionEnd > window.innerHeight;

        floatingNote.classList.toggle("show", shouldShow);
    }

    window.addEventListener("scroll", toggleFloatingNote, { passive: true });
    window.addEventListener("resize", toggleFloatingNote);

    toggleFloatingNote();
}

const touchMagazine = window.matchMedia(
    "(max-width: 768px), (hover: none), (pointer: coarse)"
);
const magazineStack = document.getElementById("magazineStack");
if (magazineStack) {
    const magazines = [...magazineStack.querySelectorAll(".magazine")];

    const descriptionTitle = document.getElementById("magazineDescriptionTitle");
    const descriptionText = document.getElementById("magazineDescriptionText");
    const magazineLink = document.getElementById("magazineExploreLink");

    const magazineContent = {
        writing: {
            title: "Writing",
            description: "A home for thoughts, experiences and my documentation of life's micro expressions.",
            linkText: "Explore Writing",
            link: "writing.html"
        },
        technology: {
            title: "Technology",
            description: "Exploring web development and digital experiences.",
            linkText: "Explore Technology",
            link: "portfolio.html#digital-experiences"
        },
        culture: {
            title: "Culture & Style",
            description: "Finding inspiration in fashion, beauty, art and Africa's evolving culture.",
            linkText: "Explore Culture & Style",
            link: "https://www.instagram.com/dedeswurld/"
        }
    };

    function activateMagazine(magazine) {
        const selected = magazine.classList.contains("magazine-writing")
            ? "writing"
            : magazine.classList.contains("magazine-technology")
            ? "technology"
            : "culture";

        const content = magazineContent[selected];

        descriptionTitle.textContent = content.title;
        descriptionText.textContent = content.description;
        magazineLink.textContent = content.linkText;
        magazineLink.href = content.link;

        magazines.forEach((item) => {
            item.setAttribute("aria-pressed", String(item === magazine));
        });
    }

    magazines.forEach((magazine) => {
        // Desktop: change description on hover.
        magazine.addEventListener("mouseenter", () => {
            if (window.matchMedia("(hover: hover) and (min-width: 769px)").matches) {
                activateMagazine(magazine);
            }
        });

        magazine.addEventListener("focus", () => {
            activateMagazine(magazine);
        });

        // Automatically open the magazine stack on mobile.
if ("IntersectionObserver" in window) {
    const magazineObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (
                entry.isIntersecting &&
                touchMagazine.matches
            ) {
                magazineStack.classList.add("is-open");
            }
        });
    }, { threshold: 0.4 });

    magazineObserver.observe(magazineStack);
} else if (!touchMagazine.matches) {
    magazineStack.classList.add("is-open");
}

        // Tapping remains available, but is no longer required.
magazine.addEventListener("click", () => {
    activateMagazine(magazine);
});
    });

    // Mobile: change description as magazines slide past the centre.
    magazineStack.addEventListener("scroll", () => {
        if (window.innerWidth > 768 ||
            !magazineStack.classList.contains("is-open")) return;

        const centre = magazineStack.getBoundingClientRect().left +
            magazineStack.clientWidth / 2;

        const nearest = magazines.reduce((closest, magazine) => {
            const rect = magazine.getBoundingClientRect();
            const distance = Math.abs(rect.left + rect.width / 2 - centre);
            return distance < closest.distance
                ? { magazine, distance }
                : closest;
        }, { magazine: magazines[0], distance: Infinity });

        activateMagazine(nearest.magazine);
    }, { passive: true });
}

// RESTACK MAGAZINES WHEN LEAVING THE SECTION UPWARD

let previousMagazineScrollY = window.scrollY;

window.addEventListener("scroll", () => {
    if (window.innerWidth > 768) return;

    const currentScrollY = window.scrollY;
    const magazineSection = document.querySelector(".about-interests");

    if (!magazineSection || !magazineStack) return;

    const sectionTop = magazineSection.getBoundingClientRect().top;

    if (
        currentScrollY < previousMagazineScrollY &&
        sectionTop > window.innerHeight
    ) {
        magazineStack.classList.remove("is-open");
        magazineStack.scrollLeft = 0;
    }

    previousMagazineScrollY = currentScrollY;
}, { passive: true });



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

    
    // Run only on Home About and Portfolio
    const isHome = document.querySelector("#home");
    const isPortfolio = document.querySelector(".portfolio-hero");
    const isWriting = document.querySelector(".writing-hero");
    const isAbout = document.querySelector(".about-hero");

if ((!isHome && !isPortfolio && !isWriting && !isAbout) || !header) return;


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
        else if (currentScrollY > lastScrollY + 5) {
            header.classList.add("header-hidden");
        }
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
    this.href = "#explore-mobile";
    });
}

/* WRITING PAGE — SWIPEABLE ARCHIVE LOOP */

{
    const slider = document.querySelector(".publication-slider");
    const track = slider?.querySelector(".publication-track");
    const first = track?.querySelector(".publication-card");
    const copy = track?.querySelector('.publication-card[aria-hidden="true"]');
    if (slider && first && copy) {
        const mobile = window.matchMedia(
    "(max-width: 768px), (hover: none), (pointer: coarse)"
);
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const cards = [...track.querySelectorAll(".publication-card")];

        let extra = [];
        let touching = false, dragging = false, moved = false;
        let startX = 0, startScroll = 0;
        let pauseUntil = 0, lastTime = 0, fraction = 0;
        let written = 0;

        const width = () => (copy.offsetLeft - first.offsetLeft)
            * (mobile.matches ? 2 : 1);

        const mod = (x, w) => ((x % w) + w) % w;

        function write(x) {
            slider.scrollLeft = x;
            written = slider.scrollLeft;
        }

        function setup() {
            extra.forEach(card => card.remove());
            extra = [];

            if (mobile.matches) {
                for (let i = 0; i < 2; i++) {
                    cards.forEach(card => {
                        const clone = card.cloneNode(true);
                        clone.setAttribute("aria-hidden", "true");
                        clone.tabIndex = -1;
                        track.appendChild(clone);
                        extra.push(clone);
                    });
                }
            }

            track.style.transform = "";
            write(mobile.matches ? width() : 0);
            fraction = 0;
        }

        function pause() {
            pauseUntil = performance.now() + 2000;
            fraction = 0;
        }

        slider.addEventListener("touchstart", () => {
            touching = true;
            moved = false;
            pause();
        }, { passive: true });

        slider.addEventListener("touchend", event => {
            touching = event.touches.length > 0;
            pause();
        }, { passive: true });

        slider.addEventListener("touchcancel", () => {
            touching = false;
            pause();
        }, { passive: true });

        slider.addEventListener("scroll", () => {
            if (Math.abs(slider.scrollLeft - written) > 1) pause();
        }, { passive: true });

        slider.addEventListener("pointerdown", event => {
            if (event.pointerType === "touch") return;

            dragging = true;
            moved = false;
            startX = event.clientX;
            startScroll = slider.scrollLeft;
            pause();
        });

        slider.addEventListener("dragstart", event => {
            event.preventDefault();
        });

        window.addEventListener("pointermove", event => {
            if (!dragging || event.pointerType === "touch") return;

            const dx = event.clientX - startX;
            if (Math.abs(dx) <= 5) return;

            moved = true;
            const w = width();

            if (w > 0) {
                write((mobile.matches ? w : 0) + mod(startScroll - dx, w));
            }
        });

        window.addEventListener("pointerup", event => {
            if (event.pointerType === "touch" || !dragging) return;
            dragging = false;
            pause();
        });

        window.addEventListener("pointercancel", event => {
            if (event.pointerType === "touch") return;
            dragging = false;
            pause();
        });

        slider.addEventListener("click", event => {
            if (moved) event.preventDefault();
            moved = false;
        }, true);

        function animate(now) {
            const elapsed = lastTime
                ? Math.min(now - lastTime, 40)
                : 0;

            lastTime = now;
            const w = width();

            if (
                w > 0 &&
                !touching &&
                !dragging &&
                !document.hidden &&
                now >= pauseUntil &&
                !slider.querySelector(":focus-visible")
            ) {
                const base = mobile.matches ? w : 0;
                const x = slider.scrollLeft;
                const wrapped = base + mod(x, w);

                if (Math.abs(wrapped - x) > 1) write(wrapped);

                if (!reducedMotion.matches) {
                    fraction += elapsed * w /
                        (mobile.matches ? 180000 : 90000);

                    const pixels = Math.floor(fraction);

                    if (pixels > 0) {
                        fraction -= pixels;
                        write(base + mod(slider.scrollLeft + pixels, w));
                    }
                }
            }

            requestAnimationFrame(animate);
        }

        setup();
        mobile.addEventListener("change", setup);
        requestAnimationFrame(animate);
    }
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

// ABOUT PAGE — PORTRAIT REVEAL

const aboutPortrait = document.querySelector(".about-image");

if (aboutPortrait) {
    if ("IntersectionObserver" in window) {
        const portraitObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.2 }
        );

        portraitObserver.observe(aboutPortrait);
    } else {
        aboutPortrait.classList.add("is-visible");
    }
}

// SHARED EDITORIAL HEADING REVEAL

const scrollRevealHeadings = document.querySelectorAll(".scroll-reveal");

if (scrollRevealHeadings.length > 0) {
    if ("IntersectionObserver" in window) {
        const headingObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
    entry.target.classList.add("is-visible");
} else {
    entry.target.classList.remove("is-visible");
}
                });
            },
            {
                threshold: 0.15
            }
        );

        scrollRevealHeadings.forEach((heading) => {
            headingObserver.observe(heading);
        });
    } else {
        scrollRevealHeadings.forEach((heading) => {
            heading.classList.add("is-visible");
        });
    }
}

// MOBILE BOOK CHAPTER OPENING

const bookIntro = document.querySelector(".book-intro");

if (bookIntro) {
    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const navigationEntry = performance.getEntriesByType("navigation")[0];
    const isRefresh = navigationEntry?.type === "reload";

    let returningFromAnotherPage = false;

    try {
        returningFromAnotherPage =
            sessionStorage.getItem("dede-internal-navigation") === "true";

        sessionStorage.removeItem("dede-internal-navigation");
    } catch (error) {
        returningFromAnotherPage = false;
    }

    if (reducedMotion || (returningFromAnotherPage && !isRefresh)) {
        bookIntro.classList.add("is-finished");
    } else {
        setTimeout(() => {
            bookIntro.classList.add("is-turning");
        }, 1100);

        setTimeout(() => {
            bookIntro.classList.add("is-finished");
        }, 2450);
    }
}

// Remember when someone navigates to another page on the website.
document.querySelectorAll('a[href]').forEach((link) => {
    link.addEventListener("click", () => {
        const destination = new URL(link.href, window.location.href);

        if (
            destination.origin === window.location.origin &&
            destination.pathname !== window.location.pathname
        ) {
            try {
                sessionStorage.setItem("dede-internal-navigation", "true");
            } catch (error) {
                // Navigation continues normally.
            }
        }
    });
});



// HOME PAGE — DESKTOP FOLDER SWITCHING

const desktopFolders = [
    ...document.querySelectorAll(".mobile-explore .folder")
];

if (desktopFolders.length > 0) {
    let activeFolder = 0;
    let folderTimer;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let folderAnimationTimer;

function showDesktopFolder(index) {
    if (window.innerWidth <= 768) return;

    clearTimeout(folderAnimationTimer);

    desktopFolders.forEach((folder) => {
        folder.classList.remove("is-switching");
    });

    activeFolder = index;

    const selectedFolder = desktopFolders[activeFolder];

    if (!reducedMotion.matches) {
        selectedFolder.classList.add("is-switching");
    }

    desktopFolders.forEach((folder, i) => {
        folder.style.zIndex = i === activeFolder ? "3" : "1";
    });

    folderAnimationTimer = setTimeout(() => {
        selectedFolder.classList.remove("is-switching");
    }, 650);
}

    function startFolderRotation() {
        clearInterval(folderTimer);

        if (window.innerWidth <= 768 || reducedMotion.matches) return;

        folderTimer = setInterval(() => {
            showDesktopFolder(
                (activeFolder + 1) % desktopFolders.length
            );
        }, 5000);
    }

    desktopFolders.forEach((folder, index) => {
        const tab = folder.querySelector(".folder-tab");

        tab?.addEventListener("click", (event) => {
            if (window.innerWidth <= 768) return;

            event.stopPropagation();
            showDesktopFolder(index);
            startFolderRotation();
        });

        folder.addEventListener("click", (event) => {
            if (window.innerWidth <= 768) return;

            if (event.target.closest("a, button, .folder-tab")) {
                return;
            }

            if (index !== activeFolder) {
                showDesktopFolder(index);
            } else {
                showDesktopFolder(
                    (activeFolder + 1) % desktopFolders.length
                );
            }

            startFolderRotation();
        });
    });

    showDesktopFolder(0);
    startFolderRotation();

    window.addEventListener("resize", () => {
        if (window.innerWidth <= 768) {
            clearInterval(folderTimer);

            desktopFolders.forEach((folder) => {
                folder.style.removeProperty("z-index");
            });
        } else {
            showDesktopFolder(activeFolder);
            startFolderRotation();
        }
    });

    reducedMotion.addEventListener("change", startFolderRotation);
}

// Desktop navigation scroll dance
const navDanceLinks = document.querySelectorAll(".nav-links a");

let navDanceTimeout;

window.addEventListener("scroll", () => {
    if (
        window.innerWidth <= 768 ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    navDanceLinks.forEach((link, index) => {
        link.style.transform =
            `translateY(${Math.sin(window.scrollY / 65 + index * 0.8) * 5}px)`;
    });

    clearTimeout(navDanceTimeout);

    navDanceTimeout = setTimeout(() => {
        navDanceLinks.forEach((link) => {
            link.style.transform = "translateY(0)";
        });
    }, 150);
}, { passive: true });


// Writing page — desktop folder switching

const writingFolders = [
    ...document.querySelectorAll(".writing-grid article")
];

let activeWritingFolder = 0;

function showWritingFolder(index) {
    if (window.innerWidth <= 768) return;

    activeWritingFolder = index;

    writingFolders.forEach((folder, i) => {
        folder.style.zIndex = i === index ? "3" : "1";
    });
}

writingFolders.forEach((folder, index) => {
    const tab = folder.querySelector(".writing-folder-tab");

    tab?.addEventListener("click", (event) => {
        event.stopPropagation();
        showWritingFolder(index);
    });

    folder.addEventListener("click", (event) => {
        if (window.innerWidth <= 768) return;
        if (event.target.closest("a, button")) return;

        showWritingFolder(
            (activeWritingFolder + 1) % writingFolders.length
        );
    });
});



// FOOTER — SLIDING LIQUID GLASS HIGHLIGHT

document.querySelectorAll(".footer-socials").forEach((socials) => {
    const links = [...socials.querySelectorAll("a")];

    if (!links.length) return;

    function moveGlass(link) {
        const position = link.offsetLeft - socials.clientLeft;
        socials.style.setProperty("--glass-position", `${position}px`);
    }

    function resetGlass() {
    socials.style.setProperty("--glass-position", "0px");
    socials.classList.add("glass-resetting");

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            socials.classList.remove("glass-resetting");
        });
    });
    }

    links.forEach((link) => {
        link.addEventListener("mouseenter", () => moveGlass(link));
        link.addEventListener("focus", () => moveGlass(link));
    });

    socials.addEventListener("mouseleave", resetGlass);

    socials.addEventListener("focusout", (event) => {
        if (!socials.contains(event.relatedTarget)) {
            resetGlass();
        }
    });

    window.addEventListener("resize", resetGlass);

    resetGlass();
});

/* CONTACT — MOBILE SERVICES ACCORDION */

const serviceToggles = document.querySelectorAll(".service-toggle");
const serviceMobile = window.matchMedia("(max-width: 768px)");

function resetServices() {
    serviceToggles.forEach(toggle => {
        toggle.closest(".contact-link").classList.remove("is-open");
        toggle.setAttribute("aria-expanded", String(!serviceMobile.matches));
        toggle.disabled = !serviceMobile.matches;
    });
}

serviceToggles.forEach(toggle => {
    toggle.addEventListener("click", () => {
        if (!serviceMobile.matches) return;

        const row = toggle.closest(".contact-link");
        const wasOpen = row.classList.contains("is-open");

        resetServices();

        if (!wasOpen) {
            row.classList.add("is-open");
            toggle.setAttribute("aria-expanded", "true");
        }
    });
});

serviceMobile.addEventListener("change", resetServices);
resetServices();

/* CONTACT FORM — SUBMISSION */

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    const formResponse = contactForm.querySelector(".form-response");
    const submitButton = contactForm.querySelector(".form-submit");

    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
        formResponse.textContent = "";

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {
                formResponse.innerHTML = `
                    <h3>Your message found me.</h3>
                    <p>Thank you for reaching out.
                    I'll be in touch soon.</p>
                `;

                contactForm.reset();
                setTimeout(() => {
    formResponse.innerHTML = "";
}, 12000);
            } else {
                formResponse.textContent =
                    "Something went wrong. Please try again.";
            }
        } catch (error) {
            formResponse.textContent =
                "Unable to send your message. Please try again.";
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Let's get started";
        }
    });
}
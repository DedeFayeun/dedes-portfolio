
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
                window.innerWidth <= 768
            ) {
                magazineStack.classList.add("is-open");
            }
        });
    }, { threshold: 0.4 });

    magazineObserver.observe(magazineStack);
} else if (window.innerWidth <= 768) {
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
    const firstCard = track?.querySelector(".publication-card");
    const firstCopy = track?.querySelector(
        '.publication-card[aria-hidden="true"]'
    );

    if (slider && firstCard && firstCopy) {
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        let isDragging = false;
        let startX = 0;
        let startScroll = 0;
        let hasDragged = false;
        let pauseUntil = 0;
        let lastTime = 0;
        let fraction = 0;
        let automaticScroll = false;

        function loopWidth() {
            return firstCopy.offsetLeft - firstCard.offsetLeft;
        }

        function wrapScroll() {
    const width = loopWidth();
    if (width <= 0) return;

    if (window.innerWidth <= 768) {
        if (slider.scrollLeft >= width) {
            slider.scrollTo({
                left: slider.scrollLeft - width,
                behavior: "instant"
            });
        }
        return;
    }

    if (slider.scrollLeft >= width) {
        slider.scrollLeft -= width;
    } else if (slider.scrollLeft < 0) {
        slider.scrollLeft += width;
    }
}

        function pause() {
            pauseUntil = performance.now() + 2000;
        }

        slider.addEventListener("pointerdown", (event) => {
            isDragging = true;
            hasDragged = false;
            startX = event.clientX;
            startScroll = slider.scrollLeft;
            slider.classList.add("is-dragging");
            pause();
        });

        window.addEventListener("pointermove", (event) => {
    if (!isDragging) return;

    const distance = event.clientX - startX;

    if (Math.abs(distance) > 5) {
        hasDragged = true;
    }

    const width = loopWidth();
    if (width <= 0) return;

    const position = startScroll - distance;

    slider.scrollLeft = ((position % width) + width) % width;

    pause();
});

        function stopDragging() {
            if (!isDragging) return;

            isDragging = false;
            slider.classList.remove("is-dragging");
            pause();
        }

        window.addEventListener("pointerup", stopDragging);
        window.addEventListener("pointercancel", stopDragging);

        slider.addEventListener("click", (event) => {
            if (hasDragged) {
                event.preventDefault();
                hasDragged = false;
            }
        }, true);

        slider.addEventListener("scroll", () => {
    wrapScroll();
}, { passive: true });

        function animate(now) {
            const elapsed = lastTime
                ? Math.min(now - lastTime, 40)
                : 0;

            lastTime = now;

            if (
                !reducedMotion.matches &&
                !document.hidden &&
                !isDragging &&
                now >= pauseUntil &&
                !slider.matches(":focus-within")
            ) {
                const width = loopWidth();

                if (width > 0) {
                    fraction += elapsed * width / 90000;

                    const pixels = Math.floor(fraction);

                    if (pixels > 0) {
                        fraction -= pixels;
                        automaticScroll = true;
                        slider.scrollLeft += pixels;
                        wrapScroll();
                        automaticScroll = false;
                    }
                }
            }

            requestAnimationFrame(animate);
        }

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
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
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

    if (!isMobile || reducedMotion || (returningFromAnotherPage && !isRefresh)) {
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


// WRITING PAGE — MOBILE FOLDER STACK

const writingMobileSection = document.querySelector(".writing-collections");
const writingMobileGrid = document.querySelector(".writing-grid");

if (writingMobileSection && writingMobileGrid) {
    const folders = [...writingMobileGrid.querySelectorAll("article")];
    const clamp = (n) => Math.max(0, Math.min(1, n));
    let frameRequested = false;

    function updateWritingFolders() {
        frameRequested = false;

        if (window.innerWidth > 768) {
            folders.forEach((folder) => {
                folder.style.removeProperty("--folder-position");
            });
            return;
        }

        const sectionTop = writingMobileSection.getBoundingClientRect().top;
        const firstHeight = folders[0].offsetHeight;
        const secondHeight = folders[1].offsetHeight;

        // Allow each folder to be read before the next overlaps it.
        const progress = clamp((100 - sectionTop) / 1100);

        const secondProgress = clamp((progress - 0.30) / 0.25);
        const thirdProgress = clamp((progress - 0.35) / 0.25);

        // Small initial gaps, calculated from actual folder heights.
        const initialSecond = firstHeight + 16;
        const initialThird = initialSecond + secondHeight + 16;

        // Final stack leaves 45px of each previous folder visible.
        const finalSecond = 45;
        const finalThird = 90;

        const positions = [
            0,
            initialSecond +
                (finalSecond - initialSecond) * secondProgress,
            initialThird +
                (finalThird - initialThird) * thirdProgress
        ];

        folders.forEach((folder, index) => {
            folder.style.setProperty(
                "--folder-position",
                `${positions[index]}px`
            );
        });
    }

    function requestWritingUpdate() {
        if (frameRequested) return;

        frameRequested = true;
        requestAnimationFrame(updateWritingFolders);
    }

    window.addEventListener("scroll", requestWritingUpdate, {
        passive: true
    });

    window.addEventListener("resize", requestWritingUpdate);

    requestWritingUpdate();
}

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
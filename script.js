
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


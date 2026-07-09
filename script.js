
// ============================
// SCROLL SMOOTH NAV
// ============================

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e){
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if(target){
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});


// ============================
// NAVBAR CHANGE AU SCROLL
// ============================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if(window.scrollY > 50){
        navbar.style.background = "#000";
    } else {
        navbar.style.background = "rgba(0,0,0,0.85)";
    }
});


// ============================
// ANIMATION AU SCROLL
// ============================

const elements = document.querySelectorAll("section, .menu-card");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
});

elements.forEach(el => {
    el.classList.add("hidden");
    observer.observe(el);
});
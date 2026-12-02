
// Scroll reveal animation

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll(
    ".feature-card, .product-card, .chart-card, .section-title"
).forEach(element => {

    element.classList.add("reveal");
    observer.observe(element);

});


// Smooth navigation

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// Dynamic copyright year

document.querySelector(".copyright").textContent =
    `© ${new Date().getFullYear()} CompareHub. All rights reserved.`;

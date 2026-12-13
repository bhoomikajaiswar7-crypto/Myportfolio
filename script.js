// Show a welcome message when the website loads
window.addEventListener("load", function () {
    console.log("Welcome to my portfolio website!");
});

// Smooth scrolling for navigation links
document.querySelectorAll('.nav-links a').forEach(function (link) {
    link.addEventListener('click', function (event) {
        const target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Contact button message
const contactButton = document.querySelector('.btn');

if (contactButton) {
    contactButton.addEventListener('click', function () {
        console.log("Thanks for visiting my portfolio!");
    });
}
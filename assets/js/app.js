
document.addEventListener('DOMContentLoaded', function () {
    const navbars = document.querySelectorAll('.navbar');

    navbars.forEach(navbar => {
        const hamburger = navbar.querySelector('.hamburger');
        const links = navbar.querySelector('.nav-links');

        if (!hamburger || !links) return;
        hamburger.addEventListener('click', () => {
            const isOpen = links.classList.toggle('open');
            hamburger.classList.toggle('open', isOpen);
            hamburger.setAttribute('aria-expanded', isOpen);
        });
    });
});

const navbar = document.querySelector('#navbar');

window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});


// FAQ
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
        item.classList.toggle("active");
    });
});
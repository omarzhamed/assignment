window.addEventListener("scroll", () => {
    const elements = document.querySelectorAll(".card, .feature-card, .price-card");

    elements.forEach((el) => {
        const position = el.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (position < screenHeight - 100) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }
    });
});
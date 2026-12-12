
document.addEventListener("DOMContentLoaded", () => {

    // AUTOMATIC FOOTER YEAR
    const yearElements = document.querySelectorAll(".year");

    yearElements.forEach(element => {
        element.textContent = new Date().getFullYear();
    });


    // MOBILE NAVIGATION
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("open");

            const isOpen = navLinks.classList.contains("open");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }


    // SCROLL REVEAL ANIMATION
    const revealElements = document.querySelectorAll(".reveal");

    if (
        "IntersectionObserver" in window &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {

        const observer = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    // PROJECT CATEGORY FILTER
    const filterButtons = document.querySelectorAll(".filter-btn");

    const projectCards = document.querySelectorAll(
        ".project-card[data-category]"
    );

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedCategory = button.dataset.filter;

            // Update active filter
            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            // Filter projects
            projectCards.forEach(card => {

                const category = card.dataset.category;

                if (
                    selectedCategory === "all" ||
                    category === selectedCategory
                ) {

                    card.classList.remove("is-hidden");

                } else {

                    card.classList.add("is-hidden");

                }

            });

        });

    });


    // CONTACT FORM
    const contactForm = document.querySelector("#contact-form");

    if (contactForm) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            if (!contactForm.reportValidity()) {
                return;
            }

            const formData = new FormData(contactForm);

            // CHANGE THIS TO YOUR REAL EMAIL ADDRESS
            const recipient = "YOUR_EMAIL@example.com";

            const status = document.querySelector("#form-status");

            if (recipient === "YOUR_EMAIL@example.com") {

                status.textContent =
                    "Please configure the recipient email in main.js first.";

                return;
            }

            const name = formData.get("name");
            const email = formData.get("email");
            const subject = formData.get("subject");
            const message = formData.get("message");

            const emailSubject = encodeURIComponent(subject);

            const emailBody = encodeURIComponent(
                `Name: ${name}\n` +
                `Email: ${email}\n\n` +
                `${message}`
            );

            window.location.href =
                `mailto:${recipient}?subject=${emailSubject}&body=${emailBody}`;

        });

    }

});

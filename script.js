
/* =========================
   INTRO TRANSITION
========================= */

const enterButton = document.getElementById("enterButton");
const iris = document.getElementById("irisTransition");

let isEntering = false;

enterButton.addEventListener("click", () => {

    if (isEntering) return;

    isEntering = true;

    // Close screen with red
    iris.className = "iris-transition close";

    setTimeout(() => {

        // Show website
        document.body.classList.add("entered");

        // Force browser to update layout
        void iris.offsetWidth;

        // Reveal website
        iris.className = "iris-transition shrink";

    }, 1000);

});


/* =========================
   MOBILE MENU
========================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");
    menuBtn.classList.toggle("open");

});

// Close menu after clicking a link

document.querySelectorAll(".ul a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");
        menuBtn.classList.remove("open");

    });

});


/* =========================
   HOME SPOTLIGHT
========================= */

const homeHero = document.querySelector("#home");
const lightImage = document.querySelector(".light-image");

if (homeHero && lightImage) {

    function updateSpotlight(clientX, clientY) {

        const rect = lightImage.getBoundingClientRect();

        const x = clientX - rect.left;
        const y = clientY - rect.top;

        lightImage.style.clipPath =
            `circle(190px at ${x}px ${y}px)`;

    }

    homeHero.addEventListener("pointermove", event => {

        updateSpotlight(event.clientX, event.clientY);

    });

    homeHero.addEventListener("pointerleave", () => {

        lightImage.style.clipPath =
            "circle(0px at 50% 50%)";

    });

}


/* =========================
   ABOUT ANIMATION
========================= */

const heroWords = document.querySelector(".hero-words");

if (heroWords) {

    const aboutObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                heroWords.classList.add("animate");

                // Run only once
                aboutObserver.unobserve(heroWords);

            }

        });

    }, {
        threshold: 0.3
    });

    aboutObserver.observe(heroWords);

}


/* =========================
   SKILLS FALLING ANIMATION
========================= */

const skillsSection = document.querySelector(".skills-section");

const skillCards = document.querySelectorAll(".skill-card");

if (skillsSection && skillCards.length > 0) {

    const skillsObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                skillCards.forEach((card, index) => {

                    setTimeout(() => {

                        card.classList.add("animate");

                    }, index * 400);

                });

                // Run only once
                skillsObserver.unobserve(skillsSection);

            }

        });

    }, {
        threshold: 0.3
    });

    skillsObserver.observe(skillsSection);

}



const certificates = document.querySelectorAll(".cer-box");

const certificateObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("cer-visible");

                // الأنيميشن يحصل مرة واحدة بس
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

certificates.forEach((certificate, index) => {
    certificate.style.transitionDelay = `${index * 150}ms`;
    certificateObserver.observe(certificate);
});




/* =========================
   EXPERIENCES REVEAL
========================= */

const experienceCards = document.querySelectorAll(
    ".experience-card"
);

if (experienceCards.length > 0) {

    const experienceObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    const card = entry.target;

                    const index = Array.from(
                        experienceCards
                    ).indexOf(card);

                    card.style.transitionDelay =
                        `${(index % 2) * 180}ms`;

                    card.classList.add("exp-visible");

                    observer.unobserve(card);
                }

            });

        },
        {
            threshold: 0.15
        }
    );

    experienceCards.forEach((card) => {
        experienceObserver.observe(card);
    });

}







/* FOOTER YEAR */

const footerYear = document.getElementById("footerYear");

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}




emailjs.init({
    publicKey: "pG4FBggRnTmjW1FGW"
});

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const submitButton = contactForm.querySelector('button[type="submit"]');

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const originalText = submitButton.innerHTML;

    submitButton.disabled = true;
    submitButton.querySelector("span").textContent = "SENDING...";
    formStatus.textContent = "Sending your message...";
    formStatus.style.color = "#ff7133";

    emailjs.sendForm(
        "service_onfdo29",
        "template_6y0xgyt",
        contactForm
    )
    .then(function () {
        formStatus.textContent = "Message sent successfully! Thank you.";
        formStatus.style.color = "#4ade80";

        contactForm.reset();
    })
    .catch(function (error) {
        console.error("EmailJS error:", error);

        formStatus.textContent =
            "Message could not be sent. Please try again.";
        formStatus.style.color = "#ff6b6b";
    })
    .finally(function () {
        submitButton.disabled = false;
        submitButton.innerHTML = originalText;
    });
});




const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 30);
});

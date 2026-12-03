
// MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle?.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

});


// CLOSE MOBILE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle?.setAttribute("aria-expanded", "false");

    });

});


// SCROLL REVEAL ANIMATIONS

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


document.querySelectorAll(".reveal").forEach(element => {

    revealObserver.observe(element);

});


// AUTOMATIC COPYRIGHT YEAR

document.querySelector("#year").textContent =
    new Date().getFullYear();


// 3D HOVER EFFECTS ON GAMING CARDS

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

    document.querySelectorAll(".activity-card").forEach(card => {

        card.addEventListener("mousemove", event => {

            const rect = card.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width - 0.5;

            const y = (event.clientY - rect.top) / rect.height - 0.5;

            card.style.transform =
                `perspective(900px)
                rotateX(${y * -5}deg)
                rotateY(${x * 6}deg)
                translateY(-5px)`;

        });


        card.addEventListener("mouseleave", () => {

            card.style.transform = "";

        });

    });

}

/* =========================================
   INTERACTIVE MOUSE GLOW
========================================= */

const cursorGlow = document.querySelector(".cursor-glow");

if (cursorGlow && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

    window.addEventListener("mousemove", (event) => {

        cursorGlow.style.left = `${event.clientX - 125}px`;
        cursorGlow.style.top = `${event.clientY - 125}px`;

    });

}

/* =========================================
   WARABUDHA WHATSAPP BOOKING SYSTEM
========================================= */

const bookingForm = document.querySelector("#bookingForm");

bookingForm?.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.querySelector("#bookingName").value.trim();
    const phone = document.querySelector("#bookingPhone").value.trim();
    const activity = document.querySelector("#bookingActivity").value;
    const players = document.querySelector("#bookingPlayers").value;
    const date = document.querySelector("#bookingDate").value;
    const time = document.querySelector("#bookingTime").value;
    const message = document.querySelector("#bookingMessage").value.trim();

    const whatsappNumber = "27722569803";

    const bookingDetails = `
*NEW WARABUDHA BOOKING REQUEST*

*Customer:* ${name}
*Customer WhatsApp:* ${phone}

*Activity:* ${activity}
*Number of Players:* ${players}
*Preferred Date:* ${date}
*Preferred Time:* ${time}

*Additional Information:*
${message || "None"}

Please confirm availability with the customer.
    `;

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(bookingDetails)}`;

    window.open(whatsappURL, "_blank");

});

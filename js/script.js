// ==========================
// LAMPCAD Engineering Systems Ltd
// Main JavaScript
// ==========================

// Smooth appearance animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("fade");
        }
    });
});

document.querySelectorAll("section").forEach((section) => {
    observer.observe(section);
});

// Scroll-to-top button
const topButton = document.createElement("a");
topButton.href = "#";
topButton.className = "top-btn";
topButton.innerHTML = "↑";

document.body.appendChild(topButton);

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        topButton.style.display = "flex";
    } else {
        topButton.style.display = "none";
    }
});

topButton.style.display = "none";

// WhatsApp floating button
const whatsapp = document.createElement("a");
whatsapp.href = "https://wa.me/2349064866665";
whatsapp.target = "_blank";
whatsapp.className = "whatsapp";
whatsapp.innerHTML = '<i class="fa-brands fa-whatsapp"></i>';

document.body.appendChild(whatsapp);

// Sticky header shadow
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 30) {
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.25)";
    } else {
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.15)";
    }
});

// Current year in footer (optional)
const year = new Date().getFullYear();
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = year;
}
const form = document.getElementById("appointmentForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(event){

    event.preventDefault();

    successMessage.style.display = "block";

    form.reset();

    successMessage.scrollIntoView({
        behavior:"smooth"
    });

});
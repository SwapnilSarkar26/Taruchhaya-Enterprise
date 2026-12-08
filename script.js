const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("show");
});

document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("show");
    });
});
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const type = document.getElementById("type").value;
    const msg = document.getElementById("message").value.trim();

    const text = "Hello Taruchhaya Enterprise!\nName: " + name + "\nEnquiry: " + type + "\nDetails: " + msg;
    window.open("https://wa.me/917679697037?text=" + encodeURIComponent(text), "_blank");
});
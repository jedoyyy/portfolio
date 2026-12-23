function toggleMenu() {
    const nav = document.getElementById("navLinks");
    nav.classList.toggle("active");
}


document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("navLinks")
            .classList.remove("active");
    });
});


document.getElementById("contactForm")
.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;

    document.getElementById("formMessage").textContent =
        "Thank you, " + name + "! Your message was received.";

    this.reset();
});
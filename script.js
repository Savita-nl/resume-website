document.getElementById("contactForm")?.addEventListener("submit", function(event) {
    event.preventDefault();
    document.getElementById("result").textContent = "Thank you! Your message has been entered.";
    this.reset();
});

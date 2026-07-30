emailjs.init({
    publicKey: "FjCXb5kZYYGg890A2",
});
const contactForm = document.getElementById("contact-form");
const sendBtn = document.getElementById("send-btn");
const statusMessage = document.getElementById("status-message");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    sendBtn.textContent = "Sending...";
    sendBtn.disabled = true;

    emailjs.sendForm(
        "service_jnvmyyw",
        "template_znn3vmh",
        this
    )
    .then(() => {

        statusMessage.textContent = "✅ Message sent successfully!";
        statusMessage.style.color = "#22c55e";

        contactForm.reset();

        sendBtn.textContent = "Send Message";
        sendBtn.disabled = false;

    })
    .catch((error) => {

        console.error(error);

        statusMessage.textContent = "❌ Failed to send message. Please try again.";
        statusMessage.style.color = "#ef4444";

        sendBtn.textContent = "Send Message";
        sendBtn.disabled = false;

    });

});
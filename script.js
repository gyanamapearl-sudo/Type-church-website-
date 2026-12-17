
// FEATURE 1: Welcome message
function showWelcome() {
    alert("Welcome to GoodNews Temple! Faith, Hope and Love.");
}

// FEATURE 2: Contact form response
function sendMessage(event) {
    event.preventDefault();

    const name = document.getElementById("visitorName").value;

    document.getElementById("response").textContent =
        "Thank you, " + name + "! Your message has been received.";
}

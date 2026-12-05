// Mobile Navigation

function toggleMenu() {

    var menu = document.getElementById("navLinks");

    menu.classList.toggle("show");

}


// FAQ Accordion

function toggleFaq(button) {

    var faq = button.parentElement;

    faq.classList.toggle("open");

}


// Contact Form

function contactMessage(event) {

    event.preventDefault();

    document.getElementById("contactMessage").innerHTML =
    "Your demo message has been submitted successfully!";

}


// Login Form

function loginUser(event) {

    event.preventDefault();

    window.location.href = "dashboard.html";

}


// Signup Form

function signupUser(event) {

    event.preventDefault();

    document.getElementById("signupMessage").innerHTML =
    "Demo signup completed! You can now explore the login page.";

}
var contactForm = document.getElementById("contactForm");
var senderName = document.getElementById("senderName");
var senderMessage = document.getElementById("senderMessage");
var formStatus = document.getElementById("formStatus");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var userName = senderName.value.trim();
    var userMessage = senderMessage.value.trim();

    if (userName === "" || userMessage === "") {
      formStatus.style.color = "red";
      formStatus.textContent = "Please fill in both your name and message.";
    } else {
      formStatus.style.color = "green";
      formStatus.textContent = "Thank you, " + userName + "! Your message has been received.";
      senderName.value = "";
      senderMessage.value = "";
    }
  });
}

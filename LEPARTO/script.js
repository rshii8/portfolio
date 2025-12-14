const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Gmail validation
function isValidGmail(email) {
  return /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email);
}

const form = document.getElementById("contactForm");
const errorMsg = document.getElementById("errorMsg");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    errorMsg.textContent = "All fields are required.";
    return;
  }

  if (!isValidGmail(email)) {
    errorMsg.textContent = "Please enter a valid Gmail address.";
    return;
  }

  errorMsg.textContent = "";
  alert("Message sent successfully!");
  form.reset();
});

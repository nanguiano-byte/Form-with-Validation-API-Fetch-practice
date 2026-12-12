const form = document.getElementById("signup-form");
const fullNameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email");
const roleSelect = document.getElementById("role");
const resultBox = document.getElementById("result");
const apiBox = document.getElementById("api-output");

const errors = {
  "full-name": document.getElementById("full-name-error"),
  "email": document.getElementById("email-error"),
  "role": document.getElementById("role-error")
};

function setError(inputId, message) {
  errors[inputId].textContent = message;
}

// Clear error automatically when the user starts typing or changing a field
[fullNameInput, emailInput, roleSelect].forEach((el) => {
  const eventName = el.tagName === "SELECT" ? "change" : "input";
  el.addEventListener(eventName, () => {
    setError(el.id, "");
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  resultBox.textContent = "";

  let isValid = true;

  // 1. Empty field checks
  if (fullNameInput.value.trim() === "") {
    setError("full-name", "Please enter your full name.");
    isValid = false;
  }

  if (emailInput.value.trim() === "") {
    setError("email", "Please enter your email address.");
    isValid = false;
  } else if (!emailInput.value.includes("@") || !emailInput.value.includes(".")) {
    // 2. Format validation
    setError("email", "Please enter a valid email address containing '@'.");
    isValid = false;
  }

  if (roleSelect.value === "") {
    setError("role", "Please select your experience level.");
    isValid = false;
  }

  if (!isValid) {
    return;
  }

  resultBox.textContent = `Thanks, ${fullNameInput.value.trim()}! Your registration is ready.`;
  loadTipFromApi();
});

// Bonus: Fetch a free public quote API and display the result in the DOM
function loadTipFromApi() {
  apiBox.textContent = "Loading a developer quote...";

  fetch("https://dummyjson.com/quotes/random")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      apiBox.innerHTML = `<strong>Bonus Quote:</strong> "${data.quote}" — <em>${data.author}</em>`;
    })
    .catch(() => {
      apiBox.textContent = "Could not load external quote right now.";
    });
}
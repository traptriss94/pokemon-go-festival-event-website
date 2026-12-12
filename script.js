const form = document.getElementById('registrationForm');
const confirmationBox = document.getElementById('confirmationMessage');

// 1. Check if data was already saved from a previous visit
window.addEventListener('DOMContentLoaded', () => {
  const savedData = localStorage.getItem('userSubmission');
  if (savedData) {
    displayConfirmation(JSON.parse(savedData));
  }
});

// 2. Listen for the form submission
form.addEventListener('submit', function(event) {
  event.preventDefault(); // Stops the page from refreshing

  // Grab all form inputs that have a "name" attribute
  const formData = new FormData(form);
  const dataObject = Object.fromEntries(formData.entries());

  // Save to localStorage (must be converted to a JSON string)
  localStorage.setItem('userSubmission', JSON.stringify(dataObject));

  // Show the confirmation on screen and reset the form
  displayConfirmation(dataObject);
  form.reset();
});

// 3. Helper function to display the saved answers on the page
function displayConfirmation(data) {
  confirmationBox.hidden = false;
  confirmationBox.innerHTML = `
    <h3>Registration Saved!</h3>
    <p><strong>Name:</strong> ${data.fullName}</p>
    <p><strong>Address:</strong> ${data.street}, ${data.city}, ${data.state} ${data.zip}</p>
    <button type="button" id="clearBtn">Clear Saved Data</button>
  `;

  // Optional: Let the user clear their saved data
  document.getElementById('clearBtn').addEventListener('click', () => {
    localStorage.removeItem('userSubmission');
    confirmationBox.hidden = true;
  });
}
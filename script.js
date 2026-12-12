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
  confirmationBox.style.display = 'block';
  confirmationBox.innerHTML = `
    <img src="transparents/thank-you-gift.png" class="flyer-img">
    <h3>Registration Saved!</h3>
    <p>You will receive a decision e-mail regarding your application from us after we have an opportunity to review it.</p>
    <p><strong>Business Name:</strong> ${data.businessName}</p>
    <p><strong>Owner Name:</strong> ${data.ownerName}</p>
    <button type="button" id="clearBtn">Clear Saved Data</button>
  `;

  // Optional: Let the user clear their saved data
  document.getElementById('clearBtn').addEventListener('click', () => {
    localStorage.removeItem('userSubmission');
    confirmationBox.hidden = true;
    confirmationBox.style.display = 'none';
  });
}
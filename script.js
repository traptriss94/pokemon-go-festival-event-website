const form = document.getElementById('registrationForm');
const confirmationBox = document.getElementById('confirmationMessage');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    // Collect the submitted form information
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // Display the confirmation receipt
    confirmationBox.hidden = false;
    confirmationBox.innerHTML = `
        <hr>
        <div class="submission-confirmation">

        <img src="transparents/thank-you-gift.png" class="flyer-img">

        <h3>Registration Submitted!</h3>

        <p>Thank you for applying to become a vendor at Pokemon Go Festival Weekend!</p>

        <p>You will receive a decision e-mail regarding your application after we have had an opportunity to review it.</p>

        <h4>Application Summary</h4>

        <p><strong>Business Name:</strong> ${data['business-name']}</p>
        <p><strong>Owner Name:</strong> ${data['owner-name']}</p>
        <p><strong>Business Type:</strong> ${data['business-type']}</p>
        <p><strong>Contact Email:</strong> ${data['email']}</p>

        <p class="receipt-note">This is a demonstration confirmation receipt, none of your data has actually been stored.</p>

        <button type="button" id="closeReceipt">Close Receipt</button>
        </div>
    `;

    // Reset the form after submission
    form.reset();

    // Allow the user to close the receipt
    document.getElementById('closeReceipt').addEventListener('click', () => {
        confirmationBox.hidden = true;
        confirmationBox.innerHTML = '';
    });
});
document.addEventListener('DOMContentLoaded', () => {
    // Logic for the thank you page to display submitted data
    const bookingDetailsContainer = document.getElementById('booking-details');
    if (bookingDetailsContainer) {
        const urlParams = new URLSearchParams(window.location.search);

        const name = urlParams.get('name');
        const email = urlParams.get('email');
        const phone = urlParams.get('phone');
        const service = urlParams.get('service');
        const budget = urlParams.get('budget');
        const contactMethod = urlParams.get('contactMethod');
        const message = urlParams.get('message');
        
        // Update the thank you message
        document.getElementById('thank-you-message').textContent = `Hi ${name}, your booking is confirmed!`;

        // Create HTML to display the details in a list
        const detailsHtml = `
            <p><strong>Service:</strong> ${service}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Budget:</strong> $${budget}</p>
            <p><strong>Preferred Contact Method:</strong> ${contactMethod}</p>
            <p><strong>Message:</strong> ${message}</p>
        `;
        
        bookingDetailsContainer.innerHTML = detailsHtml;
    }

    // Logic for the booking form page (remains the same as before)
    const serviceSelect = document.getElementById('service');
    if (serviceSelect) {
        const urlParams = new URLSearchParams(window.location.search);
        const preSelectedService = urlParams.get('service');
        if (preSelectedService) {
            serviceSelect.value = preSelectedService;
        }
    }
    
    const form = document.getElementById('appointment-form');
    if (form) {
        form.addEventListener('submit', (event) => {
            event.preventDefault();

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const service = document.getElementById('service').value;
            const budget = document.getElementById('budget').value;
            const message = document.getElementById('message').value;
            const contactMethod = document.querySelector('input[name="contact-method"]:checked').value;

            if (!name || !email || !service || !message) {
                alert('Please fill out all required fields.');
                return;
            }

            const params = new URLSearchParams();
            params.append('name', name);
            params.append('email', email);
            params.append('phone', phone || 'Not provided');
            params.append('service', service);
            params.append('budget', budget || 'Not specified');
            params.append('contactMethod', contactMethod);
            params.append('message', message);

            window.location.href = `thankyou.html?${params.toString()}`;
        });
    }
});
document.addEventListener('DOMContentLoaded', () => {
    // Logic for the booking form page to handle submission
    const form = document.getElementById('appointment-form');
    if (form) {
        form.addEventListener('submit', (event) => {
            event.preventDefault(); // Stop the form from submitting traditionally
            // Get all form data
            const service = document.getElementById('service').value;
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            const budget = document.getElementById('budget').value;
            // Simple validation to ensure required fields are not empty
            if (!service || !name || !email || !message) {
                alert('Please fill out all required fields.');
                return;
            }
            // Create URL parameters to pass data to the next page
            const params = new URLSearchParams();
            params.append('service', service);
            params.append('name', name);
            params.append('email', email);
            params.append('message', message);
            params.append('budget', budget || 'Not specified');
            // Redirect the user to the thank-you page with the data
            window.location.href = `thankyou.html?${params.toString()}`;
        });
        // Pre-select service if a URL parameter exists
        const urlParams = new URLSearchParams(window.location.search);
        const preSelectedService = urlParams.get('service');
        if (preSelectedService) {
            document.getElementById('service').value = preSelectedService;
        }
    }
    // Logic for the thank-you page to display submitted data
    const bookingDetailsContainer = document.getElementById('booking-details');
    if (bookingDetailsContainer) {
        const urlParams = new URLSearchParams(window.location.search);
        const service = urlParams.get('service');
        const name = urlParams.get('name');
        const email = urlParams.get('email');
        const message = urlParams.get('message');
        const budget = urlParams.get('budget');
        // Update the thank you message with the user's name
        document.getElementById('thank-you-message').textContent = `Hi ${name}, your booking is confirmed!`;
        // Create HTML to display the booking details
        const detailsHtml = `
            <p><strong>Service:</strong> ${service}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Message:</strong> ${message}</p>
            <p><strong>Budget:</strong> $${budget}</p>
        `;
        bookingDetailsContainer.innerHTML = detailsHtml;
    }
});
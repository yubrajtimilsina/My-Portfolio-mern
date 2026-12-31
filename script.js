// This file can be used for future JavaScript interactivity.

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const formMessages = document.getElementById('form-messages');

    if (contactForm) {
        contactForm.addEventListener('submit', async (event) => {
            event.preventDefault();

            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());

            try {
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data),
                });

                const result = await response.json();

                if (result.success) {
                    formMessages.style.display = 'block';
                    formMessages.className = 'success';
                    formMessages.textContent = result.message;
                    contactForm.reset(); // Clear the form
                } else {
                    formMessages.style.display = 'block';
                    formMessages.className = 'error';
                    formMessages.textContent = result.message || 'An unexpected error occurred.';
                }
            } catch (error) {
                console.error('Error:', error);
                formMessages.style.display = 'block';
                formMessages.className = 'error';
                formMessages.textContent = 'Failed to send message. Please check your network connection.';
            }
        });
    }
});

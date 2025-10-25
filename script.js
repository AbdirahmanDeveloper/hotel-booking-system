document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('bookingSection');
    const messageDiv = document.getElementById('message');

    // Set today's date as min for check-in
    const today = new Date();
    const todayISO = today.toISOString().split('T')[0]; // YYYY-MM-DD
    document.getElementById('checkInDate').setAttribute('min', todayISO);

    // Update min date for check-out based on check-in
    document.getElementById('checkInDate').addEventListener('change', (event) => {
        const checkInDate = event.target.value;
        document.getElementById('checkOutDate').setAttribute('min', checkInDate);
        // If check-out is before check-in, reset it
        if (document.getElementById('checkOutDate').value < checkInDate) {
            document.getElementById('checkOutDate').value = checkInDate;
        }
    });

    bookingForm.addEventListener('submit', async (event) => {
        event.preventDefault(); // Prevent default form submission

        const checkInDate = document.getElementById('checkInDate').value;
        const checkOutDate = document.getElementById('checkOutDate').value;
        const guests = document.getElementById('guests').value;

        // Basic client-side validation
        if (new Date(checkInDate) >= new Date(checkOutDate)) {
            showMessage('Check-out date must be after check-in date.', 'error');
            return;
        }

        // In a real application, you would send this data to your backend
        // For this example, we'll simulate a backend response
        showMessage('Checking availability...', '');

        try {
            // Simulate API call to backend
            const response = await simulateBackendCheckAvailability({ checkInDate, checkOutDate, guests });

            if (response.available) {
                showMessage(`Rooms available for ${guests} guests from ${checkInDate} to ${checkOutDate}. Proceed to payment!`, 'success');
                // In a real app: redirect to room selection or payment page
            } else {
                showMessage('No rooms available for the selected dates and guests. Please try different dates or fewer guests.', 'error');
            }
        } catch (error) {
            showMessage('An error occurred. Please try again later.', 'error');
            console.error('Booking error:', error);
        }
    });

    function showMessage(message, type) {
        messageDiv.textContent = message;
        messageDiv.className = `message ${type}`; // Add type class for styling (success/error)
    }

    // --- Simulate Backend Response (REPLACE WITH REAL API CALL IN PRODUCTION) ---
    async function simulateBackendCheckAvailability(data) {
        return new Promise(resolve => {
            setTimeout(() => {
                const availableRooms = Math.random() > 0.3; // 70% chance of being available
                resolve({
                    available: availableRooms,
                    message: availableRooms ? 'Availability confirmed.' : 'No availability.'
                });
            }, 1500); // Simulate network delay
        });
    }
});
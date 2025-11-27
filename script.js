const form = document.getElementById("eventForm");
const bookingList = document.getElementById("bookingList");

let bookings = [];

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const booking = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        type: document.getElementById("type").value,
        date: document.getElementById("date").value,
        notes: document.getElementById("notes").value,
    };

    bookings.push(booking);
    displayBookings();
    form.reset();
});

function displayBookings() {
    bookingList.innerHTML = "";

    bookings.forEach((b, index) => {
        bookingList.innerHTML += `
            <div class="booking-item">
                <strong>${b.type}</strong><br>
                Name: ${b.name}<br>
                Date: ${b.date}<br>
                <small>${b.notes}</small><br>
            </div>
        `;
    });
}
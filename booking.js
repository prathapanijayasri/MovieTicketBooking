const movieTitle = localStorage.getItem("movieName");
const ticketPrice = +localStorage.getItem("ticketPrice");
document.getElementById("movieTitle").value = `${movieTitle} - ₹${ticketPrice}`;

const seatContainer = document.getElementById("seatContainer");
const rows = "ABCDEFGHIJ".split("");
const seatsPerRow = 10;

let selectedSeats = [];

rows.forEach(row => {
  const rowDiv = document.createElement("div");
  rowDiv.classList.add("row");

  for (let i = 1; i <= seatsPerRow; i++) {
    const seat = document.createElement("div");
    seat.classList.add("seat");
    seat.dataset.label = `${row}${i}`;
    seat.title = `${row}${i}`;
    seat.addEventListener("click", () => {
      if (seat.classList.contains("sold")) return;
      seat.classList.toggle("selected");
      updateSelectedSeats();
    });
    rowDiv.appendChild(seat);
  }

  seatContainer.appendChild(rowDiv);
});

function updateSelectedSeats() {
  selectedSeats = [...document.querySelectorAll(".seat.selected")].map(seat => seat.dataset.label);
  document.getElementById("count").textContent = selectedSeats.length;
  document.getElementById("total").textContent = selectedSeats.length * ticketPrice;
}

function generateBookingId() {
  return 'mbc' + Math.random().toString(36).substring(2, 14);
}

document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();

  if (selectedSeats.length === 0) {
    alert("Please select at least one seat.");
    return;
  }

  localStorage.setItem("userName", name);
  localStorage.setItem("userEmail", email);
  localStorage.setItem("selectedSeatLabels", JSON.stringify(selectedSeats));
  localStorage.setItem("selectedSeatCount", selectedSeats.length);
  localStorage.setItem("totalCost", selectedSeats.length * ticketPrice);
  localStorage.setItem("bookingId", generateBookingId());

  window.location.href = "confirmation.html";
});

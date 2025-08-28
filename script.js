const container = document.getElementById("seatContainer");
const movieTitle = document.getElementById("movieTitle");
const confirmBtn = document.getElementById("confirmBtn");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const countSpan = document.getElementById("count");
const totalSpan = document.getElementById("total");

const ticketPrice = parseInt(localStorage.getItem("ticketPrice"));
const movieName = localStorage.getItem("movieName");
movieTitle.value = `${movieName} - ₹${ticketPrice}`;

// Generate seats only once
function generateSeats() {
  container.innerHTML = ""; // 🔧 Clear any old seats
  const rows = ['A', 'B', 'C', 'D', 'E'];
  const seatsPerRow = 10;

  rows.forEach(row => {
    const rowDiv = document.createElement("div");
    rowDiv.classList.add("row");

    for (let i = 1; i <= seatsPerRow; i++) {
      const seat = document.createElement("div");
      seat.classList.add("seat");
      const label = `${row}${i}`;
      seat.dataset.label = label;
      seat.title = label;

      seat.addEventListener("click", () => {
        if (!seat.classList.contains("sold")) {
          seat.classList.toggle("selected");
          updateSelection();
        }
      });

      rowDiv.appendChild(seat);
    }

    container.appendChild(rowDiv);
  });
}

generateSeats();

function updateSelection() {
  const selected = container.querySelectorAll(".seat.selected"); // ✅ scoped to container
  const selectedLabels = [...selected].map(seat => seat.dataset.label);

  countSpan.textContent = selectedLabels.length;
  totalSpan.textContent = selectedLabels.length * ticketPrice;

  // Save for confirm button
  localStorage.setItem("selectedSeatLabels", JSON.stringify(selectedLabels));
  localStorage.setItem("selectedSeatCount", selectedLabels.length);
  localStorage.setItem("totalCost", selectedLabels.length * ticketPrice);
}

confirmBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const seatCount = parseInt(localStorage.getItem("selectedSeatCount") || "0");

  if (!name || !email || seatCount === 0) {
    alert("Please fill in your name, email, and select at least one seat.");
    return;
  }

  localStorage.setItem("userName", name);
  localStorage.setItem("userEmail", email);
  localStorage.setItem("bookingId", generateBookingId());

  window.location.href = "confirmation.html";
});

function generateBookingId() {
  return "mbc" + Math.random().toString(36).substring(2, 16);
}

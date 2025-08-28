const movieName = localStorage.getItem("movieName") || "Unknown Movie";
const seatLabels = JSON.parse(localStorage.getItem("selectedSeatLabels")) || [];
const seatCount = localStorage.getItem("selectedSeatCount") || 0;
const totalCost = localStorage.getItem("totalCost") || 0;

document.getElementById("movieName").innerText = movieName;
document.getElementById("seatList").innerText = seatLabels.join(", ");
document.getElementById("seatCount").innerText = seatCount;
document.getElementById("totalCost").innerText = `₹${Number(totalCost).toLocaleString("en-IN")}`;

// BOOK NOW BUTTON
document.querySelector(".parent")?.addEventListener("click", () => {
    alert("Booking feature coming soon!");
});

// VIEW BUTTONS for cards
document.querySelectorAll(".app").forEach((btn, index) => {
    btn.addEventListener("click", () => {
        alert("Opening details for Fort " + (index + 1));
    });
});

// Sending data to Python backend (Flask)
function sendVisitData(fortName) {
    fetch("http://127.0.0.1:5000/visit", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ fort: fortName })
    })
    .then(res => res.json())
    .then(data => console.log("Server Response:", data))
    .catch(err => console.error("Error:", err));
}

// Trigger sendVisitData when clicking fort titles <h3>
document.querySelectorAll("h3").forEach((title) => {
    title.addEventListener("click", () => {
        sendVisitData(title.innerText);
    });
});
function orderFood(itemName) {
    // Show success message on the screen
    const messageBox = document.getElementById("message");

    messageBox.innerHTML = `🍽️ <b>${itemName}</b> ordered successfully!`;
    messageBox.style.display = "block";

    // Hide message after 3 seconds
    setTimeout(() => {
        messageBox.style.display = "none";
    }, 3000);
}

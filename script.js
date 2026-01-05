function login() {
    const value = document.getElementById("userInput").value;

    if (value.trim() === "") {
        alert("Please enter Email or Mobile Number");
        return;
    }

    // Simulate login delay (3 seconds)
    setTimeout(() => {
        window.location.href = "home.html";
    }, 3000);
}

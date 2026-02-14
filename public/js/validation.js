document.getElementById("bookingForm").onsubmit = (e) => {
    e.preventDefault();
    
    clearErrors();

    let isValid = true;

    const destination = document.getElementById("destination").value;
    const departureDate = document.getElementById("departureDate").value;
    const travelers = document.getElementById("travelers").value;

    if (destination === "") {
        document.getElementById("destinationError").textContent = "Please select a destination";
        isValid = false;
    }

    if (departureDate === "") {
        document.getElementById("dateError").textContent = "Please select a departure date";
        isValid = false;
    }

    if (travelers === "" || travelers <= 0) {
        document.getElementById("travelersError").textContent = "Number of travelers must be greater than 0";
        isValid = false;
    }

    if (isValid) {
        // Redirect to server route confirmation page
        window.location.href = "/confirmation";
    }
};

function clearErrors() {
    const errors = document.getElementsByClassName("error");
    for (let i = 0; i < errors.length; i++) {
        errors[i].textContent = "";
    }
}

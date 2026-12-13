const ageForm = document.getElementById("ageForm");
const dobInput = document.getElementById("dob");
const error = document.getElementById("error");
const result = document.getElementById("result");

// Prevent selecting a future date
const today = new Date();
dobInput.max = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

ageForm.addEventListener("submit", (event) => {
    event.preventDefault();

    error.textContent = "";
    result.hidden = true;

    if (!dobInput.value) {
        error.textContent = "Please enter your date of birth.";
        return;
    }

    const birthDate = new Date(dobInput.value + "T00:00:00");

    // Reject invalid or future dates
    if (
        Number.isNaN(birthDate.getTime()) || birthDate > today
    ) {
        error.textContent = "Please enter a valid date that is not in the future.";
        return;
    }

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    // Borrow days from the previous month
    if (days < 0) {
        months--;

        const previousMonthDays = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        ).getDate();

        days += previousMonthDays;
    }

    // Borrow months from the previous year
    if (months < 0) {
        years--;
        months += 12;
    }

    document.getElementById("years").textContent = years;
    document.getElementById("months").textContent = months;
    document.getElementById("days").textContent = days;

    result.hidden = false;
});

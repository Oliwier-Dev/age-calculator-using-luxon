const DateTime = luxon.DateTime;
console.log(DateTime.now().toISO());


const ui = {
    form:        document.querySelector("#form"),
    userInput:   document.querySelector("#userInput"),
    submitBtn:   document.querySelector("#submitBtn"),
    output:      document.querySelector("#output")
};

ui.form.addEventListener("submit", (e) => {
    e.preventDefault();
    ui.form.value = ""

    const userValue = ui.userInput.value;
    
    if (!userValue) {
        ui.output.textContent = "Please provide your birthday";
        setTimeout(() => {
            ui.output.textContent = ""
        }, 1500);
        return;
    }

    const age = DateTime.fromISO(userValue);
    if (!age.isValid) {
        ui.output.textContent = "Provide your birthday in this format: YYYY-MM-DD"
        setTimeout(() => {
            ui.output.textContent = ""
        }, 1500);
        return;
    }

    const now = DateTime.now()

    if (userValue > now) {
        ui.output.textContent = "Please provide a valid birthday"
        setTimeout(() => {
            ui.output.textContent = ""
        }, 1500);
        return;
    }

    const diff = now.diff(age, ["years", "months", "days"]).toObject();
    console.log(diff)
    ui.output.textContent = `You are ${Math.floor(diff.years)} years and ${Math.floor(diff.months)} and ${Math.floor(diff.days)} days old`
});
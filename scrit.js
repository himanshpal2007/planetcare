
const reportForm = document.getElementById("reportForm");
const formMessage = document.getElementById("formMessage");

reportForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get form details
    const name = document.getElementById("name").value;
    const issue = document.getElementById("issue").value;
    const location = document.getElementById("location").value;
    const description = document.getElementById("description").value;

    // Create report object
    const report = {
        name: name,
        issue: issue,
        location: location,
        description: description,
        date: new Date().toLocaleDateString()
    };

    // Save report in browser
    let reports = JSON.parse(
        localStorage.getItem("planetCareReports") || "[]"
    );

    reports.push(report);

    localStorage.setItem(
        "planetCareReports",
        JSON.stringify(reports)
    );

    // Show success message
    formMessage.style.color = "green";
    formMessage.textContent =
        "Thank you! Your report has been saved successfully.";

    // Clear form
    reportForm.reset();

});

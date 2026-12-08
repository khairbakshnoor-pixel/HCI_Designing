const form = document.getElementById("registrationForm");
const output = document.getElementById("output");
const result = document.getElementById("result");
const statusBar = document.getElementById("statusBar");

function showStatus(message, type = "") {
    statusBar.textContent = `Status: ${message}`;
    statusBar.className = `status-bar${type ? ` ${type}` : ""}`;
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const studentId = document.getElementById("studentId").value.trim();
    const program = document.getElementById("program").value;
    const semester = form.querySelector('input[name="semester"]:checked');
    const courses = Array.from(
        form.querySelectorAll('input[name="courses"]:checked'),
        (course) => course.value
    );

    if (!fullName) {
        showStatus("Please enter your full name.", "error");
        document.getElementById("fullName").focus();
        return;
    }

    if (!/^\d+$/.test(studentId)) {
        showStatus("Student ID must contain numbers only.", "error");
        document.getElementById("studentId").focus();
        return;
    }

    if (!program) {
        showStatus("Please select a program.", "error");
        document.getElementById("program").focus();
        return;
    }

    if (!semester) {
        showStatus("Please select a semester.", "error");
        form.querySelector('input[name="semester"]').focus();
        return;
    }

    if (courses.length === 0) {
        showStatus("Please select at least one course.", "error");
        form.querySelector('input[name="courses"]').focus();
        return;
    }

    result.textContent = `Full Name: ${fullName} | Student ID: ${studentId} | Program: ${program} | Semester: ${semester.value} | Courses: ${courses.join(", ")}`;
    output.hidden = false;
    showStatus("Form submitted successfully.", "success");
});

form.addEventListener("reset", () => {
    output.hidden = true;
    result.textContent = "";
    showStatus("Form cleared. Ready to register.");
});

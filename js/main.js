class Student {

    // Private Fields
    #grade1;
    #grade2;
    #grade3;
    #attendance;

    // Constructor
    constructor(name, grade1, grade2, grade3, attendance) {

    // Validate Student Name
    if (!name || name.trim() === "") {
        throw new Error("Student name is required");
    }

    this.name = name.trim();

    // Using Setters
    this.grade1 = grade1;
    this.grade2 = grade2;
    this.grade3 = grade3;
    this.attendance = attendance;
}

    // Grade 1 Setter
    set grade1(value) {

        if (value === "" || value === null || value === undefined) {
            throw new Error("Subject 1 grade is required");
        }

        let grade = Number(value);

        if (!Number.isFinite(grade) || grade < 0 || grade > 100) {
            throw new Error("Subject 1 grade must be between 0 and 100");
        }

        this.#grade1 = grade;
    }

    // Grade 2 Setter
    set grade2(value) {

        if (value === "" || value === null || value === undefined) {
            throw new Error("Subject 2 grade is required");
        }

        let grade = Number(value);

        if (!Number.isFinite(grade) || grade < 0 || grade > 100) {
            throw new Error("Subject 2 grade must be between 0 and 100");
        }

        this.#grade2 = grade;
    }

    // Grade 3 Setter
    set grade3(value) {

        if (value === "" || value === null || value === undefined) {
            throw new Error("Subject 3 grade is required");
        }

        let grade = Number(value);

        if (!Number.isFinite(grade) || grade < 0 || grade > 100) {
            throw new Error("Subject 3 grade must be between 0 and 100");
        }

        this.#grade3 = grade;
    }

    // Attendance Setter
    set attendance(value) {

        if (value === "" || value === null || value === undefined) {
            throw new Error("Attendance percentage is required");
        }

        let percentage = Number(value);

        if (!Number.isFinite(percentage) || percentage < 0 || percentage > 100) {
            throw new Error("Attendance must be between 0 and 100");
        }

        this.#attendance = percentage;
    }

    // Getters
    get grade1() {
        return this.#grade1;
    }

    get grade2() {
        return this.#grade2;
    }

    get grade3() {
        return this.#grade3;
    }

    get attendance() {
        return this.#attendance;
    }

    // Calculate Average
    get average() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }
}

// Students Array
let studentsList = [];

// Get HTML Elements
const studentName = document.getElementById("studentName");

const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");

const attendance = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");

const errorMessage = document.getElementById("errorMessage");

const studentsContainer = document.getElementById("studentsContainer");

const mercyBtn = document.getElementById("mercyBtn");

const mercyReport = document.getElementById("mercyReport");

// Add Student Button
addStudentBtn.onclick = function () {

    try {

        // Create New Student Object
        let student = new Student(
            studentName.value.trim(),
            grade1.value,
            grade2.value,
            grade3.value,
            attendance.value
        );

        // Save Student
        studentsList.push(student);

        // Clear Error Message
        errorMessage.textContent = "";
        errorMessage.classList.add("d-none");

        // Display Student
        let studentCard = document.createElement("div");

        studentCard.className = "alert alert-light border mb-2";

        studentCard.textContent =
            student.name +
            " | Average: " +
            student.average.toFixed(2) +
            "% | Attendance: " +
            student.attendance +
            "%";

        // Remove Initial Message
        if (studentsList.length === 1) {
            studentsContainer.innerHTML = "";
        }

        studentsContainer.appendChild(studentCard);

        // Clear Input Fields
        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

    }

    catch (error) {

        // Display Error on Screen
        errorMessage.textContent = error.message;

        errorMessage.classList.remove("d-none");

    }

};

// Mercy Committee Button
mercyBtn.onclick = function () {

    // Step 1: Filter students with average between 40 and 49
    let strugglingStudents = studentsList.filter(function (student) {
        return student.average >= 40 && student.average <= 49;
    });

    // Check if there are no struggling students
    if (strugglingStudents.length === 0) {

        mercyReport.innerHTML = `
            <div class="alert alert-info">
                No students are eligible for the Mercy Committee.
            </div>
        `;

        return;
    }

    // Step 2: Map - Add 5 mercy marks
    let updatedStudents = strugglingStudents.map(function (student) {

        return {
            name: student.name,
            oldAverage: student.average,
            newAverage: student.average + 5
        };

    });

    // Step 3: Reduce - Calculate total averages
    let totalAverage = updatedStudents.reduce(function (total, student) {

        return total + student.newAverage;

    }, 0);

    // Step 4: Calculate general average
    let generalAverage = totalAverage / updatedStudents.length;

    // Step 5: Display Final Report
    mercyReport.innerHTML = `
        <div class="alert alert-success">

            <h4>Mercy Committee Final Report</h4>

            <p>
                <strong>Number of Eligible Students:</strong>
                ${updatedStudents.length}
            </p>

            <h5>Students Details:</h5>

            <ul>
                ${updatedStudents.map(function (student) {
                    return `
                        <li>
                            ${student.name}:
                            ${student.oldAverage.toFixed(2)}
                            → 
                            <strong>${student.newAverage.toFixed(2)}</strong>
                        </li>
                    `;
                }).join("")}
            </ul>

            <hr>

            <h5>
                General Average After Mercy:
                ${generalAverage.toFixed(2)}
            </h5>

        </div>
    `;

};
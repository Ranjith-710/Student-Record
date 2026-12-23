
// GET SAVED DATA FROM LOCAL STORAGE

let students = JSON.parse(localStorage.getItem("students")) || [];
let courses = JSON.parse(localStorage.getItem("courses")) || [];


// SAVE DATA

function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
    localStorage.setItem("courses", JSON.stringify(courses));
}


// ADD STUDENT

const studentForm = document.getElementById("studentForm");

if (studentForm) {
    studentForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("studentName").value.trim();
        const email = document.getElementById("studentEmail").value.trim();
        const department = document.getElementById("studentDepartment").value;

        const student = {
            id: Date.now(),
            name: name,
            email: email,
            department: department
        };

        students.push(student);

        saveData();
        displayStudents();

        studentForm.reset();

        alert("Student added successfully!");
    });
}


// DISPLAY STUDENTS

function displayStudents() {

    const table = document.getElementById("studentTable");

    if (!table) return;

    document.getElementById("totalStudents").textContent = students.length;

    if (students.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="5">No student records found.</td>
            </tr>
        `;
        return;
    }

    table.innerHTML = "";

    students.forEach(function(student, index) {

        const row = document.createElement("tr");

        const values = [
            index + 1,
            student.name,
            student.email,
            student.department
        ];

        values.forEach(function(value) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteStudent(student.id);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        table.appendChild(row);
    });
}


// DELETE STUDENT

function deleteStudent(id) {

    const confirmDelete = confirm("Do you want to delete this student?");

    if (!confirmDelete) return;

    students = students.filter(function(student) {
        return student.id !== id;
    });

    saveData();
    displayStudents();
}


// ADD COURSE

const courseForm = document.getElementById("courseForm");

if (courseForm) {

    courseForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("courseName").value.trim();
        const code = document.getElementById("courseCode").value.trim();
        const duration = document.getElementById("courseDuration").value;

        const duplicate = courses.some(function(course) {
            return course.code.toLowerCase() === code.toLowerCase();
        });

        if (duplicate) {
            alert("This course code already exists!");
            return;
        }

        const course = {
            id: Date.now(),
            name: name,
            code: code,
            duration: duration
        };

        courses.push(course);

        saveData();
        displayCourses();

        courseForm.reset();

        alert("Course added successfully!");
    });
}


// DISPLAY COURSES

function displayCourses() {

    const courseList = document.getElementById("courseList");

    if (!courseList) return;

    document.getElementById("totalCourses").textContent = courses.length;

    if (courses.length === 0) {
        courseList.innerHTML = '<p class="muted">No courses added yet.</p>';
        return;
    }

    courseList.innerHTML = "";

    courses.forEach(function(course) {

        const item = document.createElement("div");
        item.className = "course-item";

        const heading = document.createElement("h3");
        heading.textContent = course.name;

        const code = document.createElement("p");
        code.textContent = "Course Code: " + course.code;

        const duration = document.createElement("p");
        duration.textContent = "Duration: " + course.duration;

        item.append(heading, code, duration);
        courseList.appendChild(item);
    });
}


// CONTACT FORM

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        if (!name || !email || !message) {
            alert("Please fill all fields.");
            return;
        }

        document.getElementById("contactStatus").textContent =
            "Thank you! Your message has been received in this demo.";

        contactForm.reset();
    });
}


// INITIALIZE WEBSITE

displayStudents();
displayCourses();

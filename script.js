let students = [];
let editIndex = -1;

const nameInput = document.getElementById("name");
const idInput = document.getElementById("id");
const emailInput = document.getElementById("email");
const courseInput = document.getElementById("course");
const message = document.getElementById("message");
const submitBtn = document.getElementById("submitBtn");
const searchInput = document.getElementById("search");

// Load from localStorage
window.onload = () => {
  const data = localStorage.getItem("students");
  if (data) students = JSON.parse(data);
  displayStudents();
};

// ADD / UPDATE
submitBtn.addEventListener("click", () => {
  let name = nameInput.value.trim();
  let id = idInput.value.trim();
  let email = emailInput.value.trim();
  let course = courseInput.value.trim();

  if (!name || !id || !email || !course) {
    showMessage("All fields are required!", "red");
    return;
  }

  // UNIQUE ID CHECK
  const idExists = students.some(
    (student, index) => student.id === id && index !== editIndex
  );

  if (idExists) {
    showMessage("Student ID already exists!", "red");
    return;
  }

  if (editIndex === -1) {
    students.push({ name, id, email, course });
    showMessage("Student registered successfully!", "green");
  } else {
    students[editIndex] = { name, id, email, course };
    showMessage("Student updated successfully!", "green");
    editIndex = -1;
    submitBtn.innerText = "Register Student";
  }

  clearInputs();
  saveToStorage();
  displayStudents();
});

// DISPLAY
function displayStudents(list = students) {
  const table = document.getElementById("studentTable");
  table.innerHTML = "";

  list.forEach((s, i) => {
    table.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${s.name}</td>
        <td>${s.id}</td>
        <td>${s.email}</td>
        <td>${s.course}</td>
        <td>
          <button class="action-btn edit-btn" onclick="editStudent(${i})">Edit</button>
          <button class="action-btn delete-btn" onclick="deleteStudent(${i})">Delete</button>
        </td>
      </tr>
    `;
  });

  document.getElementById("total").innerText = list.length;
}

// EDIT
function editStudent(index) {
  const s = students[index];
  nameInput.value = s.name;
  idInput.value = s.id;
  emailInput.value = s.email;
  courseInput.value = s.course;
  editIndex = index;
  submitBtn.innerText = "Update Student";
}

// DELETE
function deleteStudent(index) {
  if (confirm("Delete this student?")) {
    students.splice(index, 1);
    saveToStorage();
    displayStudents();
  }
}

// SEARCH
searchInput.addEventListener("input", () => {
  const q = searchInput.value.toLowerCase();
  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(q) ||
    s.id.toLowerCase().includes(q) ||
    s.course.toLowerCase().includes(q)
  );
  displayStudents(filtered);
});

// SORT
function sortByName() {
  students.sort((a,b) => a.name.localeCompare(b.name));
  displayStudents();
}
function sortByID() {
  students.sort((a,b) => a.id.localeCompare(b.id));
  displayStudents();
}
function sortByCourse() {
  students.sort((a,b) => a.course.localeCompare(b.course));
  displayStudents();
}

// HELPERS
function clearInputs() {
  nameInput.value = "";
  idInput.value = "";
  emailInput.value = "";
  courseInput.value = "";
}

function showMessage(msg, color) {
  message.style.color = color;
  message.innerText = msg;
  setTimeout(() => message.innerText = "", 3000);
}

function saveToStorage() {
  localStorage.setItem("students", JSON.stringify(students));
}

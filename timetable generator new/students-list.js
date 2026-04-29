function loadStudents() {
  const tableBody = document.querySelector("#studentsTable tbody");
  if (!tableBody) {
    return;
  }

  const students = JSON.parse(window.localStorage.getItem("students") || "[]");
  tableBody.innerHTML = "";

  students.forEach((student) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${student.roll_no}</td>
      <td>${student.className || "-"}</td>
    `;
    tableBody.appendChild(tr);
  });
}

document.addEventListener("DOMContentLoaded", loadStudents);
const studentWelcome = document.getElementById("studentWelcome");
const studentViewForm = document.getElementById("studentViewForm");
const studentClassNameInput = document.getElementById("studentClassName");
const studentResultSection = document.getElementById("studentResultSection");
const studentTimetableTable = document.getElementById("studentTimetableTable");

const studentRollNo = window.localStorage.getItem("studentRollNo") || "Student";
const classNameFromLogin = window.localStorage.getItem("studentClassName") || "";

studentWelcome.textContent = `Welcome ${studentRollNo}`;
if (classNameFromLogin) {
  studentClassNameInput.value = classNameFromLogin;
}

function renderStudentTable(tableData) {
  const headerCells = ['<th>Day</th>'];
  for (let i = 1; i <= tableData.slotsPerDay; i += 1) {
    headerCells.push(`<th>Period ${i}</th>`);
  }

  const bodyRows = tableData.rows
    .map((row) => {
      const cells = row.slots.map((slot) => `<td>${slot}</td>`).join("");
      return `<tr><th>${row.day}</th>${cells}</tr>`;
    })
    .join("");

  studentTimetableTable.innerHTML = `
    <caption>${tableData.className} Weekly Timetable</caption>
    <thead><tr>${headerCells.join("")}</tr></thead>
    <tbody>${bodyRows}</tbody>
  `;
}

studentViewForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const className = studentClassNameInput.value.trim();
  const all = JSON.parse(window.localStorage.getItem("generatedTimetables") || "[]");
  const match = all.find((item) => item.className.toLowerCase() === className.toLowerCase());

  if (!match) {
    alert("No timetable generated for this class yet.");
    studentResultSection.classList.add("hidden");
    return;
  }

  renderStudentTable(match);
  studentResultSection.classList.remove("hidden");
});

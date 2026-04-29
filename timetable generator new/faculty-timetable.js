const timetableForm = document.getElementById("timetableForm");
const resultSection = document.getElementById("resultSection");
const timetableTable = document.getElementById("timetableTable");
const downloadCsvBtn = document.getElementById("downloadCsvBtn");
const printBtn = document.getElementById("printBtn");
const facultyWelcome = document.getElementById("facultyWelcome");

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

let latestTableData = null;

const storedEmail = window.localStorage.getItem("facultyEmail");
if (storedEmail && facultyWelcome) {
  facultyWelcome.textContent = `Logged in as ${storedEmail}`;
}

function parseSubjects(rawValue) {
  return rawValue
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function generateRoundRobinSchedule(subjects, totalSlots) {
  const schedule = [];
  let pointer = 0;

  for (let i = 0; i < totalSlots; i += 1) {
    let selected = subjects[pointer % subjects.length];

    if (i > 0 && selected === schedule[i - 1] && subjects.length > 1) {
      pointer += 1;
      selected = subjects[pointer % subjects.length];
    }

    schedule.push(selected);
    pointer += 1;
  }

  return schedule;
}

function buildTableData(className, slotsPerDay, subjects) {
  const totalSlots = DAYS.length * slotsPerDay;
  const rotation = generateRoundRobinSchedule(subjects, totalSlots);
  const rows = [];
  let index = 0;

  for (const day of DAYS) {
    const daySlots = [];
    for (let p = 0; p < slotsPerDay; p += 1) {
      daySlots.push(rotation[index]);
      index += 1;
    }
    rows.push({ day, slots: daySlots });
  }

  return {
    className,
    slotsPerDay,
    rows
  };
}

function renderTable(tableData) {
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

  timetableTable.innerHTML = `
    <caption>${tableData.className} Weekly Timetable</caption>
    <thead><tr>${headerCells.join("")}</tr></thead>
    <tbody>${bodyRows}</tbody>
  `;
}

function saveGeneratedTimetable(tableData) {
  const key = "generatedTimetables";
  const existing = JSON.parse(window.localStorage.getItem(key) || "[]");
  const filtered = existing.filter((item) => item.className !== tableData.className);
  filtered.push({
    ...tableData,
    createdAt: new Date().toISOString(),
    facultyEmail: window.localStorage.getItem("facultyEmail") || "unknown"
  });
  window.localStorage.setItem(key, JSON.stringify(filtered));
}

function tableDataToCsv(tableData) {
  const rows = [];
  const header = ["Day"];
  for (let i = 1; i <= tableData.slotsPerDay; i += 1) {
    header.push(`Period ${i}`);
  }
  rows.push(header);

  tableData.rows.forEach((row) => {
    rows.push([row.day, ...row.slots]);
  });

  return rows
    .map((row) =>
      row
        .map((item) => `"${String(item).replace(/"/g, '""')}"`)
        .join(",")
    )
    .join("\n");
}

timetableForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const className = document.getElementById("className").value.trim();
  const slotsPerDay = Number(document.getElementById("slotsPerDay").value);
  const subjectsRaw = document.getElementById("subjectsInput").value;
  const subjects = parseSubjects(subjectsRaw);

  if (!className) {
    alert("Please enter class/section.");
    return;
  }

  if (!Number.isInteger(slotsPerDay) || slotsPerDay <= 0 || slotsPerDay > 10) {
    alert("Periods per day should be between 1 and 10.");
    return;
  }

  if (subjects.length === 0) {
    alert("Please enter at least one subject.");
    return;
  }

  latestTableData = buildTableData(className, slotsPerDay, subjects);
  renderTable(latestTableData);
  saveGeneratedTimetable(latestTableData);
  resultSection.classList.remove("hidden");
});

downloadCsvBtn.addEventListener("click", () => {
  if (!latestTableData) {
    return;
  }

  const csv = tableDataToCsv(latestTableData);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${latestTableData.className}-timetable.csv`;
  link.click();
  URL.revokeObjectURL(url);
});

printBtn.addEventListener("click", () => {
  if (!latestTableData) {
    return;
  }
  window.print();
});

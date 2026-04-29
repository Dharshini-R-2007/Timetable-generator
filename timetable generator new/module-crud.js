const moduleForm = document.getElementById("moduleForm");
const moduleTableBody = document.getElementById("moduleTableBody");
const pageTitle = document.getElementById("pageTitle");

function getRecords() {
  return JSON.parse(window.localStorage.getItem(window.MODULE_CONFIG.storageKey) || "[]");
}

function setRecords(records) {
  window.localStorage.setItem(window.MODULE_CONFIG.storageKey, JSON.stringify(records));
}

function renderTable() {
  const records = getRecords();
  moduleTableBody.innerHTML = "";

  records.forEach((record, index) => {
    const row = document.createElement("tr");
    const cells = window.MODULE_CONFIG.fields
      .map((field) => `<td>${record[field.name] || "-"}</td>`)
      .join("");
    row.innerHTML = `
      ${cells}
      <td>
        <button class="module-btn danger" data-index="${index}" type="button">Delete</button>
      </td>
    `;
    moduleTableBody.appendChild(row);
  });
}

function buildInputs() {
  const container = document.getElementById("moduleInputs");
  container.className = window.MODULE_CONFIG.fields.length > 2 ? "module-grid" : "module-grid full";
  container.innerHTML = "";

  window.MODULE_CONFIG.fields.forEach((field) => {
    const input = document.createElement("input");
    input.className = "module-input";
    input.name = field.name;
    input.placeholder = field.placeholder;
    input.required = true;
    container.appendChild(input);
  });
}

function buildHeader() {
  pageTitle.textContent = window.MODULE_CONFIG.title;
  document.title = window.MODULE_CONFIG.title;

  const headerRow = document.getElementById("moduleHeaderRow");
  headerRow.innerHTML = window.MODULE_CONFIG.fields
    .map((field) => `<th>${field.label}</th>`)
    .join("") + "<th>Action</th>";
}

moduleForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(moduleForm);
  const item = {};

  window.MODULE_CONFIG.fields.forEach((field) => {
    item[field.name] = (formData.get(field.name) || "").toString().trim();
  });

  const allFilled = Object.values(item).every(Boolean);
  if (!allFilled) {
    alert("Please fill all fields.");
    return;
  }

  const records = getRecords();
  records.push(item);
  setRecords(records);
  moduleForm.reset();
  renderTable();
});

moduleTableBody.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-index]");
  if (!button) {
    return;
  }
  const index = Number(button.getAttribute("data-index"));
  const records = getRecords();
  records.splice(index, 1);
  setRecords(records);
  renderTable();
});

buildHeader();
buildInputs();
renderTable();

const studentForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const togglePasswordBtn = document.getElementById("togglePassword");

if (passwordInput && togglePasswordBtn) {
  togglePasswordBtn.addEventListener("click", () => {
    passwordInput.type = passwordInput.type === "password" ? "text" : "password";
  });
}

function getLocalStudents() {
  return JSON.parse(window.localStorage.getItem("students") || "[]");
}

studentForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const rollNo = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const found = getLocalStudents().find(
    (student) => student.roll_no.toLowerCase() === rollNo.toLowerCase() && student.password === password
  );

  if (!found) {
    alert("Invalid roll number or password.");
    return;
  }

  window.localStorage.setItem("studentRollNo", found.roll_no);
  window.localStorage.setItem("studentClassName", found.className || "");
  window.location.href = "student-dashboard.html";
});

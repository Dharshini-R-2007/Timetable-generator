const passwordInput = document.getElementById("password");
const togglePasswordBtn = document.getElementById("togglePassword");

if (passwordInput && togglePasswordBtn) {

  togglePasswordBtn.addEventListener("click", () => {

    const isHidden = passwordInput.type === "password";

    passwordInput.type = isHidden ? "text" : "password";

  });

}

const form = document.getElementById("loginForm");

if (form && !window.validateAdmin) {

  form.addEventListener("submit", (e) => {

    e.preventDefault();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const facultyMembers = JSON.parse(window.localStorage.getItem("facultyMembers") || "[]");

    // If admin already added faculty records, enforce credential check.
    if (facultyMembers.length > 0) {
      const match = facultyMembers.find((member) => {
        const sameEmail = (member.facultyEmail || "").toLowerCase() === email.toLowerCase();
        const samePassword = (member.facultyPassword || "") === password;
        return sameEmail && samePassword;
      });

      if (!match) {
        alert("Invalid faculty email or password.");
        return;
      }
    }

    window.localStorage.setItem("facultyEmail", email);
    window.location.href = "faculty-dashboard.html";

  });

}
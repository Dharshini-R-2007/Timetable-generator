document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("addStudentForm");

  form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const roll = document.getElementById("rollNumber").value.trim();
    const password = document.getElementById("studentPassword").value.trim();
    const className = document.getElementById("studentClass").value.trim();

    const localStudents = JSON.parse(window.localStorage.getItem("students") || "[]");
    const filtered = localStudents.filter((item) => item.roll_no.toLowerCase() !== roll.toLowerCase());
    filtered.push({
      roll_no: roll,
      password,
      className
    });
    window.localStorage.setItem("students", JSON.stringify(filtered));

    // Optional backend write. Local save remains the source of truth for now.
    if (window.db) {
      try {
        const { error } = await window.db
          .from("students")
          .insert([
            {
              roll_no: roll,
              password: password,
              class_name: className
            }
          ]);
        if (error) {
          console.error(error);
        }
      } catch (err) {
        console.error(err);
      }
    }

    alert("Student registered successfully");

    form.reset();

  });

});
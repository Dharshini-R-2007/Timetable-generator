window.ADMIN_ACCOUNTS = [
  { email: "24z319@psgtech.ac.in", password: "#1234" },
  { email: "24z304@psgtech.ac.in", password: "#12345" },
];

window.validateAdmin = function (email, password) {
  var normalizedEmail = (email || "").trim().toLowerCase();

  return window.ADMIN_ACCOUNTS.some(function (a) {
    return (
      a.email.toLowerCase() === normalizedEmail &&
      a.password === password
    );
  });
};
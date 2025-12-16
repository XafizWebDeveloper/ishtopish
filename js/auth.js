function login() {
  const phone = document.getElementById("phone").value;
  const pin = document.getElementById("pin").value;

  if (!phone || !pin) {
    document.getElementById("msg").innerText = "Маълумот киритинг";
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || {};

  if (users[phone]) {
    if (users[phone] === pin) {
      localStorage.setItem("loggedUser", phone);
      window.location.href = "employer.html";
    } else {
      document.getElementById("msg").innerText = "PIN нотўғри";
    }
  } else {
    users[phone] = pin;
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("loggedUser", phone);
    window.location.href = "employer.html";
  }
}

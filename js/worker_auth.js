function loginWorker() {
  const phone = document.getElementById("phone").value;
  const pin = document.getElementById("pin").value;

  if (!phone || !pin) {
    document.getElementById("msg").innerText = "Маълумот киритинг";
    return;
  }

  // Ишчи аккаунтлар LocalStorage’да сақланади
  const workers = JSON.parse(localStorage.getItem("workers")) || {};

  if (workers[phone]) {
    // Кириш
    if (workers[phone] === pin) {
      localStorage.setItem("loggedWorker", phone);
      window.location.href = "worker.html";
    } else {
      document.getElementById("msg").innerText = "PIN нотўғри";
    }
  } else {
    // Рўйхатдан ўтиш (биринчи марта)
    workers[phone] = pin;
    localStorage.setItem("workers", JSON.stringify(workers));
    localStorage.setItem("loggedWorker", phone);
    window.location.href = "worker.html";
  }
}

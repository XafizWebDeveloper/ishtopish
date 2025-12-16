function getWorkers() {
  return JSON.parse(localStorage.getItem("workersList")) || [];
}

function addWorker() {
  const name = document.getElementById("name").value;
  const skills = document.getElementById("skills").value;
  const experience = document.getElementById("experience").value;
  const phone = document.getElementById("phone").value;
  const about = document.getElementById("about").value;

  if (!name || !skills || !phone) {
    alert("Керакли маълумотларни киритинг");
    return;
  }

  const workers = getWorkers();
  workers.push({ name, skills, experience, phone, about });
  localStorage.setItem("workersList", JSON.stringify(workers));

  renderWorkers();
  document.querySelectorAll("input, textarea").forEach(el => el.value = "");
}

function renderWorkers() {
  const workers = getWorkers();
  const list = document.getElementById("workerList");
  list.innerHTML = "";

  workers.forEach(worker => {
    const card = document.createElement("div");
    card.style.border = "1px solid #ccc";
    card.style.padding = "10px";
    card.style.margin = "10px 0";
    card.style.borderRadius = "5px";
    card.innerHTML = `
      <h4>${worker.name}</h4>
      <p><strong>Малака:</strong> ${worker.skills}</p>
      <p><strong>Тажриба:</strong> ${worker.experience}</p>
      <p><strong>Телефон:</strong> ${worker.phone}</p>
      <p>${worker.about}</p>
    `;
    list.appendChild(card);
  });
}

renderWorkers();

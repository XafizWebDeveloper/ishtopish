function getJobs() {
  return JSON.parse(localStorage.getItem("jobs")) || [];
}

function addJob() {
  const jobName = document.getElementById("jobName").value;
  const phone = document.getElementById("phone").value;

  if (!jobName || !phone) {
    alert("Иш номи ва телефон киритинг");
    return;
  }

  const jobs = getJobs();
  jobs.push({ jobName, phone });
  localStorage.setItem("jobs", JSON.stringify(jobs));

  document.getElementById("jobName").value = "";
  document.getElementById("phone").value = "";

  renderJobs();
}

function renderJobs() {
  const jobs = getJobs();
  const list = document.getElementById("jobList");
  list.innerHTML = "";

  jobs.forEach((job) => {
    const li = document.createElement("li");
    li.innerText = `${job.jobName} — ${job.phone}`;
    list.appendChild(li);
  });
}

renderJobs();

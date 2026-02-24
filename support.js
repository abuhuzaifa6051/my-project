const newTicketBtn = document.getElementById("newTicket");
const closeBtn = document.getElementById("closeBtn");
const popup = document.getElementById("popupForm");
const form = document.getElementById("ticketForm");

const totalCount = document.getElementById("totalCount");
const openCount = document.getElementById("openCount");
const progressCount = document.getElementById("progressCount");
const resolvedCount = document.getElementById("resolvedCount");

let ticketItems = JSON.parse(localStorage.getItem("tickets")) || [];

let pieChart;
let barChart;

renderAll();

newTicketBtn.onclick = () => popup.classList.add("active");
closeBtn.onclick = () => popup.classList.remove("active");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const ticket = {
    id: Date.now(),
    title: title.value,
    priority: priority.value,
    email: email.value,
    description: description.value,
    status: "open",
  };

  ticketItems.unshift(ticket);
  saveData();
  renderAll();
  popup.classList.remove("active");
  form.reset();
});

function renderAll() {
  updateStats();
  renderCharts();
  renderBoard();
}

function updateStats() {
  const total = ticketItems.length;
  const open = ticketItems.filter((t) => t.status === "open").length;
  const progress = ticketItems.filter((t) => t.status === "in-progress").length;
  const resolved = ticketItems.filter((t) => t.status === "resolved").length;

  totalCount.textContent = total;
  openCount.textContent = open;
  progressCount.textContent = progress;
  resolvedCount.textContent = resolved;
}

function renderCharts() {
  const open = ticketItems.filter((t) => t.status === "open").length;
  const progress = ticketItems.filter((t) => t.status === "in-progress").length;
  const resolved = ticketItems.filter((t) => t.status === "resolved").length;

  if (pieChart) pieChart.destroy();
  if (barChart) barChart.destroy();

  pieChart = new Chart(document.getElementById("pieChart"), {
    type: "doughnut",
    data: {
      labels: ["Open", "In Progress", "Resolved"],
      datasets: [
        {
          data: [open, progress, resolved],
          backgroundColor: ["#2563eb", "#f97316", "#10b981"],
        },
      ],
    },
  });

  barChart = new Chart(document.getElementById("barChart"), {
    type: "bar",
    data: {
      labels: ["Open", "In Progress", "Resolved"],
      datasets: [
        {
          data: [open, progress, resolved],
          backgroundColor: ["#2563eb", "#f97316", "#10b981"],
        },
      ],
    },
  });
}

function renderBoard() {
  document.getElementById("todoColumn").innerHTML = "";
  document.getElementById("progressColumn").innerHTML = "";
  document.getElementById("resolvedColumn").innerHTML = "";

  ticketItems.forEach((ticket) => {
    const div = document.createElement("div");
    div.className = "board-ticket";
    div.textContent = ticket.title;

    div.onclick = () => {
      if (ticket.status === "open") ticket.status = "in-progress";
      else if (ticket.status === "in-progress") ticket.status = "resolved";
      else ticket.status = "open";

      saveData();
      renderAll();
    };

    if (ticket.status === "open")
      document.getElementById("todoColumn").appendChild(div);
    else if (ticket.status === "in-progress")
      document.getElementById("progressColumn").appendChild(div);
    else document.getElementById("resolvedColumn").appendChild(div);
  });
}

function saveData() {
  localStorage.setItem("tickets", JSON.stringify(ticketItems));
}

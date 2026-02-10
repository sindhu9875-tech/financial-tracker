let chart;
let isEnglish = true;

function calculateEMI() {
  const P = +amount.value;
  const r = +rate.value / 12 / 100;
  const n = +tenure.value * 12;

  if (!P || !r || !n) return alert("Fill all fields");

  const emiVal = (P * r * Math.pow(1 + r, n)) /
                 (Math.pow(1 + r, n) - 1);

  const total = emiVal * n;
  const interest = total - P;

  emi.innerText = emiVal.toFixed(2);
  payment.innerText = total.toFixed(2);
  interestText.innerText;
  interestSpan = document.getElementById("interest");
  interestSpan.innerText = interest.toFixed(2);

  drawChart(P, interest);
}

function drawChart(principal, interest) {
  if (chart) chart.destroy();

  chart = new Chart(emiChart, {
    type: "pie",
    data: {
      labels: ["Principal", "Interest"],
      datasets: [{
        data: [principal, interest],
        backgroundColor: [" #2e7d32", "#72b823"]
      }]
    }
  });
}

function compareLoans() {
  const a = +bankA.value;
  const b = +bankB.value;

  if (!a || !b) return;

  compareResult.innerText =
    a < b ? "Bank A is cheaper 📉" :
    b < a ? "Bank B is cheaper 📉" :
    "Both have same interest";
}

function setReminder() {
  if (!emiDate.value) return;
  reminderMsg.innerText =
    "Reminder set for " + emiDate.value + " 📅 (demo)";
}

function toggleLanguage() {
  isEnglish = !isEnglish;

  title.innerText = isEnglish
    ? "Loan EMI Awareness Dashboard"
    : "లోన్ EMI అవగాహన డాష్‌బోర్డ్";

  calcTitle.innerText = isEnglish
    ? "EMI Calculator"
    : "EMI గణన";

  chartTitle.innerText = isEnglish
    ? "Loan Breakdown"
    : "లోన్ వివరాలు";

  compareTitle.innerText = isEnglish
    ? "Loan Comparison"
    : "లోన్ పోలిక";

  reminderTitle.innerText = isEnglish
    ? "EMI Reminder"
    : "EMI గుర్తింపు";
}
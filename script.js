
const defaults = [
  { name: "House Expenses", percent: 50, color: "#2563eb" },
  { name: "Personal Expenses", percent: 10, color: "#f59e0b" },
  { name: "Shopping", percent: 5, color: "#ec4899" },
  { name: "Food", percent: 10, color: "#10b981" },
  { name: "Savings", percent: 10, color: "#8b5cf6" },
  { name: "Investment", percent: 5, color: "#06b6d4" },
  { name: "Emergency Fund", percent: 3, color: "#ef4444" },
  { name: "Education", percent: 2, color: "#84cc16" },
  { name: "Travel", percent: 3, color: "#f97316" },
  { name: "Other Expenses", percent: 2, color: "#64748b" }
];

let categories = defaults.map(item => ({...item}));

const salaryInput = document.getElementById("salary");
const results = document.getElementById("results");
const totalOutput = document.getElementById("total");
const percentTotal = document.getElementById("percentTotal");
const chart = document.getElementById("chart");
const legend = document.getElementById("legend");

function money(amount) {
  return amount.toLocaleString("en-IN", {
    maximumFractionDigits: 2
  });
}

function calculate() {
  const salary = Math.max(0, Number(salaryInput.value) || 0);

  results.innerHTML = "";
  legend.innerHTML = "";

  let total = 0;
  let percentageSum = 0;
  let chartParts = [];
  let angle = 0;

  categories.forEach((item, index) => {
    const percent = Math.max(0, Number(item.percent) || 0);
    const amount = salary * percent / 100;

    total += amount;
    percentageSum += percent;

    const row = document.createElement("div");
    row.className = "result";

    const name = document.createElement("span");
    name.textContent = item.name;

    const percentInput = document.createElement("input");
    percentInput.type = "number";
    percentInput.min = "0";
    percentInput.max = "100";
    percentInput.step = "0.5";
    percentInput.value = item.percent;
    percentInput.setAttribute("aria-label", item.name + " percentage");

    percentInput.addEventListener("input", () => {
      categories[index].percent = percentInput.value;
      calculate();
    });

    const amountText = document.createElement("strong");
    amountText.textContent = money(amount);

    row.append(name, percentInput, amountText);
    results.appendChild(row);

    const itemLegend = document.createElement("div");
    itemLegend.className = "legend-item";

    const dot = document.createElement("span");
    dot.className = "dot";
    dot.style.background = item.color;

    const label = document.createElement("span");
    label.textContent = item.name + " (" + percent + "%)";

    itemLegend.append(dot, label);
    legend.appendChild(itemLegend);
  });

  totalOutput.textContent = money(total);
  percentTotal.textContent = percentageSum.toFixed(1) + "%";

  if (percentageSum > 0) {
    categories.forEach(item => {
      const percent = Math.max(0, Number(item.percent) || 0);
      const nextAngle = angle + (percent / percentageSum) * 360;

      chartParts.push(
        `${item.color} ${angle}deg ${nextAngle}deg`
      );

      angle = nextAngle;
    });

    chart.style.background =
      "conic-gradient(" + chartParts.join(", ") + ")";
  } else {
    chart.style.background = "#ddd";
  }
}

// Salary input
salaryInput.addEventListener("input", calculate);

// Dark mode
document.getElementById("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark");

  document.getElementById("themeBtn").textContent =
    document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// PDF report
document.getElementById("pdfBtn").addEventListener("click", () => {
  window.print();
});

// Reset percentages
document.getElementById("resetBtn").addEventListener("click", () => {
  categories = defaults.map(item => ({...item}));
  calculate();
});

calculate();

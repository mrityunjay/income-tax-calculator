const fmt = (n) =>
  "₹" + Number(n).toLocaleString("en-IN", { maximumFractionDigits: 0 });

// New regime slabs, FY 2024-25
const slabs = [
  { upto: 300000, rate: 0 },
  { upto: 700000, rate: 0.05 },
  { upto: 1000000, rate: 0.1 },
  { upto: 1200000, rate: 0.15 },
  { upto: 1500000, rate: 0.2 },
  { upto: Infinity, rate: 0.3 },
];

function calculate() {
  const income = parseFloat(document.getElementById("income").value) || 0;

  let tax = 0;
  let lower = 0;
  for (const slab of slabs) {
    if (income > lower) {
      const taxable = Math.min(income, slab.upto) - lower;
      tax += taxable * slab.rate;
      lower = slab.upto;
    } else {
      break;
    }
  }

  // Section 87A rebate: no tax if taxable income <= 7,00,000
  if (income <= 700000) tax = 0;

  const cess = tax * 0.04;
  const total = tax + cess;

  document.getElementById("tax").textContent = fmt(tax);
  document.getElementById("cess").textContent = fmt(cess);
  document.getElementById("total").textContent = fmt(total);
  document.getElementById("result").hidden = false;
}

document.getElementById("calc").addEventListener("click", calculate);
calculate();

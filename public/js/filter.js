const taxSwitch = document.getElementById("includeTax");

function updatePrices() {
  for (const price of document.querySelectorAll("[data-price]")) {
    const base = Number(price.dataset.price);
    const total = taxSwitch.checked ? base * 1.18 : base;
    price.textContent = "₹" + total.toLocaleString("en-IN", { maximumFractionDigits: 2 });
  }
}

taxSwitch.addEventListener("change", updatePrices);
window.addEventListener("pageshow", updatePrices);

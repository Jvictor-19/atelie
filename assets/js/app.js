document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("comandaForm");
  const addItemBtn = document.getElementById("addItemBtn");
  const itemsBody = document.getElementById("itemsBody");
  const resetBtn = document.getElementById("resetBtn");

  let comanda = new Comanda();

  // Atualizar totais
  function updateTotals() {
    comanda.items = [];
    itemsBody.querySelectorAll(".item-row").forEach(row => {
      const name = row.querySelector(".item-name").value;
      const qty = parseInt(row.querySelector(".item-quantity").value) || 0;
      const price = parseFloat(row.querySelector(".item-price").value) || 0;

      comanda.addItem(name, qty, price);

      row.querySelector(".item-total").textContent = formatCurrency(qty * price);
    });

    document.getElementById("totalItems").textContent = comanda.totalItems;
    document.getElementById("grandTotal").textContent = formatCurrency(comanda.grandTotal);
  }

  // Adicionar item
  addItemBtn.addEventListener("click", () => {
    const row = document.createElement("tr");
    row.classList.add("item-row");
    row.innerHTML = `
      <td><input type="text" class="item-name input"></td>
      <td><input type="number" min="1" value="1" class="item-quantity input"></td>
      <td><input type="number" min="0" step="0.01" class="item-price input"></td>
      <td class="item-total text-right">R$ 0,00</td>
      <td><button type="button" class="remove-item btn-danger">Remover</button></td>
    `;
    itemsBody.appendChild(row);
    bindRowEvents(row);
  });

  // Eventos de linha
  function bindRowEvents(row) {
    row.querySelectorAll("input").forEach(input => {
      input.addEventListener("input", updateTotals);
    });
    row.querySelector(".remove-item").addEventListener("click", () => {
      row.remove();
      updateTotals();
    });
  }

  // Primeira linha
  bindRowEvents(document.querySelector(".item-row"));

  // Gerar comanda
  form.addEventListener("submit", e => {
    e.preventDefault();

    comanda.clientName = document.getElementById("clientName").value;
    comanda.clientContact = document.getElementById("clientContact").value;
    comanda.deliveryDate = document.getElementById("deliveryDate").value;
    comanda.paymentMethod = document.getElementById("paymentMethod").value;

    if (!comanda.clientName || !comanda.clientContact) {
      alert("Preencha os dados do cliente corretamente!");
      return;
    }

    const printSection = document.getElementById("printSection");
    printSection.innerHTML = comanda.buildReceipt();
    window.print();
  });

  // Resetar comanda
  resetBtn.addEventListener("click", () => {
    if (confirm("Deseja iniciar uma nova comanda?")) {
      form.reset();
      itemsBody.innerHTML = "";
      addItemBtn.click(); // adiciona linha inicial
      comanda = new Comanda();
      updateTotals();
    }
  });

  updateTotals();
});

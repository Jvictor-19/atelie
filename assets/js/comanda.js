class Comanda {
  constructor() {
    this.clientName = "";
    this.clientContact = "";
    this.deliveryDate = "";
    this.paymentMethod = "Dinheiro";
    this.items = [];
  }

  addItem(name, quantity, price) {
    if (!name || quantity <= 0 || price < 0) return;
    this.items.push({ name, quantity, price });
  }

  removeItem(index) {
    this.items.splice(index, 1);
  }

  get totalItems() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  get grandTotal() {
    return this.items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  }

  buildReceipt() {
    return `
      <div class="p-4 border-b mb-2">
        <img src="assets/img/logo.png" alt="Logo" class="w-16 mx-auto">
        <h2 class="text-center font-bold">Comanda</h2>
        <p><strong>Cliente:</strong> ${this.clientName}</p>
        <p><strong>Contato:</strong> ${this.clientContact}</p>
        <p><strong>Data de emissão:</strong> ${getToday()}</p>
        <p><strong>Entrega:</strong> ${this.deliveryDate}</p>
      </div>
      <table class="w-full text-sm mb-2">
        <thead class="bg-gray-200">
          <tr><th>Produto</th><th>Qtd</th><th>Unit.</th><th>Total</th></tr>
        </thead>
        <tbody>
          ${this.items.map(item => `
            <tr>
              <td>${item.name}</td>
              <td>${item.quantity}</td>
              <td>${formatCurrency(item.price)}</td>
              <td>${formatCurrency(item.quantity * item.price)}</td>
            </tr>`).join("")}
        </tbody>
      </table>
      <div class="text-right">
        <p><strong>Itens:</strong> ${this.totalItems}</p>
        <p><strong>Total:</strong> ${formatCurrency(this.grandTotal)}</p>
        <p><strong>Pagamento:</strong> ${this.paymentMethod}</p>
      </div>
    `;
  }
}

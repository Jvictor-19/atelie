// Funções utilitárias
function formatCurrency(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function getToday() {
  return new Date().toLocaleDateString("pt-BR");
}

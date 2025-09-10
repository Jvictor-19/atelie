document.addEventListener("DOMContentLoaded", () => {
  const dataEmissao = document.getElementById("dataEmissao");
  const clienteNome = document.getElementById("clienteNome");
  const clienteContato = document.getElementById("clienteContato");
  const dataEntrega = document.getElementById("dataEntrega");
  const addItemBtn = document.getElementById("addItemBtn");
  const produtoNome = document.getElementById("produtoNome");
  const produtoQtd = document.getElementById("produtoQtd");
  const produtoValor = document.getElementById("produtoValor");
  const produtoTotal = document.getElementById("produtoTotal");
  const subtotalEl = document.getElementById("subtotal");
  const sinalPagoEl = document.getElementById("sinalPago");
  const valorRestanteEl = document.getElementById("valorRestante");
  const totalEl = document.getElementById("total");
  const novaComandaBtn = document.getElementById("novaComandaBtn");
  const imprimirBtn = document.getElementById("imprimirBtn");

  let subtotal = 0;

  // 📌 Atualizar data e hora no cabeçalho
  function atualizarDataHora() {
    const agora = new Date();
    const formatado = agora.toLocaleString("pt-BR", {
      dateStyle: "short",
      timeStyle: "short"
    });
    dataEmissao.textContent = formatado;
  }
  atualizarDataHora();

  // 📌 Formatar telefone automaticamente
  clienteContato.addEventListener("input", (e) => {
    let valor = e.target.value.replace(/\D/g, ""); // remove não numéricos
    if (valor.length > 11) valor = valor.slice(0, 11);

    if (valor.length <= 10) {
      e.target.value = valor.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
    } else {
      e.target.value = valor.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3");
    }
  });

  // 📌 Adicionar item
  addItemBtn.addEventListener("click", () => {
    const qtd = parseInt(produtoQtd.value) || 0;
    const valor = parseFloat(produtoValor.value) || 0;
    const totalItem = qtd * valor;

    subtotal += totalItem;
    produtoTotal.textContent = totalItem.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });

    atualizarTotais();
    limparInputs();
  });

  // 📌 Atualizar totais
  function atualizarTotais() {
    subtotalEl.textContent = subtotal.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    totalEl.textContent = subtotalEl.textContent;

    const situacao = document.querySelector("input[name='situacao']:checked").value;
    let sinal = 0;

    if (situacao === "sinal") {
      sinal = subtotal / 2;
    } else if (situacao === "integral") {
      sinal = subtotal;
    }

    sinalPagoEl.textContent = sinal.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    valorRestanteEl.textContent = (subtotal - sinal).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }

  // 📌 Limpar inputs de item
  function limparInputs() {
    produtoNome.value = "";
    produtoQtd.value = 1;
    produtoValor.value = "";
    produtoTotal.textContent = "R$ 0,00";
  }

  // 📌 Nova Comanda → reseta tudo
  novaComandaBtn.addEventListener("click", () => {
    clienteNome.value = "";
    clienteContato.value = "";
    dataEntrega.value = "";
    subtotal = 0;
    subtotalEl.textContent = "R$ 0,00";
    totalEl.textContent = "R$ 0,00";
    sinalPagoEl.textContent = "R$ 0,00";
    valorRestanteEl.textContent = "R$ 0,00";
    limparInputs();
    atualizarDataHora();
    // volta rádio para "Não Pago" e "Pix"
    document.querySelector("input[name='situacao'][value='nao']").checked = true;
    document.querySelector("input[name='forma'][value='pix']").checked = true;
  });

  // 📌 Imprimir
  imprimirBtn.addEventListener("click", () => {
    window.print();
  });
});

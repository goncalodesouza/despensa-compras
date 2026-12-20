/* VARIÁVEIS */
const botaoDespensa = document.getElementById("desp-btn");
const botaoLista = document.getElementById("list-btn");
const telaDespensa = document.getElementById("vista-despensa");
const telaLista = document.getElementById("vista-lista-compras");
const modal = document.getElementById("pop-up");
const AbrirModal = document.getElementById("addProd-btn");
const FecharModal = document.getElementById("fechar-btn");
const formulario = document.getElementById("modal-form");
let registo = [];
const CHAVE_STORAGE = "meu_app_registos_v1";

/* BOTÕES DE TROCA DE ABA */
function trocarTela(destino) {
  if (destino === "telaDespensa") {
    telaDespensa.hidden = false;
    telaLista.hidden = true;

    botaoDespensa.classList.add("ativo");
    botaoLista.classList.remove("ativo");
  } else {
    telaDespensa.hidden = true;
    telaLista.hidden = false;

    botaoDespensa.classList.remove("ativo");
    botaoLista.classList.add("ativo");
  }
}

botaoDespensa.addEventListener("click", () => {
  trocarTela("telaDespensa");
});

botaoLista.addEventListener("click", () => {
  trocarTela("telaLista");
});

/* BOTÃO DE ADICIONAR PRODUTO E POP-UP*/
function modalAberto() {
  if (formulario) {
    formulario.reset();
  }
  modal.hidden = false;
}

function modalFechado() {
  modal.hidden = true;
  if (formulario) {
    formulario.reset();
  }
}

AbrirModal.addEventListener("click", modalAberto);
FecharModal.addEventListener("click", modalFechado);

/* GUARDAR O FORMULÁRIO DO PRODUTO */
const inputImg = document.getElementById("imagem");
const inputNome = document.getElementById("nome-prod");
const inputLoja = document.getElementById("loja-nome");
const selectEstado = document.getElementById("estado-modal");
const inputPreco = document.getElementById("preco-prod");

function carregarRegisto() {
  const bruto = localStorage.getItem(CHAVE_STORAGE);
  if (!bruto) {
    return [];
  }

  try {
    const dados = JSON.parse(bruto);
    return Array.isArray(dados) ? dados : [];
  } catch {
    return [];
  }
}

function guardarRegisto() {
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(registo));
}
registo = carregarRegisto();

formulario.addEventListener("submit", (enviar) => {
  enviar.preventDefault();

  const NmProd = inputNome.value.trim();
  const LjProd = inputLoja.value.trim();
  const EtProd = selectEstado.value;
  const PrProd = inputPreco.value.trim();
  const PrNum = Number(PrProd);

  if (
    NmProd === "" ||
    LjProd === "" ||
    EtProd === "" ||
    PrProd === "" ||
    Number.isNaN(PrNum) ||
    PrNum < 0
  ) {
    return;
  }

  const ficheiroImg = inputImg.files[0] ?? null;

  const novoProd = {
    id: Date.now(),
    nome: NmProd,
    loja: LjProd,
    estado: EtProd,
    preco: PrNum,
    imagemNome: ficheiroImg ? ficheiroImg.name : null,
  };

  registo.push(novoProd);
  guardarRegisto();
  modalFechado();
});

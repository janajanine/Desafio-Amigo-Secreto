//O principal objetivo desse desafio é praticar as minhas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
let amigos = [];

function adicionarAmigo() {
  const campo = document.getElementById("amigo");
  const nome = campo.value.trim();

  if (nome === "") {
    alert("O campo está vazio. Por favor, digite um nome.");
    return;
  }

  amigos.push(nome);
  atualizarLista();
  document.getElementById("resultado").innerHTML = "";
  campo.value = "";
  campo.focus();
}

function atualizarLista() {
  const lista = document.getElementById("listaAmigos");
  lista.innerHTML = "";

  for (const amigo of amigos) {
    const item = document.createElement("li");
    item.textContent = amigo;
    lista.appendChild(item);
  }
}

function sortearAmigo() {
  if (amigos.length === 0) {
    alert("Adicione amigos antes de sortear!");
    return;
  }

  const nomeSorteado = amigos[Math.floor(Math.random() * amigos.length)];

  const item = document.createElement("li");
  item.textContent = `O seu amigo secreto é ${nomeSorteado}!`;
  document.getElementById("resultado").replaceChildren(item);
}

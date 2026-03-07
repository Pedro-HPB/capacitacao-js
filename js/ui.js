// * Aqui ficará toda as funções de manipulação do DOM, geração de html, renderização.

export default function renderizarProjetos(listaProjetos) {
  const container = document.getElementById("projetos");

  container.innerHTML = "";

  listaProjetos.forEach((projeto) => {
    const card = criarCardProjeto(projeto);
    container.appendChild(card);
  });
}

export function criarCardProjeto(projeto) {
  const card = document.createElement("div");
  card.classList.add("projeto");
  card.id = `projeto-${projeto.id}`;

  const titulo = document.createElement("h3");
  titulo.classList.add("titulo");
  titulo.textContent = projeto.nome;

  const status = document.createElement("p");
  status.classList.add("status");
  status.textContent = "Status: " + projeto.getStatus();

  const inicio = document.createElement("p");
  inicio.textContent = "Início: " + projeto.dataInicio.toLocaleDateString();

  const fim = document.createElement("p");
  fim.textContent = "Término: " + projeto.dataFim.toLocaleDateString();

  const barra = document.createElement("div");
  barra.style.width = Math.min(projeto.progresso, 100) + "%";
  barra.classList.add("barra");

  const progresso = document.createElement("div");
  progresso.classList.add("progresso");
  progresso.style.width = projeto.progresso + "%";

  barra.appendChild(progresso);

  card.appendChild(titulo);
  card.appendChild(status);
  card.appendChild(inicio);
  card.appendChild(fim);
  card.appendChild(barra);

  return card;
}

export function atualizarProgressoProjeto(projeto) {
  const card = document.getElementById(`projeto-${projeto.id}`);

  if (!card) return;

  const barra = card.querySelector(".progresso");

  barra.style.width = projeto.progresso + "%";
}

export function atualizarStatusProjeto(projeto) {
  const card = document.getElementById(`projeto-${projeto.id}`);

  if (!card) return;

  const status = card.querySelector(".status");

  status.textContent = "Status: " + projeto.getStatus();
}

export function mostrarNotificacao(mensagem) {
  const container = document.getElementById("notificacoes");

  const notif = document.createElement("div");
  notif.classList.add("notificacao");

  notif.textContent = mensagem;

  container.appendChild(notif);

  setTimeout(() => {
    notif.remove();
  }, 5000);
}

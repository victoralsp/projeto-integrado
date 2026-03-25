import { inicializarHeader } from "./components/header.js";
import { criarCardEvento } from "./components/eventoCard.js";
import { buscarTodosEventos } from "./services/eventoService.js";

// --- Header ---
inicializarHeader();

// --- Elementos da página ---
const listaEventos = document.getElementById("lista-eventos");
const inputPesquisa = document.getElementById("input-pesquisar-eventos");
const mensagemVazia = document.getElementById("mensagem-nenhum-evento");

// --- Filtro de pesquisa ---
function inicializarFiltroPesquisa() {
  if (!inputPesquisa) return;

  inputPesquisa.addEventListener("input", () => {
    const filtro = inputPesquisa.value.toLowerCase().trim();
    const cards = listaEventos?.querySelectorAll(".evento") ?? [];
    let algumVisivel = false;

    cards.forEach((card) => {
      const visivel = card.textContent.toLowerCase().includes(filtro);
      card.style.display = visivel ? "" : "none";
      if (visivel) algumVisivel = true;
    });

    if (mensagemVazia) {
      mensagemVazia.style.display = algumVisivel || cards.length === 0 ? "none" : "block";
    }
  });
}

// --- Carregamento dos eventos ---
async function carregarEventos() {
  if (!listaEventos) return;

  try {
    const eventos = await buscarTodosEventos();

    if (eventos.length === 0) {
      listaEventos.innerHTML = "<p>Nenhum evento publicado ainda.</p>";
      return;
    }

    listaEventos.innerHTML = eventos
      .map((evento) => criarCardEvento(evento, { comAnimacao: true }))
      .join("");

    inicializarFiltroPesquisa();
  } catch (error) {
    console.error("Erro ao carregar eventos:", error);
    listaEventos.innerHTML = "<p>Não foi possível carregar os eventos. Tente novamente.</p>";
  }
}

// --- Inicialização ---
carregarEventos();

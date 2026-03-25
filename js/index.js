import { auth } from "./services/firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js";
import { inicializarHeader } from "./components/header.js";
import { criarCardEvento } from "./components/eventoCard.js";
import { buscarUltimosEventos } from "./services/eventoService.js";

// --- Header ---
inicializarHeader();

// --- Carrossel de Categorias ---
const categoriasContainer = document.getElementById("article-categorias");

const CATEGORIAS = [
  {
    imgCategoria:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTS7AULJfajT4T-Z0cQz-nDeBCGLP2YHacnwg&s",
    paragrafoCategoria: "Esporte",
  },
  {
    imgCategoria:
      "https://www.sesc-rs.com.br/wp-content/uploads/2017/07/Publico-Rock-Teatro-Palco-Show-M%C3%BAsica-Espetaculo-Arte-ArteSesc-Foto-Banco-Gratuito-Canva.jpg",
    paragrafoCategoria: "Show",
  },
  {
    imgCategoria:
      "https://gogamers.gg/wp-content/uploads/2023/09/Thumb-SiteNovo-Industria-de-jogos-optimized.png",
    paragrafoCategoria: "Game",
  },
  {
    imgCategoria:
      "https://blogeducacaofisica.com.br/wp-content/uploads/2019/07/guia-completo-de-corrida.png",
    paragrafoCategoria: "Corrida",
  },
];

function renderizarCategorias() {
  if (!categoriasContainer) return;
  categoriasContainer.innerHTML = CATEGORIAS.map(
    (cat) => `
    <a href="pages/eventos-publicados.html" class="categorias-eventos" data-aos="fade-up" data-aos-duration="800">
      <img src="${cat.imgCategoria}" alt="${cat.paragrafoCategoria}">
      <p>${cat.paragrafoCategoria}</p>
    </a>
  `
  ).join("");
}

function inicializarCarrossel() {
  const btnDireita = document.getElementById("seta-direita");
  const btnEsquerda = document.getElementById("seta-esquerda");
  if (!btnDireita || !btnEsquerda || !categoriasContainer) return;

  btnDireita.addEventListener("click", () => {
    categoriasContainer.style.transform = "translateX(-120px)";
    setTimeout(() => {
      const primeiro = categoriasContainer.firstElementChild;
      categoriasContainer.appendChild(primeiro);
      categoriasContainer.style.transition = "none";
      categoriasContainer.style.transform = "translateX(0)";
      setTimeout(() => {
        categoriasContainer.style.transition = "transform 0.5s ease-in-out";
      }, 50);
    }, 500);
  });

  btnEsquerda.addEventListener("click", () => {
    categoriasContainer.style.transform = "translateX(120px)";
    setTimeout(() => {
      const ultimo = categoriasContainer.lastElementChild;
      categoriasContainer.prepend(ultimo);
      categoriasContainer.style.transition = "none";
      categoriasContainer.style.transform = "translateX(0)";
      setTimeout(() => {
        categoriasContainer.style.transition = "transform 0.5s ease-in-out";
      }, 50);
    }, 500);
  });
}

// --- Últimos Eventos Publicados ---
const ultimasPublicacoes = document.getElementById("ultimos-eventos-publicados");

async function carregarUltimosEventos() {
  if (!ultimasPublicacoes) return;

  try {
    const eventos = await buscarUltimosEventos(3);
    if (eventos.length === 0) {
      ultimasPublicacoes.innerHTML = "<p>Nenhum evento publicado ainda.</p>";
      return;
    }
    ultimasPublicacoes.innerHTML = eventos.map((evento) => criarCardEvento(evento)).join("");
  } catch (error) {
    console.error("Erro ao carregar eventos recentes:", error);
    ultimasPublicacoes.innerHTML = "<p>Não foi possível carregar os eventos. Tente novamente.</p>";
  }
}

// --- Inicialização ---
renderizarCategorias();
inicializarCarrossel();
carregarUltimosEventos();
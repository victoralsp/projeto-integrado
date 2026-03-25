import { auth } from "./services/firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js";
import { inicializarHeader } from "./components/header.js";
import { criarCardEvento } from "./components/eventoCard.js";
import { logoutUsuario, obterDadosUsuario } from "./services/authService.js";
import { buscarEventosPorUsuario } from "./services/eventoService.js";

// --- Header ---
inicializarHeader();

// --- Elementos da página ---
const nomeEl = document.getElementById("name");
const emailEl = document.getElementById("email");
const logoutBtn = document.getElementById("logoutBtn");
const eventosContainer = document.getElementById("eventos-do-usuario");

// --- Carregamento do perfil e eventos ---
onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "../index.html";
    return;
  }

  try {
    // Dados do perfil
    const userData = await obterDadosUsuario(user.uid);
    if (userData) {
      if (nomeEl) nomeEl.textContent = userData.displayName ?? "—";
      if (emailEl) emailEl.textContent = userData.email ?? "—";
    } else {
      console.warn("Documento do usuário não encontrado no Firestore.");
    }

    // Eventos do usuário
    const eventos = await buscarEventosPorUsuario(user.uid);
    if (!eventosContainer) return;

    if (eventos.length === 0) {
      eventosContainer.innerHTML = "<p>Você ainda não publicou nenhum evento.</p>";
      return;
    }

    eventosContainer.innerHTML = eventos.map((evento) => criarCardEvento(evento)).join("");
  } catch (error) {
    console.error("Erro ao carregar perfil:", error);
    if (eventosContainer) {
      eventosContainer.innerHTML = "<p>Não foi possível carregar seus dados. Tente novamente.</p>";
    }
  }
});

// --- Logout ---
logoutBtn?.addEventListener("click", async () => {
  try {
    await logoutUsuario();
    window.location.href = "../pages/login.html";
  } catch (error) {
    console.error("Erro ao deslogar:", error);
    alert("Falha ao deslogar. Tente novamente.");
  }
});

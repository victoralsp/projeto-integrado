import { auth } from "../services/firebase.js";
import { db } from "../services/firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js";

/**
 * Componente de Header.
 * Inicializa o menu mobile e atualiza a navegação com base no estado de autenticação.
 * Deve ser chamado uma única vez no script de cada página com header.
 */
export function inicializarHeader() {
  _inicializarMenuMobile();
  _observarAutenticacaoHeader();
}

function _inicializarMenuMobile() {
  const iconMenu = document.getElementById("icon-menu");
  const linksMenu = document.getElementById("header-links");
  if (!iconMenu || !linksMenu) return;

  let menuAberto = false;

  iconMenu.addEventListener("click", () => {
    menuAberto = !menuAberto;
    linksMenu.classList.toggle("active", menuAberto);
    iconMenu.innerHTML = menuAberto
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  });
}

function _observarAutenticacaoHeader() {
  const navLogado = document.getElementById("header-nav-logado");
  const navDeslogado = document.getElementById("header-nav");
  if (!navLogado || !navDeslogado) return;

  onAuthStateChanged(auth, async (user) => {
    if (!user) {
      navDeslogado.style.display = "block";
      navLogado.style.display = "none";
      return;
    }

    navDeslogado.style.display = "none";
    navLogado.style.display = "block";

    try {
      const userDocRef = doc(db, "users", user.uid);
      const docSnapshot = await getDoc(userDocRef);
      if (docSnapshot.exists()) {
        const userData = docSnapshot.data();
        // Garante que não duplica o texto caso seja chamado múltiplas vezes
        const saudacao = navLogado.querySelector(".saudacao-usuario");
        if (!saudacao) {
          const span = document.createElement("span");
          span.className = "saudacao-usuario";
          span.textContent = `Olá, ${userData.displayName}`;
          navLogado.appendChild(span);
        }
      }
    } catch (error) {
      console.error("Erro ao carregar dados do usuário no header:", error);
    }
  });
}

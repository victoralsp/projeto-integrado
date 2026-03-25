import { auth } from "./services/firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js";
import { inicializarHeader } from "./components/header.js";
import { publicarEvento } from "./services/eventoService.js";
import { isCampoVazio, isImagemValida } from "./utils/validators.js";

// --- Header ---
inicializarHeader();

// --- Elementos do formulário ---
const form = document.getElementById("form-evento");
const btnPublicar = document.getElementById("btn-publicar");

// --- Validação do formulário de evento ---
function validarFormularioEvento(campos, imagemFile) {
  const { titulo, descricao, data, local, categoria, horario } = campos;
  const camposObrigatorios = { titulo, descricao, data, local, categoria, horario };
  const algumVazio = Object.values(camposObrigatorios).some(isCampoVazio);

  if (algumVazio) {
    alert("Por favor, preencha todos os campos obrigatórios.");
    return false;
  }

  if (!imagemFile) {
    alert("Selecione uma imagem para o evento.");
    return false;
  }

  if (!isImagemValida(imagemFile)) {
    alert("O arquivo selecionado não é uma imagem válida.");
    return false;
  }

  return true;
}

// --- Verifica autenticação antes de registrar o evento ---
onAuthStateChanged(auth, (user) => {
  if (!user) {
    alert("Você precisa estar logado para postar um evento.");
    window.location.href = "../pages/login.html";
    return;
  }

  form?.addEventListener("submit", async (event) => {
    event.preventDefault();

    const dadosEvento = {
      titulo: document.getElementById("titulo")?.value.trim() ?? "",
      descricao: document.getElementById("descricao")?.value.trim() ?? "",
      data: document.getElementById("data")?.value ?? "",
      local: document.getElementById("local")?.value.trim() ?? "",
      categoria: document.getElementById("categoria")?.value.trim() ?? "",
      horario: document.getElementById("horario")?.value ?? "",
    };
    const imagemFile = document.getElementById("imagem")?.files[0];

    if (!validarFormularioEvento(dadosEvento, imagemFile)) return;

    btnPublicar && (btnPublicar.disabled = true);
    btnPublicar && (btnPublicar.textContent = "Publicando...");

    try {
      await publicarEvento(dadosEvento, imagemFile, user.uid);
      alert("Evento publicado com sucesso!");
      form.reset();
    } catch (error) {
      console.error("Erro ao publicar evento:", error);
      alert("Não foi possível publicar o evento. Tente novamente.");
    } finally {
      btnPublicar && (btnPublicar.disabled = false);
      btnPublicar && (btnPublicar.textContent = "Publicar");
    }
  });
});

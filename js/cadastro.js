import { inicializarDarkMode } from "./components/darkMode.js";
import { cadastrarUsuario } from "./services/authService.js";
import {
  isCampoVazio,
  isEmailValido,
  isSenhaSuficiente,
  senhasConferem,
} from "./utils/validators.js";
import {
  mostrarErro,
  esconderErro,
  ativarSpinner,
  desativarSpinner,
  toggleVisibilidadeSenha,
} from "./utils/ui.js";

// --- Dark Mode ---
inicializarDarkMode("article-registrar");

// --- Elementos do formulário ---
const formRegistro = document.getElementById("form-registro");
const inputNome = document.getElementById("username");
const inputEmail = document.getElementById("email");
const inputSenha = document.getElementById("password");
const inputConfirmarSenha = document.getElementById("confirmar-password");
const btnTexto = document.getElementById("btnValue");
const spinner = document.getElementById("spinner");

const erroNomeEl = document.getElementById("error-nome");
const erroEmailEl = document.getElementById("error-email");
const erroSenhaEl = document.getElementById("error-senha");
const erroConfSenhaEl = document.getElementById("error-confirmar-senha");

// --- Validação ---
function validarFormularioCadastro(nome, email, senha, confirmacao) {
  let valido = true;

  const iconeNome = document.querySelector("#input-nome .icones-input");
  const iconeEmail = document.querySelector("#input-email .icones-input");
  const iconeSenha = document.querySelector("#input-senha .icones-input");
  const iconeConfSenha = document.querySelector("#input-confirmar-senha .icones-input-confirmar");

  if (isCampoVazio(nome)) {
    mostrarErro(erroNomeEl, "Preencha seu nome.");
    iconeNome && (iconeNome.style.transform = "translateY(-15px)");
    valido = false;
  } else {
    esconderErro(erroNomeEl);
    iconeNome && (iconeNome.style.transform = "");
  }

  if (isCampoVazio(email) || !isEmailValido(email)) {
    mostrarErro(erroEmailEl, "Verifique se seu e-mail foi preenchido corretamente.");
    iconeEmail && (iconeEmail.style.transform = "translateY(-15px)");
    valido = false;
  } else {
    esconderErro(erroEmailEl);
    iconeEmail && (iconeEmail.style.transform = "");
  }

  if (isCampoVazio(senha)) {
    mostrarErro(erroSenhaEl, "Preencha sua senha.");
    iconeSenha && (iconeSenha.style.transform = "translateY(-15px)");
    valido = false;
  } else if (!isSenhaSuficiente(senha)) {
    mostrarErro(erroSenhaEl, "Sua senha precisa ter no mínimo 6 caracteres.");
    iconeSenha && (iconeSenha.style.transform = "translateY(-15px)");
    valido = false;
  } else {
    esconderErro(erroSenhaEl);
    iconeSenha && (iconeSenha.style.transform = "");
  }

  if (!senhasConferem(senha, confirmacao)) {
    mostrarErro(erroConfSenhaEl, "As senhas precisam ser iguais.");
    iconeConfSenha && (iconeConfSenha.style.transform = "translateY(-15px)");
    valido = false;
  } else {
    esconderErro(erroConfSenhaEl);
    iconeConfSenha && (iconeConfSenha.style.transform = "");
  }

  return valido;
}

// --- Submit ---
formRegistro?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const nome = inputNome.value.trim();
  const email = inputEmail.value.trim();
  const senha = inputSenha.value.trim();
  const confirmacao = inputConfirmarSenha.value.trim();

  if (!validarFormularioCadastro(nome, email, senha, confirmacao)) return;

  ativarSpinner(btnTexto, spinner);

  try {
    await cadastrarUsuario(email, senha, nome);
    window.location.href = "../pages/perfil.html";
  } catch (error) {
    console.error("Erro no cadastro:", error.code, error.message);
    const mensagem =
      error.code === "auth/email-already-in-use"
        ? "Este e-mail já está em uso. Tente outro ou faça login."
        : "Ocorreu um erro ao criar sua conta. Tente novamente.";
    alert(mensagem);
  } finally {
    desativarSpinner(btnTexto, spinner);
  }
});

// --- Visibilidade das senhas ---
const iconeVisualizarSenha = document.getElementById("iconeVisualizarSenha");
const iconeEsconderSenha = document.getElementById("iconeEsconderSenha");
const iconeVisualizarConf = document.getElementById("iconeVisualizarConfirmarSenha");
const iconeEsconderConf = document.getElementById("iconeEsconderConfirmarSenha");

iconeVisualizarSenha?.addEventListener("click", () => {
  toggleVisibilidadeSenha(inputSenha, iconeVisualizarSenha, iconeEsconderSenha);
});

iconeVisualizarConf?.addEventListener("click", () => {
  toggleVisibilidadeSenha(inputConfirmarSenha, iconeVisualizarConf, iconeEsconderConf);
});

import { inicializarDarkMode } from "./components/darkMode.js";
import { loginComEmail, redefinirSenha } from "./services/authService.js";
import {
  isCampoVazio,
  isEmailValido,
  isSenhaSuficiente,
} from "./utils/validators.js";
import {
  mostrarErro,
  esconderErro,
  ativarSpinner,
  desativarSpinner,
  toggleVisibilidadeSenha,
} from "./utils/ui.js";

// --- Dark Mode ---
inicializarDarkMode("bg-article-login");

// --- Elementos do formulário ---
const formLogin = document.getElementById("form-login");
const inputEmail = document.getElementById("email");
const inputSenha = document.getElementById("password");
const btnTexto = document.getElementById("btnValue");
const spinner = document.getElementById("spinner");
const erroEmailEl = document.getElementById("error-email-login");
const erroSenhaEl = document.getElementById("error-senha-login");
const erroDadosEl = document.getElementById("erro-dados-incorretos");
const btnRedefinirSenha = document.getElementById("redefinir-senha");

let emailAtual = "";

// --- Validação do formulário ---
function validarFormularioLogin(email, senha) {
  let valido = true;

  if (isCampoVazio(email) || !isEmailValido(email)) {
    mostrarErro(erroEmailEl, "Verifique se seu e-mail foi preenchido corretamente.");
    valido = false;
  } else {
    esconderErro(erroEmailEl);
  }

  if (isCampoVazio(senha)) {
    mostrarErro(erroSenhaEl, "Preencha sua senha.");
    valido = false;
  } else if (!isSenhaSuficiente(senha)) {
    mostrarErro(erroSenhaEl, "Sua senha precisa ter no mínimo 6 caracteres.");
    valido = false;
  } else {
    esconderErro(erroSenhaEl);
  }

  return valido;
}

// --- Submit do formulário ---
formLogin?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = inputEmail.value.trim();
  const senha = inputSenha.value.trim();
  emailAtual = email;

  esconderErro(erroDadosEl);

  if (!validarFormularioLogin(email, senha)) return;

  ativarSpinner(btnTexto, spinner);

  try {
    const userCredential = await loginComEmail(email, senha);
    const user = userCredential.user;
    localStorage.setItem("user", JSON.stringify({ uid: user.uid, email: user.email }));
    window.location.href = "../pages/perfil.html";
  } catch (error) {
    console.error("Erro no login:", error.code);
    mostrarErro(erroDadosEl, "E-mail ou senha incorretos.");
  } finally {
    desativarSpinner(btnTexto, spinner);
  }
});

// --- Redefinir senha ---
btnRedefinirSenha?.addEventListener("click", async (event) => {
  event.preventDefault();

  if (!emailAtual || !isEmailValido(emailAtual)) {
    mostrarErro(erroEmailEl, "Preencha um e-mail válido antes de redefinir a senha.");
    return;
  }

  try {
    await redefinirSenha(emailAtual);
    esconderErro(erroDadosEl);
    alert("Um link de redefinição de senha foi enviado para o seu e-mail.");
  } catch (error) {
    console.error("Erro ao redefinir senha:", error.code);
    alert("Não foi possível enviar o link. Verifique se o e-mail está correto.");
  }
});

// --- Visibilidade da senha ---
const iconeVisualizar = document.getElementById("iconeVisualizarSenha");
const iconeEsconder = document.getElementById("iconeEsconderSenha");

iconeVisualizar?.addEventListener("click", () => {
  toggleVisibilidadeSenha(inputSenha, iconeVisualizar, iconeEsconder);
});
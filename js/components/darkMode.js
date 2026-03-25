/**
 * Componente de dark mode unificado.
 * Substitui dark-mode-login.js e dark-mode-cadastro.js.
 * Deve ser importado como módulo ES6.
 */

/**
 * Inicializa o dark mode para a página.
 * @param {string} seletorContainer — ID do elemento container que muda de cor (ex: 'bg-article-login')
 */
export function inicializarDarkMode(seletorContainer) {
  const btnDarkMode = document.getElementById("btnDarkMode");
  const container = document.getElementById(seletorContainer);
  const inputsDarkMode = document.querySelectorAll(".inputs-dark-mode");

  if (!btnDarkMode || !container) return;

  let modoEscuro = false;

  btnDarkMode.addEventListener("click", () => {
    modoEscuro = !modoEscuro;

    container.style.backgroundColor = modoEscuro
      ? "var(--cor-dark-bg)"
      : "var(--cor-branca)";
    container.style.color = modoEscuro
      ? "var(--cor-branca)"
      : "var(--cor-principal)";

    inputsDarkMode.forEach((input) => {
      input.style.backgroundColor = modoEscuro
        ? "var(--cor-bg-input-dark)"
        : "var(--cor-bg-input)";
      input.style.color = modoEscuro
        ? "var(--cor-bg-input)"
        : "var(--cor-bg-input-dark)";
    });

    btnDarkMode.innerHTML = modoEscuro
      ? '<i class="fa-solid fa-sun"></i>'
      : '<i class="fa-solid fa-moon"></i>';
  });
}

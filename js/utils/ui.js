/**
 * Helpers de manipulação de UI reutilizáveis em todo o projeto.
 * Centraliza operações repetitivas de DOM para evitar duplicação.
 */

/**
 * Exibe uma mensagem de erro inline para um campo de formulário.
 * @param {HTMLElement} elementoErro — parágrafo de erro do campo
 * @param {string} [mensagem] — texto opcional a substituir o conteúdo atual
 */
export function mostrarErro(elementoErro, mensagem) {
  if (!elementoErro) return;
  if (mensagem) elementoErro.textContent = mensagem;
  elementoErro.classList.add("visivel");
}

/**
 * Esconde a mensagem de erro inline de um campo.
 * @param {HTMLElement} elementoErro
 */
export function esconderErro(elementoErro) {
  if (!elementoErro) return;
  elementoErro.classList.remove("visivel");
}

/**
 * Ativa o estado de carregamento de um botão (mostra spinner, oculta texto).
 * @param {HTMLElement} btnTexto — span com o texto do botão
 * @param {HTMLElement} spinner — div do spinner
 */
export function ativarSpinner(btnTexto, spinner) {
  btnTexto?.classList.add("active");
  spinner?.classList.add("active");
}

/**
 * Desativa o estado de carregamento de um botão.
 * @param {HTMLElement} btnTexto
 * @param {HTMLElement} spinner
 */
export function desativarSpinner(btnTexto, spinner) {
  btnTexto?.classList.remove("active");
  spinner?.classList.remove("active");
}

/**
 * Alterna a visibilidade de uma senha entre texto e asteriscos.
 * @param {HTMLInputElement} inputSenha
 * @param {HTMLElement} iconeVisualizar
 * @param {HTMLElement} iconeEsconder
 */
export function toggleVisibilidadeSenha(inputSenha, iconeVisualizar, iconeEsconder) {
  const senhaVisivel = inputSenha.type === "text";
  inputSenha.type = senhaVisivel ? "password" : "text";
  iconeVisualizar.classList.toggle("active", !senhaVisivel);
  iconeEsconder.classList.toggle("active", !senhaVisivel);
}

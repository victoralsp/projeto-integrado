/**
 * Utilitários de validação de formulários.
 * Funções puras que retornam booleanos — sem efeito colateral no DOM.
 */

/**
 * Verifica se uma string está vazia (após trim).
 * @param {string} valor
 * @returns {boolean}
 */
export function isCampoVazio(valor) {
  return !valor || valor.trim() === "";
}

/**
 * Verifica se um e-mail tem formato válido.
 * @param {string} email
 * @returns {boolean}
 */
export function isEmailValido(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(String(email).toLowerCase());
}

/**
 * Verifica se uma senha atende ao comprimento mínimo exigido.
 * @param {string} senha
 * @param {number} [minLength=6]
 * @returns {boolean}
 */
export function isSenhaSuficiente(senha, minLength = 6) {
  return senha.length >= minLength;
}

/**
 * Verifica se duas senhas são idênticas.
 * @param {string} senha
 * @param {string} confirmacao
 * @returns {boolean}
 */
export function senhasConferem(senha, confirmacao) {
  return senha === confirmacao;
}

/**
 * Verifica se o arquivo é uma imagem válida pelo tipo MIME.
 * @param {File} file
 * @returns {boolean}
 */
export function isImagemValida(file) {
  if (!file) return false;
  return file.type.startsWith("image/");
}

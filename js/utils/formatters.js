/**
 * Utilitários de formatação de dados.
 */

/**
 * Formata uma string de data ISO (YYYY-MM-DD) para o formato brasileiro (DD/MM/YYYY).
 * Usa UTC para evitar discrepâncias de fuso horário ao criar o objeto Date.
 * @param {string} dataIso — ex: "2025-12-31"
 * @returns {string} — ex: "31/12/2025"
 */
export function formatarDataBrasileira(dataIso) {
  if (!dataIso) return "";
  const [ano, mes, dia] = dataIso.split("-");
  return `${dia}/${mes}/${ano}`;
}

/**
 * Formata o horário de "HH:MM" para "HH:MMh".
 * @param {string} horario — ex: "19:30"
 * @returns {string} — ex: "19:30h"
 */
export function formatarHorario(horario) {
  if (!horario) return "";
  return `${horario}h`;
}

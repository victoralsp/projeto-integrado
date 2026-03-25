/**
 * Componente de card de evento.
 * Retorna o HTML string de um card, eliminando a duplicação
 * entre index.js, perfil.js e eventos-publicados.js.
 */

/**
 * Cria o HTML de um card de evento.
 * @param {{ titulo: string, categoria: string, data: string, horario: string, local: string, imagemUrl?: string }} evento
 * @param {object} [opcoes]
 * @param {boolean} [opcoes.comAnimacao=false] — adiciona atributos data-aos
 * @returns {string} HTML string do card
 */
export function criarCardEvento(evento, opcoes = {}) {
  const { comAnimacao = false } = opcoes;
  const atributosAos = comAnimacao
    ? 'data-aos="zoom-in" data-aos-duration="700" data-aos-once="true"'
    : "";

  const imagemHtml = evento.imagemUrl
    ? `<img src="${evento.imagemUrl}" alt="Imagem do evento: ${evento.titulo}">`
    : "";

  return `
    <div class="evento" ${atributosAos}>
      ${imagemHtml}
      <div class="infos-evento">
        <p class="categoria">${evento.categoria ?? ""}</p>
        <h2 class="titulo">${evento.titulo ?? ""}</h2>
        <div class="data-e-horario">
          <p class="data"><span class="strong-text">Data:</span> ${evento.data ?? ""}</p>
          <div class="barra"></div>
          <p class="horario"><span class="strong-text">Horário:</span> ${evento.horario ?? ""}</p>
        </div>
        <p class="local"><span class="strong-text">Local:</span> ${evento.local ?? ""}</p>
      </div>
    </div>
  `;
}

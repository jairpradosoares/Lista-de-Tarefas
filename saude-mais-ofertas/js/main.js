// Aplica o convite do grupo em todos os botões marcados com data-convite.
(function () {
  var convite = (window.SAUDE_OFERTAS_CONFIG && window.SAUDE_OFERTAS_CONFIG.convite || "").trim();
  var botoes = document.querySelectorAll("[data-convite]");
  var aviso = document.getElementById("aviso-convite");

  if (convite) {
    botoes.forEach(function (botao) {
      botao.setAttribute("href", convite);
      botao.setAttribute("target", "_blank");
      botao.setAttribute("rel", "noopener noreferrer");
    });
    if (aviso) aviso.hidden = true;
  } else {
    botoes.forEach(function (botao) {
      botao.setAttribute("aria-disabled", "true");
    });
    if (aviso) aviso.hidden = false;
    console.warn("Saúde + Ofertas: convite do grupo não configurado em js/config.js.");
  }
})();

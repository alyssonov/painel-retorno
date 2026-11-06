// Página de repasse do login (OAuth) para o Painel de Agentes local.
//
// O Mercado Livre e a Shopee só aceitam endereços públicos com HTTPS como
// "URL de retorno". Esta página (GitHub Pages) recebe a volta do login e
// repassa os parâmetros, sem guardar nada, para o painel que roda no
// computador da loja (http://localhost:8000).
//
// Segurança: o "code" recebido vale poucos minutos, é de uso único e não serve
// para nada sem a chave secreta do aplicativo, que fica só no .env do painel.
// O "state" é conferido pelo painel (proteção contra pedidos forjados).
(function () {
  var PAINEL = "http://localhost:8000";
  var destino = document.body.getAttribute("data-destino");
  var url = PAINEL + destino + window.location.search;
  var link = document.getElementById("continuar");
  link.href = url;
  // Só repassa se vier algo do login (code/state ou erro).
  if (window.location.search.length > 1) {
    window.location.replace(url);
  } else {
    document.getElementById("mensagem").textContent =
      "Esta página só é usada durante a conexão das contas no Painel de Agentes.";
    link.style.display = "none";
  }
})();

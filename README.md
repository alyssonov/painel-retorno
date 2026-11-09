# painel-retorno

Página de repasse do login (OAuth) do **Gerente do Ano**.

O Mercado Livre e a Shopee exigem uma URL de retorno pública com HTTPS. Esta
página (GitHub Pages) recebe a volta do login e repassa os parâmetros para o
painel que roda localmente em `http://localhost:8000`. Não guarda nada e não
contém nenhuma chave.

- Mercado Livre: `https://alyssonov.github.io/painel-retorno/mercadolivre/`
- Shopee: `https://alyssonov.github.io/painel-retorno/shopee/`

Quando o painel for para um servidor com domínio próprio (Fase 8), esta página
deixa de ser necessária.

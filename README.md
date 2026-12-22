# Portal de notícias

Read short technology articles and filter the edition by topic.

## Run locally

Run `python3 -m http.server 8000 --bind 127.0.0.1`. Open http://127.0.0.1:8000.

## Project structure

Page content stays in the document. Styles and bundled images are served from assets. Interactive behavior lives in src/ui.

## Verification

Open the page through the local server and check the layout at desktop and mobile widths.

<!-- fluxo -->
## Fluxo da aplicação

Selecione **Web** na navegação por categorias. A lista passa a exibir apenas a notícia correspondente.

**1. Todas as notícias**

![Todas as notícias](docs/fluxo/1.png)

**2. Notícia da categoria Web**

![Notícia da categoria Web](docs/fluxo/2.png)
<!-- /fluxo -->

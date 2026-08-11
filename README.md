# Currículo web | Juan Mendes

Meu currículo em página única. Os projetos, as linguagens e a contagem de commits vêm da API pública do GitHub, então a página se atualiza sozinha conforme eu trabalho.

**No ar:** https://juanmmendes.github.io/web-crv/

## Rodando localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173/web-crv/`. A barra final importa, porque o `base` do Vite é `/web-crv/`.

Outros comandos:

```bash
npm run build     # gera a dist/
npm run preview   # serve a dist/ localmente
npm run lint
```

## Stack

React 19, TypeScript, Vite, Tailwind 4 e Framer Motion.

## Estrutura

Quase tudo vive em `src/PortfolioJuanMendes.tsx`. As seções são componentes dentro desse arquivo, e `Card` é o wrapper que dá o vidro, o tilt no mouse e a animação de entrada.

## Como as seções pegam dados

Quatro seções consomem o GitHub, mas as requisições passam por um cache por URL (`ghFetch`), então cada endpoint é chamado uma vez por carregamento. Sem isso a página gastaria 6 requisições de uma cota anônima de 60 por hora.

A vitrine de projetos filtra por descrição: repositório sem descrição real não aparece. A foto vem de `github.com/juanmmendes.png`, que não consome cota, e por isso continua carregando mesmo quando a API responde 403.

Os dados do LinkedIn estão fixos no objeto `LINKEDIN`, no mesmo arquivo. Não dá para buscar automaticamente: a API oficial exige OAuth com app aprovado e o CORS bloquearia a chamada num site estático.

## Animação e rolagem

O parallax usa `animation-timeline: view()`, que roda no compositor. Onde o navegador não suporta, a revelação cai para uma versão em JavaScript que só faz aparecer, sem flutuar.

A rolagem tem inércia: a roda define um alvo e a página persegue esse alvo. Vale só para mouse, porque em telas de toque o sistema já tem inércia própria. Tudo respeita `prefers-reduced-motion`.

## Deploy

Push na `main` dispara o workflow em `.github/workflows/deploy.yml`, que builda e publica no GitHub Pages.

# ARCA | para arquitetos

Catálogo online de mobiliário da loja ARCA, pensado para arquitetos: busca, filtros, download de blocos 3D e texturas, e contato direto pelo WhatsApp.

> 🚧 **Em desenvolvimento.** Projeto pessoal de portfólio. Substituirá o site atual da loja, feito em Google Sites.

## Stack

- **Next.js** (App Router) + **TypeScript**
- **Payload CMS**: painel administrativo para cadastrar produtos, categorias e texturas
- **PostgreSQL** (Docker no desenvolvimento)

## Rodando localmente

Pré-requisitos: Node.js, npm e Docker.

1. Suba o banco:
   ```bash
   docker compose up -d
   ```
2. Copie o arquivo de variáveis de ambiente e preencha:
   ```bash
   cp .env.example .env
   ```
3. Instale as dependências e rode:
   ```bash
   npm install
   npm run dev
   ```
4. Acesse o site em `http://localhost:3000` e o painel em `http://localhost:3000/admin`.

## Roadmap

- [x] Setup do projeto
- [ ] Modelagem dos dados e painel
- [ ] Catálogo público
- [ ] Busca, filtros e contato via WhatsApp
- [ ] Testes, acessibilidade e SEO
- [ ] Deploy

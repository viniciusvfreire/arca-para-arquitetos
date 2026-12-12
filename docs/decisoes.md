# Decisões técnicas

Registro das principais escolhas do projeto e do porquê de cada uma.

## 1. Next.js + TypeScript no front-end e no back-end

**Contexto:** o site é um catálogo com muitas imagens e páginas de produto, que precisa carregar rápido e aparecer bem no Google.

**Decisão:** Next.js (App Router) com TypeScript.

**Alternativas consideradas:**

- **Django:** tem painel admin pronto e eu já conheço Python. Descartado porque quero aprender e mostrar no portfólio a stack web mais usada no mercado.
- **Rust no back-end:** descartado. Num catálogo, o gargalo é o carregamento de imagens, não a velocidade do servidor.

**Consequências:** uma linguagem só (TypeScript) no projeto inteiro, mas uma curva de aprendizado maior, já que estou aprendendo JS/TS/React agora.

## 2. Payload CMS para o painel e os dados

**Contexto:** a loja precisa cadastrar e editar produtos sem mexer em código.

**Decisão:** Payload CMS, que roda dentro do próprio Next.js.

**Por quê:** o painel admin é gerado automaticamente a partir das _collections_ (Produto, Categoria etc.) definidas em código, com tipos TypeScript gerados. Não preciso construir um painel do zero.

## 3. PostgreSQL, com Docker no desenvolvimento

**Decisão:** PostgreSQL. No desenvolvimento, roda num container Docker. Em produção, no Neon.

**Por quê:** é um banco relacional robusto e muito usado. O Docker deixa o ambiente fácil de recriar em qualquer máquina, e também quero aprender a usá-lo. O Neon tem um plano gratuito que combina com o deploy na Vercel.

## 4. Código escrito por mim

**Decisão:** escrevo o código eu mesmo, sem gerar o projeto com IA. Uso IA como tutor, para tirar dúvidas, entender erros e revisar.

**Por quê:** o objetivo é aprender e conseguir explicar cada parte do projeto.

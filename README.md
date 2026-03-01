# Enzo Radel — Portfolio

Landing page pessoal para posicionamento como Desenvolvedor Backend PHP/Laravel Pleno (vagas nacionais).

## Stack

- **Vue 3** (Composition API) + **Vite**
- **CSS puro** (sem Tailwind ou frameworks de UI)
- Tema dark com cor de destaque roxa

## Como rodar

```bash
# Instalar dependências
npm install

# Desenvolvimento (com hot reload)
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview
```

Após `npm run dev`, acesse o endereço exibido no terminal (geralmente `http://localhost:5173`).

## Estrutura

- **`src/data/profile.js`** — Conteúdo editável (nome, textos, projetos, stack, contato). Alterar aqui atualiza o site.
- **`src/components/`** — NavBar, FooterBar
- **`src/sections/`** — Hero, ValueProps, Projects, WorkProcess, Stack, About, Contact
- **`src/style.css`** — Estilos globais (variáveis de tema, botões, cards, chips)

## Deploy

O build gera os arquivos estáticos em `dist/`. Basta publicar essa pasta em qualquer hospedagem estática (Vercel, Netlify, GitHub Pages, etc.).

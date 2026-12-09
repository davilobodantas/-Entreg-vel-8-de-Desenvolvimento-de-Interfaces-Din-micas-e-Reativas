# Sabor de Mesa

Aplicação web para descobrir receitas de todo o mundo: pesquise pelo nome, filtre por categoria, veja ingredientes e modo de preparo, e salve suas receitas favoritas.

Projeto final da disciplina de React, concluindo o ciclo completo de desenvolvimento: código, build, deploy e documentação.

## Acesso ao projeto

| | Link |
|---|---|
| **Deploy (produção)** https://entreg-vel-8-de-desenvolvimento-de.vercel.app
| **Repositório** https://github.com/davilobodantas/-Entreg-vel-8-de-Desenvolvimento-de-Interfaces-Din-micas-e-Reativas

## Prints de tela

### Desktop

| Início | Receitas | Detalhe da receita |
|---|---|---|
| ![Início desktop](docs/desktop-home.png) | ![Receitas desktop](docs/desktop-receitas.png) | ![Detalhe desktop](docs/desktop-detalhe.png) |

### Mobile

| Início | Receitas | Menu aberto |
|---|---|---|
| ![Início mobile](docs/mobile-home.png) | ![Receitas mobile](docs/mobile-receitas.png) | ![Menu mobile](docs/mobile-menu.png) |

## Funcionalidades

- Busca de receitas por nome (campo de pesquisa com `role="search"`).
- Filtro por categoria, com estado salvo na URL (`/receitas?c=Seafood`), o que permite compartilhar links.
- Página de detalhe com ingredientes, medidas, modo de preparo e vídeo no YouTube.
- Sorteio de receita aleatória.
- Favoritos persistidos em `localStorage`, com contador no menu.
- Estados de carregamento, erro e lista vazia em todas as telas que consomem a API.
- Página de certificados com imagens e links de verificação.
- Página 404 personalizada.
- Layout responsivo (mobile first) com menu hambúrguer, foco visível e respeito a `prefers-reduced-motion`.

## Rotas

| Rota | Página |
|---|---|
| `/` | Início, com categorias e sorteio |
| `/receitas` | Lista, busca e filtro |
| `/receita/:id` | Detalhe da receita |
| `/favoritos` | Receitas salvas |
| `/certificados` | Certificados de cursos concluídos |
| `*` | Página 404 |

## Tecnologias utilizadas

- [React 19](https://react.dev) - interface baseada em componentes e hooks
- [Vite](https://vite.dev) - ambiente de desenvolvimento e build
- [React Router 7](https://reactrouter.com) - navegação SPA e parâmetros de URL
- [Tailwind CSS 4](https://tailwindcss.com) - estilização utilitária e responsiva
- [TheMealDB API](https://www.themealdb.com/api.php) - API pública e gratuita, sem chave de acesso
- ESLint - qualidade e padronização do código
- Vercel - hospedagem e deploy contínuo

## Estrutura do projeto

```
src/
├── components/   # Navbar, Footer, MealCard, FavoriteButton, Loading, ErrorMessage
├── context/      # Contexto de favoritos
├── data/         # Lista de certificados
├── hooks/        # useFetch (requisições) e useFavorites
├── pages/        # Home, Meals, MealDetail, Favorites, Certificates, NotFound
├── services/     # URLs da API e funções auxiliares
├── App.jsx       # Definição das rotas
└── main.jsx      # Ponto de entrada
public/
├── certificados/ # Imagens dos certificados
└── _redirects    # SPA fallback para Netlify
vercel.json       # SPA fallback para Vercel
```

## Decisões técnicas

- **Filtros na URL:** busca e categoria usam `useSearchParams`, então qualquer resultado pode ser compartilhado por link e o botão voltar funciona como esperado.
- **Hook `useFetch` próprio:** concentra loading, erro e cancelamento de requisições (`AbortController`), evitando repetir essa lógica em cada página.
- **Camada de serviço (`services/api.js`):** as URLs e a transformação dos dados da API ficam fora dos componentes.
- **Context API para favoritos:** o estado é compartilhado entre menu, cards e página de favoritos, sem dependências extras.
- **Componentes reutilizáveis:** `MealGrid` e `CategoryFilter` evitam duplicação entre páginas.
- **Acessibilidade:** `aria-pressed` nos filtros e favoritos, `role="search"`, rótulos para leitores de tela, foco visível e título da aba atualizado em cada rota.
- **Tratamento de falhas:** todas as telas que usam a API tratam carregamento, erro e resultado vazio.

## Melhorias futuras

- Testes automatizados com Vitest e React Testing Library.
- Paginação ou rolagem infinita na lista de receitas.
- Tradução dos termos de busca para português.
- Modo escuro.

## Como rodar localmente

Pré-requisitos: [Node.js](https://nodejs.org) 18 ou superior e Git.

```bash
# 1. Clone o repositório
git clone https://github.com/davilobodantas/-Entreg-vel-8-de-Desenvolvimento-de-Interfaces-Din-micas-e-Reativas

# 2. Entre na pasta
cd /-Entreg-vel-8-de-Desenvolvimento-de-Interfaces-Din-micas-e-Reativas

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

Acesse `http://localhost:5173`.

Outros comandos:

```bash
npm run lint      # verifica o código com ESLint
npm run build     # gera a versão de produção em /dist
npm run preview   # serve localmente o build de produção
```

## Build e deploy

### Verificação do build

Antes de publicar, `npm run lint` e `npm run build` foram executados localmente e terminam sem erros nem avisos.

### Deploy na Vercel

1. Envie o projeto para o GitHub.
2. Em [vercel.com](https://vercel.com), clique em **Add New > Project** e importe o repositório.
3. A Vercel detecta o Vite automaticamente (build `npm run build`, saída `dist`). Clique em **Deploy**.

### SPA Fallback (evitar 404 em links diretos)

Como o React Router controla as rotas no navegador, o servidor precisa devolver o `index.html` para qualquer caminho. O projeto já inclui:

- `vercel.json`, com a regra de rewrite para a Vercel.
- `public/_redirects`, com `/* /index.html 200` para a Netlify.

### Testes em produção

- [ ] Acesso direto a `/receitas`, `/favoritos`, `/certificados` e `/receita/52772` sem erro 404
- [ ] Recarregar a página (F5) em uma rota interna
- [ ] Busca, filtro por categoria e sorteio retornando dados da API
- [ ] Favoritar, recarregar e conferir que os favoritos permanecem
- [ ] Layout em 360px (mobile), 768px (tablet) e 1280px (desktop)

## Certificados

Cursos concluídos que sustentam as tecnologias usadas neste projeto. As imagens estão em [`public/certificados`](public/certificados) e também aparecem na página `/certificados` do app.

| Curso | Instituição | Verificação |
|---|---|---|
| React Basics | Meta | [Verificar](https://coursera.org/verify/KJ8UE6T9TK8R) |
| Learn Tailwind CSS | Scrimba | [Verificar](https://coursera.org/verify/JS2903OLCTO0) |
| JavaScript Basics | University of California, Davis | [Verificar](https://coursera.org/verify/T6L4E9EC279N) |
| Introduction to HTML, CSS, & JavaScript | IBM | [Verificar](https://coursera.org/verify/58JZP3QB59DJ) |
| Create High-Fidelity Designs and Prototypes in Figma | Google | [Verificar](https://coursera.org/verify/YON11GINYMJO) |
| UX / UI: Fundamentos para o design de interface | Universidade de São Paulo (USP) | [Verificar](https://coursera.org/verify/FO6LCCVVFFGD) |
| Python Basics | University of Michigan | [Verificar](https://coursera.org/verify/MACJNPCEDIQ2) |

## Reflexão

**Qual o impacto de ter um projeto documentado e publicado no seu portfólio como desenvolvedor?**

Um projeto publicado e documentado é a prova concreta de que sei entregar. Currículos listam tecnologias; um deploy funcionando mostra que consigo transformar uma ideia em um produto acessível a qualquer pessoa, passando por todas as etapas: planejar, programar, testar, corrigir avisos de build, configurar o servidor e documentar. Além disso, o projeto revela como penso: a organização das pastas, a divisão em componentes, o tratamento de erros e a atenção à responsividade e à acessibilidade. Ele também me coloca na posição de quem precisa explicar decisões técnicas, uma habilidade essencial no trabalho em equipe. Por fim, um portfólio com projetos reais cresce com o tempo e mostra evolução, o que vale mais do que qualquer afirmação sobre "ser dedicado".

**Por que o README é a primeira coisa que um recrutador lê?**

Porque é a porta de entrada do repositório e o recrutador tem pouco tempo: em geral, vê dezenas de perfis e decide em menos de um minuto se vale aprofundar. O README responde rapidamente o que o projeto faz, que tecnologias usa, como ver funcionando (link do deploy e prints) e se o autor sabe comunicar. Quem não é da área técnica consegue avaliar o resultado sem ler código, e quem é da área técnica percebe de imediato o cuidado com qualidade e organização. Um repositório sem README obriga o visitante a adivinhar tudo, e a maioria simplesmente vai embora. Um README claro mostra profissionalismo, empatia com quem lê e capricho, qualidades que se esperam também no código.

## Autor

**Davi Dantas**
GitHub: [@SEU-USUARIO](https://github.com/davilobodantas) | LinkedIn: https://www.linkedin.com/in/davi-lobo-dantas-94457a3b0/

## Créditos

Dados e imagens das receitas: [TheMealDB](https://www.themealdb.com).

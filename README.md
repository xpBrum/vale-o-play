# Vale o Play 🍿

Plataforma brasileira de descoberta de filmes e séries: catálogo, gêneros, avaliações, disponibilidade nos streamings e calendário de lançamentos.

## Stack

- Next.js 15 + React 19 + TypeScript
- CSS responsivo
- Neon PostgreSQL (integração prevista)
- TMDB e provedor de disponibilidade (integrações previstas)
- Deploy planejado na Vercel

## Rodar localmente

```bash
npm install
cp .env.example .env.local
npm run dev
```

Acesse http://localhost:3000.

## Estado atual

A primeira versão entrega a identidade visual, navegação, busca local, filtros por tipo/gênero/plataforma, cards, modal de detalhes e lista salva durante a sessão. Os títulos, notas e serviços exibidos são dados demonstrativos; ainda não representam disponibilidade ou avaliações verificadas em tempo real.

## Próximas etapas

1. Integrar o catálogo e metadados via TMDB.
2. Integrar disponibilidade legal no Brasil via JustWatch/Watchmode, conforme licenciamento.
3. Adicionar avaliações autorizadas do IMDb, Rotten Tomatoes e Metacritic.
4. Criar banco Neon, autenticação e listas persistentes.
5. Implementar calendário de estreias e atualização automática.
6. Publicar na Vercel.

Nunca exponha tokens de API no frontend. Use variáveis de ambiente e rotas server-side.

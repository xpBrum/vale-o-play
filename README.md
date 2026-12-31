# Vale o Play 🍿

Plataforma brasileira de descoberta de filmes e séries: catálogo, gêneros, avaliações, disponibilidade nos streamings e calendário de lançamentos.

## Stack

- Next.js 15 + React 19 + TypeScript
- CSS responsivo
- Neon PostgreSQL (integração prevista)
- TMDB API (catálogo em alta e notas de usuários, via rota server-side)
- IMDb, Rotten Tomatoes e Metacritic: integração condicionada a licenças/acessos autorizados
- Disponibilidade por streaming: integração futura via fonte licenciada
- Deploy planejado na Vercel

## Rodar localmente

```bash
npm install
cp .env.example .env.local
npm run dev
```

Acesse http://localhost:3000.

## Estado atual

A interface consulta os títulos em alta da semana e as notas de usuários do TMDB quando `TMDB_ACCESS_TOKEN` está configurado. Sem o token, mantém os dados demonstrativos. A disponibilidade por streaming ainda não está conectada. A busca e os filtros operam sobre os títulos carregados.

## Próximas etapas

1. Integrar o catálogo e metadados via TMDB.
2. Integrar disponibilidade legal no Brasil via JustWatch/Watchmode, conforme licenciamento.
3. Adicionar avaliações autorizadas do IMDb, Rotten Tomatoes e Metacritic.
4. Criar banco Neon, autenticação e listas persistentes.
5. Implementar calendário de estreias e atualização automática.
6. Publicar na Vercel.

Nunca exponha tokens de API no frontend. Use variáveis de ambiente e rotas server-side.
\n## Configurar TMDB\n\n1. Crie uma conta em [TMDB](https://www.themoviedb.org/) e solicite uma chave em Configurações → API.\n2. Copie o **API Read Access Token**.\n3. No arquivo `.env.local`, defina `TMDB_ACCESS_TOKEN=seu_token`. Na Vercel, cadastre a mesma variável nas Environment Variables.\n4. Reinicie o servidor local. O token é usado somente na rota server-side `/api/tmdb/trending` e não deve ser publicado no frontend.\n\nO uso da API TMDB exige atribuição e, para aplicações comerciais, contato para licenciamento. Consulte o [FAQ oficial](https://developer.themoviedb.org/docs/faq). O Vale o Play não é endossado nem certificado pelo TMDB.\n
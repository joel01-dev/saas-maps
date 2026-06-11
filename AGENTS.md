# AGENTS.md - Diretrizes de Desenvolvimento

## Comandos Principais

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Build de produção
- `npm run lint` - Executa linting
- `npm run typecheck` - Verifica tipos TypeScript

## Stack

- **Backend**: Node.js, Express, TypeScript, Prisma, PostgreSQL, Redis
- **Frontend**: React, TypeScript, Vite, TailwindCSS, React Query
- **APIs**: Google Maps, OpenAI, DuckDuckGo

## Convenções

1. Usar `camelCase` para variáveis e funções
2. Imports de pacotes terceirizados embaixo de imports locais
4. Componentes React com primeira letra maiúscula
5. Arquivos .tsx apenas para componentes React
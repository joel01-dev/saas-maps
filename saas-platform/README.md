# SaaS Platform - Estabelecimentos sem Presença Digital

Plataforma SaaS que utiliza Google Maps e IA para identificar estabelecimentos comerciais sem presença digital.

## Estrutura do Projeto

```
saas-platform/
├── backend/          # API Node.js + Express
├── frontend/         # Aplicação React + Vite
├── shared/           # Tipos compartilhados
└── README.md
```

## Como Executar

### Backend
```bash
cd backend
npm install
cp .env.example .env
# Configure as variáveis de ambiente
npx prisma generate
npm run dev
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## Variáveis de Ambiente

### Backend (.env)
- `DATABASE_URL` - PostgreSQL connection string
- `REDIS_URL` - Redis connection string
- `JWT_SECRET` - Secret para JWT
- `GOOGLE_MAPS_API_KEY` - Google Maps API key
- `OPENAI_API_KEY` - OpenAI API key

### Frontend (.env)
- `VITE_API_URL` - Backend URL
- `VITE_MAPBOX_TOKEN` - Mapbox token

## APIs Utilizadas

1. **Google Maps Places API** - Busca de estabelecimentos
2. **OpenAI GPT-4** - Análise de presença digital
3. **DuckDuckGo** - Verificação de sites e redes sociais

## Funcionalidades

- Busca por localização (radius search)
- Verificação automática de presença digital
- Score de oportunidade (0-100)
- Dashboard de leads qualificados
- Integração com redes sociais
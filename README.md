# 🏪 SaaS Maps - Plataforma de Descoberta de Estabelecimentos

Plataforma SaaS que utiliza **Google Maps**, **Inteligência Artificial (GPT-4)** e **web scraping** para identificar automaticamente estabelecimentos comerciais que **não possuem presença digital**, permitindo a geração de leads qualificados para vendas B2B.

---

## 🚀 Guia Rápido — Rodar e Testar

> ⚠️ **Importante**: O frontend requer um arquivo `postcss.config.js` na raiz do diretório `frontend/` para compilar o Tailwind CSS. Este arquivo **já está incluído** no projeto.

### Apenas o Frontend (modo standalone — sem backend)

```bash
# 1. Entre no diretório do frontend
cd frontend

# 2. Instale as dependências (primeira vez apenas)
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev

# 4. Abra no navegador
# → http://localhost:3002
```

**Pronto!** Você verá o design completo com:

- 🏠 **Home** (`/`) — Hero section com orbs flutuantes, gradientes, features, stats, depoimentos, CTA
- 🔐 **Login** (`/login`) — Background escuro com grid + glassmorphism, inputs estilizados
- 📊 **Dashboard** (`/dashboard`) — Stat cards com indicadores, formulário de busca, resultados em grid
- 📋 **Leads** (`/leads`) — Skeleton loading, estados de erro/vazio, cards com hover reveal

> 💡 **Dica**: O frontend funciona em modo standalone. As páginas `/dashboard` e `/leads` tentarão buscar dados da API — espere estados de loading ou vazios se o backend não estiver rodando. A página `/` (Home) e `/login` funcionam 100% offline.

### Stack Completa (frontend + backend + banco de dados)

```bash
# 1. Clone o repositório
git clone https://github.com/Joel01-Dev/saas-maps.git
cd saas-maps

# 2. Suba todos os containers com Docker
docker-compose up -d

# 3. Acesse no navegador
# Frontend: http://localhost:3000
# Backend:  http://localhost:3001
```

---

## 📋 Índice

- [Guia Rápido](#-guia-rápido--rodar-e-testar)
- [Visão Geral](#visão-geral)
- [Arquitetura](#arquitetura)
- [Stack Tecnológica](#stack-tecnológica)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Pré-requisitos](#pré-requisitos)
- [Instalação e Configuração](#instalação-e-configuração)
- [Variáveis de Ambiente](#variáveis-de-ambiente)
- [Execução](#execução)
- [Funcionalidades](#funcionalidades)
- [APIs Utilizadas](#apis-utilizadas)
- [Modelo de Dados](#modelo-de-dados)
- [Endpoints da API](#endpoints-da-api)
- [Contribuindo](#contribuindo)
- [Licença](#licença)

---

## Visão Geral

O **SaaS Maps** resolve um problema real para agências de marketing digital e equipes de vendas: encontrar automaticamente negócios que ainda não possuem site, redes sociais ativas ou presença online significativa.

### Como Funciona

1. **Busca Geográfica** → O usuário define uma localização (raio) e categorias de negócio
2. **Coleta de Dados** → O sistema busca estabelecimentos via Google Maps Places API
3. **Verificação Online** → Verifica automaticamente se o negócio possui site, redes sociais e presença digital
4. **Análise com IA** → O GPT-4 analisa os dados e gera um **score de oportunidade** (0-100)
5. **Dashboard** → Leads qualificados são apresentados no dashboard com informações de contato

---

## Arquitetura

```
┌─────────────┐     ┌──────────────┐     ┌──────────────┐
│   Frontend   │────▶│    Backend   │────▶│  PostgreSQL   │
│  React+Vite  │     │  Express+TS  │     │              │
└─────────────┘     └──────┬───────┘     └──────────────┘
                           │                      ▲
                           │                      │
                    ┌──────▼───────┐     ┌────────┴──────┐
                    │    Redis     │────▶│    Worker     │
                    │   (Queue)    │     │  BullMQ Proc  │
                    └──────────────┘     └───────────────┘
                           │                      │
                    ┌──────▼───────┐     ┌────────▼──────┐
                    │  Google Maps │     │   OpenAI API  │
                    │  Places API  │     │    GPT-4      │
                    └──────────────┘     └───────────────┘
```

---

## Stack Tecnológica

### Backend
| Tecnologia | Versão | Finalidade |
|---|---|---|
| Node.js | LTS | Runtime |
| Express | ^4.18 | Framework HTTP |
| TypeScript | ^5.2 | Tipagem estática |
| Prisma | ^5.10 | ORM (PostgreSQL) |
| Redis | ^4.6 | Cache e filas |
| BullMQ | ^4.11 | Processamento assíncrono |
| Zod | ^3.22 | Validação de dados |
| JWT | ^9.0 | Autenticação |
| Helmet | ^7.1 | Segurança HTTP |

### Frontend
| Tecnologia | Versão | Finalidade |
|---|---|---|
| React | ^18.2 | UI Library |
| Vite | ^4.4 | Bundler/Dev Server |
| TypeScript | ^5.2 | Tipagem estática |
| TailwindCSS | ^3.3 | Estilização |
| Zustand | ^4.4 | Gerenciamento de estado |
| React Query | ^5.8 | Server state management |
| Mapbox GL | ^3.2 | Visualização de mapas |
| React Router | ^6.20 | Roteamento |

### Infraestrutura
| Tecnologia | Versão | Finalidade |
|---|---|---|
| Docker | Compose v3.8 | Containerização |
| PostgreSQL | 15 | Banco de dados relacional |
| Redis | 7-alpine | Cache e message broker |

---

## Estrutura do Projeto

```
saas-maps/
├── backend/                    # API REST
│   ├── src/
│   │   ├── index.ts           # Entry point do servidor
│   │   ├── routes/            # Rotas da API
│   │   ├── services/          # Lógica de negócio
│   │   ├── middlewares/       # Middlewares (auth, errors)
│   │   └── queue/             # Processadores de fila
│   ├── prisma/
│   │   └── schema.prisma      # Schema do banco de dados
│   ├── package.json
│   ├── tsconfig.json
│   ├── webpack.config.js
│   └── .env.example
├── frontend/                   # SPA React
│   ├── src/
│   │   ├── App.tsx            # Componente raiz
│   │   ├── components/        # Componentes UI
│   │   ├── pages/             # Páginas/Rotas
│   │   ├── stores/            # Zustand stores
│   │   ├── hooks/             # Custom hooks
│   │   └── services/          # Chamadas API
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── .env.example
├── shared/                     # Tipos compartilhados
│   ├── types.ts               # Interfaces TypeScript
│   └── package.json
├── docker-compose.yml          # Orquestração Docker
├── .gitignore
└── README.md
```

---

## Pré-requisitos

- [Node.js](https://nodejs.org/) >= 18
- [Docker](https://www.docker.com/) + Docker Compose (opcional, mas recomendado)
- Conta no [Google Cloud Platform](https://console.cloud.google.com/) com Places API habilitada
- Conta no [OpenAI Platform](https://platform.openai.com/) com API key
- Conta no [Mapbox](https://www.mapbox.com/) com access token

---

## Instalação e Configuração

### Opção 1: Docker (Recomendado)

```bash
# Clone o repositório
git clone https://github.com/Joel01-Dev/saas-maps.git
cd saas-maps

# Suba todos os containers
docker-compose up -d

# Acesse
# Frontend: http://localhost:3000
# Backend:  http://localhost:3001
```

### Opção 2: Desenvolvimento Local

```bash
# Clone o repositório
git clone https://github.com/Joel01-Dev/saas-maps.git
cd saas-maps
```

#### Backend

```bash
cd backend
npm install
cp .env.example .env
# Edite o .env com suas credenciais (veja abaixo)
npx prisma generate
npx prisma migrate dev
npm run dev
```

#### Frontend

```bash
cd frontend
npm install
cp .env.example .env
# Edite o .env com suas credenciais
npm run dev
```

---

## Variáveis de Ambiente

### Backend (`.env`)

| Variável | Descrição | Obrigatório |
|---|---|---|
| `DATABASE_URL` | String de conexão PostgreSQL | ✅ |
| `REDIS_URL` | URL do Redis | ✅ |
| `JWT_SECRET` | Chave secreta para tokens JWT | ✅ |
| `GOOGLE_MAPS_API_KEY` | API key do Google Maps Places | ✅ |
| `OPENAI_API_KEY` | API key do OpenAI (GPT-4) | ✅ |
| `PORT` | Porta do servidor (padrão: 3001) | ❌ |
| `NODE_ENV` | Ambiente (development/production) | ❌ |

### Frontend (`.env`)

| Variável | Descrição | Obrigatório |
|---|---|---|
| `VITE_API_URL` | URL do backend (ex: http://localhost:3001) | ✅ |
| `VITE_MAPBOX_TOKEN` | Access token do Mapbox | ✅ |

---

## Execução

### Comandos Disponíveis

#### Backend

```bash
npm run dev          # Iniciar em modo desenvolvimento (hot reload)
npm run build        # Build de produção
npm run start        # Iniciar em produção
npm run db:migrate   # Rodar migrações do Prisma
npm run db:studio    # Abrir Prisma Studio (GUI do banco)
npm run lint         # Verificar código com ESLint
npm run test         # Rodar testes Jest
```

#### Frontend

```bash
npm run dev          # Iniciar Vite dev server
npm run build        # Build de produção
npm run preview      # Preview do build de produção
npm run lint         # Verificar código com ESLint
npm run typecheck    # Verificar tipos TypeScript
```

#### Docker

```bash
docker-compose up -d            # Subir todos os containers
docker-compose down             # Parar todos os containers
docker-compose logs -f backend  # Ver logs do backend
docker-compose ps               # Status dos containers
```

---

## Funcionalidades

### 🗺️ Busca Geográfica
- Busca por localização com raio configurável
- Filtro por categorias de negócio (restaurantes, lojas, salões, etc.)
- Visualização no mapa interativo (Mapbox)

### 🔍 Verificação Automática de Presença Digital
- Verificação de site próprio
- Verificação de redes sociais (Instagram, Facebook, TikTok)
- Verificação de listagens em diretórios online
- Análise da qualidade da presença digital existente

### 🤖 Análise com Inteligência Artificial
- Score de oportunidade (0-100) gerado pelo GPT-4
- Classificação automática do potencial do lead
- Sugestão de abordagem de vendas

### 📊 Dashboard de Leads
- Lista de leads qualificados com filtros
- Status do lead: Novo → Contatado → Convertido
- Informações de contato (telefone, email, redes sociais)
- Exportação de dados

### 👥 Gestão de Usuários
- Autenticação JWT
- Perfis: Admin, Usuário, Parceiro
- Controle de acesso por角色

---

## APIs Utilizadas

| API | Finalidade | Documentação |
|---|---|---|
| **Google Maps Places** | Busca de estabelecimentos por localização | [Docs](https://developers.google.com/maps/documentation/places/web-service) |
| **OpenAI GPT-4** | Análise inteligente de presença digital | [Docs](https://platform.openai.com/docs) |
| **DuckDuckGo** | Verificação de sites e redes sociais | Web scraping |
| **Mapbox** | Visualização de mapas no frontend | [Docs](https://docs.mapbox.com/) |

---

## Modelo de Dados

### Establishment (Estabelecimento)
```typescript
interface Establishment {
  id: string;
  googlePlaceId: string;
  name: string;
  address: string;
  location: { lat: number; lng: number };
  phone?: string;
  categories: string[];
  website?: string;
  socialProfiles?: Record<string, string>;
  aiScore?: number;
  verified: boolean;
}
```

### Lead
```typescript
interface Lead {
  id: string;
  establishmentId: string;
  score: number;
  contactInfo?: Record<string, any>;
  status: 'new' | 'contacted' | 'converted';
}
```

### User
```typescript
interface User {
  id: string;
  email: string;
  name?: string;
  role: 'USER' | 'ADMIN' | 'PARTNER';
}
```

---

## Endpoints da API

### Autenticação
| Método | Rota | Descrição |
|---|---|---|
| `POST` | `/api/auth/register` | Registrar usuário |
| `POST` | `/api/auth/login` | Login |
| `GET` | `/api/auth/me` | Dados do usuário logado |

### Estabelecimentos
| Método | Rota | Descrição |
|---|---|---|
| `POST` | `/api/search` | Buscar estabelecimentos |
| `GET` | `/api/establishments` | Listar estabelecimentos |
| `GET` | `/api/establishments/:id` | Detalhes do estabelecimento |
| `PATCH` | `/api/establishments/:id` | Atualizar estabelecimento |

### Leads
| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/api/leads` | Listar leads |
| `GET` | `/api/leads/:id` | Detalhes do lead |
| `PATCH` | `/api/leads/:id` | Atualizar status do lead |
| `DELETE` | `/api/leads/:id` | Remover lead |

---

## Contribuindo

1. Faça um fork do repositório
2. Crie uma branch para a feature (`git checkout -b feature/nova-funcionalidade`)
3. Faça commit das suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

### Convenções de Código

- **Commits**: [Conventional Commits](https://www.conventionalcommits.org/)
- **Branches**: `feature/`, `fix/`, `chore/`
- **Linting**: ESLint com configuração do projeto
- **Tipagem**: TypeScript strict mode

---

## Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

<p align="center">
  Feito por <a href="https://github.com/Joel01-Dev">Joel01-Dev</a>
</p>

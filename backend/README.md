# Backend - Sistema de Gestão Pipoca Gourmet

Sistema completo de gestão para loja de pipoca gourmet e aluguel de carrinhos/estandes.

## 🚀 Tecnologias

- Node.js + TypeScript
- Express.js
- Sequelize ORM
- SQLite
- JWT Authentication
- Multer (Upload de arquivos)
- Node-cron (Agendamentos)

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.example .env
# Edite o arquivo .env com suas configurações

# Executar migrações
npm run migrate

# Iniciar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Iniciar em produção
npm start
```

## 🔑 Variáveis de Ambiente

```env
PORT=4000
NODE_ENV=development
DB_PATH=./database.sqlite
JWT_SECRET=sua_chave_secreta
JWT_EXPIRES_IN=7d
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=10485760
```

## 📋 Funcionalidades

### 1. Autenticação
- Login/Registro
- JWT tokens
- Perfis de usuário (admin, manager, operator)

### 2. Produtos
- CRUD completo
- Categorias (pipoca, bebida, combo, adicional)
- Controle de estoque
- Upload de imagens
- Alertas de estoque baixo

### 3. Serviços
- CRUD completo
- Tipos (aluguel_carrinho, aluguel_estande, evento)
- Preços por hora/dia/evento
- Cálculo de taxas de transporte

### 4. Pedidos
- Criação manual e via chatbot
- Status tracking
- Histórico de alterações
- Integração com estoque

### 5. Clientes
- Cadastro completo
- Histórico de pedidos
- Estatísticas de compra
- Ranking de clientes

### 6. Financeiro
- Controle de receitas e despesas
- Transações recorrentes
- Categorização
- Relatórios mensais
- Fluxo de caixa
- Demonstrativo de resultados

### 7. Analytics
- Dashboard com métricas
- Vendas por período
- Análise por produto/categoria
- Crescimento de clientes
- Tendências de receita
- Períodos de baixa venda
- Métricas de desempenho

### 8. Metas
- Metas financeiras
- Metas de vendas
- Metas de clientes
- Acompanhamento de progresso
- Alertas de vencimento

### 9. Campanhas
- Gestão de campanhas de marketing
- Múltiplos canais (Facebook, Instagram, Google, WhatsApp)
- Métricas (impressões, cliques, conversões)
- Cálculo de ROI, CTR, CPC
- Relatórios de desempenho

### 10. API para Chatbot
- Webhook para eventos
- Criação de pedidos
- Consulta de produtos/serviços
- Gestão de clientes
- Status de pedidos

## 🛣️ Rotas Principais

### Auth
```
POST   /api/auth/login
POST   /api/auth/register
GET    /api/auth/me
PUT    /api/auth/profile
PUT    /api/auth/password
```

### Products
```
GET    /api/products
GET    /api/products/:id
POST   /api/products
PUT    /api/products/:id
DELETE /api/products/:id
PATCH  /api/products/:id/toggle
GET    /api/products/category/:category
GET    /api/products/low-stock/alert
```

### Orders
```
GET    /api/orders
GET    /api/orders/:id
POST   /api/orders
PUT    /api/orders/:id
DELETE /api/orders/:id
PATCH  /api/orders/:id/status
PATCH  /api/orders/:id/payment
```

### Finance
```
GET    /api/finance/transactions
POST   /api/finance/transactions
GET    /api/finance/summary
GET    /api/finance/monthly-report
GET    /api/finance/cash-flow
GET    /api/finance/categories
GET    /api/finance/profit-loss
```

### Analytics
```
GET    /api/analytics/dashboard
GET    /api/analytics/sales-by-period
GET    /api/analytics/sales-by-product
GET    /api/analytics/customer-growth
GET    /api/analytics/revenue-trends
GET    /api/analytics/low-sales-periods
```

### Chatbot
```
POST   /api/chatbot/webhook
POST   /api/chatbot/orders
GET    /api/chatbot/orders/:chatbotId
GET    /api/chatbot/products
GET    /api/chatbot/services
POST   /api/chatbot/customers
GET    /api/chatbot/customers/:phone
```

## 🔒 Autenticação

Todas as rotas (exceto `/api/chatbot` e `/api/auth/login`) requerem autenticação via Bearer Token:

```
Authorization: Bearer <seu_token_jwt>
```

## 📊 Estrutura do Banco de Dados

- **users** - Usuários do sistema
- **customers** - Clientes
- **products** - Produtos
- **services** - Serviços de aluguel
- **orders** - Pedidos
- **order_items** - Itens dos pedidos
- **transactions** - Transações financeiras
- **goals** - Metas
- **campaigns** - Campanhas de marketing

## 🤖 Integração com Chatbot

O sistema fornece endpoints públicos para integração com chatbot:

1. **Webhook** - Recebe eventos do chatbot
2. **Criar Pedido** - Permite que o chatbot crie pedidos
3. **Consultar Status** - Verifica status de pedidos
4. **Listar Produtos** - Retorna catálogo de produtos
5. **Gestão de Clientes** - CRUD de clientes via chatbot

## 📈 Recursos Avançados

- Cron jobs automáticos para atualização de status
- Sistema de notificações
- Upload de arquivos
- Relatórios em PDF (próxima versão)
- Export para Excel (próxima versão)

## 🔧 Desenvolvimento

```bash
# Watch mode
npm run dev

# Build
npm run build

# Lint
npm run lint

# Test
npm run test
```

## 📝 Licença

Proprietário - Todos os direitos reservados

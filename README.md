# 🍿 Sistema de Gestão - Pipoca Gourmet & Aluguel de Carrinhos

Sistema completo de gestão para loja de pipoca gourmet e serviços de aluguel de carrinhos/estandes, com integração para chatbot com IA.

## 🎯 Visão Geral

Este é um sistema profissional e completo que oferece:

- ✅ **Gestão de Produtos** - Catálogo de pipocas gourmet e produtos
- ✅ **Gestão de Serviços** - Aluguel de carrinhos, estandes e eventos
- ✅ **Gestão de Pedidos** - Controle completo de pedidos e vendas
- ✅ **Gestão de Clientes** - Base de clientes com histórico
- ✅ **Gestão Financeira Completa** - Receitas, despesas, fluxo de caixa
- ✅ **Analytics Avançado** - Gráficos, tendências, insights
- ✅ **Sistema de Metas** - Acompanhamento de objetivos
- ✅ **Campanhas de Marketing** - Gestão de campanhas em múltiplos canais
- ✅ **API para Chatbot** - Integração completa com chatbot IA
- ✅ **Dashboard Interativo** - Visão geral em tempo real

## 🏗️ Arquitetura

### Backend
- **Node.js** + **TypeScript** + **Express**
- **SQLite** (fácil de migrar para PostgreSQL/MySQL)
- **Sequelize ORM**
- **JWT Authentication**
- **RESTful API**
- **Cron Jobs** automáticos

### Frontend
- **React 18** + **TypeScript**
- **Vite** (build ultra-rápido)
- **TailwindCSS** (design moderno)
- **Recharts** (gráficos avançados)
- **Zustand** (state management)
- **React Router** (navegação)

## 📦 Estrutura do Projeto

```
pipoca-gourmet-system/
├── backend/                 # Backend Node.js + TypeScript
│   ├── src/
│   │   ├── controllers/    # Controladores da API
│   │   ├── models/         # Modelos do banco de dados
│   │   ├── routes/         # Rotas da API
│   │   ├── middlewares/    # Middlewares (auth, upload)
│   │   ├── services/       # Serviços (cron, etc)
│   │   └── server.ts       # Servidor principal
│   ├── package.json
│   └── README.md
│
├── frontend/                # Frontend React + TypeScript
│   ├── src/
│   │   ├── components/     # Componentes reutilizáveis
│   │   ├── pages/          # Páginas da aplicação
│   │   ├── stores/         # State management
│   │   ├── lib/            # Utilitários
│   │   └── App.tsx
│   ├── package.json
│   └── README.md
│
├── API_DOCUMENTATION.md     # Documentação completa da API
└── README.md               # Este arquivo
```

## 🚀 Instalação e Execução

### Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn

### 1. Instalar Dependências

```bash
# Backend
cd backend
npm install

# Frontend (em outro terminal)
cd frontend
npm install
```

### 2. Configurar Backend

```bash
cd backend

# Criar arquivo .env (copiar do .env.example)
PORT=4000
JWT_SECRET=sua_chave_secreta_aqui
DB_PATH=./database.sqlite
```

### 3. Iniciar o Sistema

```bash
# Backend (porta 4000)
cd backend
npm run dev

# Frontend (porta 3000) - em outro terminal
cd frontend
npm run dev
```

### 4. Acessar o Sistema

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:4000/api
- **Health Check:** http://localhost:4000/health

### 5. Login Inicial

```
Email: admin@pipoca.com
Senha: admin123
```

## 📚 Documentação

### Documentação Completa da API
Consulte o arquivo `API_DOCUMENTATION.md` para:
- Todos os endpoints disponíveis
- Exemplos de requisições
- Integração com chatbot
- Códigos de exemplo em Python e Node.js

### READMEs Específicos
- **Backend:** `backend/README.md`
- **Frontend:** `frontend/README.md`

## 🤖 Integração com Chatbot

O sistema possui endpoints públicos especiais para integração com chatbot:

### Endpoints Principais para Chatbot

1. **POST** `/api/chatbot/webhook` - Receber eventos do chatbot
2. **GET** `/api/chatbot/products` - Listar produtos disponíveis
3. **GET** `/api/chatbot/services` - Listar serviços
4. **POST** `/api/chatbot/customers` - Criar/atualizar cliente
5. **GET** `/api/chatbot/customers/:phone` - Buscar cliente
6. **POST** `/api/chatbot/orders` - Criar pedido
7. **GET** `/api/chatbot/orders/:chatbotId` - Status do pedido

### Exemplo de Uso

```javascript
// Criar pedido via chatbot
const response = await fetch('http://localhost:4000/api/chatbot/orders', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    customerData: {
      name: "João Silva",
      phone: "+5511999999999",
      email: "joao@email.com"
    },
    items: [{
      productId: 1,
      itemType: "produto",
      name: "Pipoca Doce Gourmet",
      quantity: 2,
      unitPrice: 25.00
    }],
    type: "venda",
    chatbotId: "chat_abc123"
  })
});

const pedido = await response.json();
console.log(`Pedido criado: ${pedido.orderNumber}`);
```

## 💼 Funcionalidades Principais

### 1. Dashboard
- Métricas em tempo real (pedidos, receita, clientes)
- Gráficos de tendência de receita
- Distribuição de pedidos por status
- Top produtos mais vendidos
- Alertas e notificações

### 2. Gestão Financeira
- **Receitas e Despesas** com categorização
- **Fluxo de Caixa** mensal
- **Demonstrativo de Resultados** (DRE)
- **Margem de Lucro** automática
- Transações recorrentes
- Anexo de comprovantes

### 3. Analytics Avançado
- Tendências de receita (até 12 meses)
- Identificação de **períodos de baixa venda**
- Análise por produto e categoria
- Crescimento de base de clientes
- Ticket médio e métricas de performance
- **Recomendações automáticas**

### 4. Sistema de Metas
- Metas financeiras, de vendas, clientes
- Acompanhamento de progresso em tempo real
- Alertas de vencimento
- Priorização de metas
- Dashboard visual com barras de progresso

### 5. Campanhas de Marketing
- Gestão multi-canal (Facebook, Instagram, Google, WhatsApp, Email, SMS)
- Métricas: Impressões, Cliques, Conversões, Alcance
- Cálculo automático de CTR, CPC e ROI
- Orçamento e controle de gastos
- Relatórios de performance

### 6. Controle de Estoque
- Estoque por produto
- Alertas de estoque baixo
- Baixa automática em vendas
- Estoque mínimo configurável

### 7. Múltiplos Tipos de Negócio
- **Produtos:** Pipocas gourmet, bebidas, combos
- **Serviços:** Aluguel por hora, dia ou evento
- **Eventos:** Gestão completa de eventos
- Cálculo de taxas de entrega e transporte

## 📊 Recursos de Analytics

O sistema identifica automaticamente:
- ✅ Meses com vendas abaixo da média
- ✅ Produtos com melhor desempenho
- ✅ Horários de pico de vendas
- ✅ Clientes mais valiosos
- ✅ Canais de marketing mais eficientes
- ✅ Tendências de crescimento

E fornece **recomendações automáticas** para:
- Criar campanhas em períodos de baixa
- Ajustar preços
- Fazer promoções
- Focar em produtos rentáveis

## 🎨 Design e UX

- ✨ Interface moderna e intuitiva
- 📱 Totalmente responsivo (mobile, tablet, desktop)
- 🎨 Gradientes coloridos e animações suaves
- 🌓 Tema claro (tema escuro em desenvolvimento)
- ⚡ Carregamento rápido e otimizado
- 🔔 Notificações toast em tempo real

## 🔒 Segurança

- 🔐 Autenticação JWT
- 🛡️ Senhas criptografadas (bcrypt)
- 👥 Sistema de permissões (admin, manager, operator)
- 🚫 Validação de dados em todas as rotas
- 📝 Logs de atividades

## 📈 Escalabilidade

O sistema foi construído pensando em crescimento:
- ✅ Código modular e organizado
- ✅ Fácil de adicionar novos módulos
- ✅ Banco de dados facilmente migrável
- ✅ API RESTful bem estruturada
- ✅ Frontend componentizado
- ✅ Preparado para deploy em produção

## 🛠️ Tecnologias Utilizadas

### Backend
- Express.js - Framework web
- Sequelize - ORM
- JWT - Autenticação
- Bcrypt - Criptografia
- Multer - Upload de arquivos
- Node-cron - Agendamentos
- Moment.js - Manipulação de datas

### Frontend
- React - UI Library
- TailwindCSS - Styling
- Recharts - Gráficos
- Axios - HTTP Client
- React Router - Navegação
- Zustand - State Management
- React Hook Form - Formulários
- React Toastify - Notificações
- date-fns - Datas

## 🚀 Deploy em Produção

### Backend

```bash
cd backend
npm run build
npm start
```

### Frontend

```bash
cd frontend
npm run build
# Servir arquivos da pasta dist/
```

### Recomendações
- **Backend:** PM2, Docker, Heroku, DigitalOcean
- **Frontend:** Vercel, Netlify, AWS S3 + CloudFront
- **Banco de Dados:** PostgreSQL em produção

## 📝 Roadmap Futuro

- [ ] Tema escuro
- [ ] Notificações push
- [ ] App mobile (React Native)
- [ ] Integração com gateways de pagamento
- [ ] Sistema de cupons e descontos
- [ ] Programa de fidelidade
- [ ] Multi-tenancy (múltiplas lojas)
- [ ] Relatórios em PDF
- [ ] Export para Excel
- [ ] Integração com redes sociais
- [ ] Chat ao vivo

## 🤝 Contribuindo

Este é um projeto proprietário. Para contribuir:

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

## 📞 Suporte

- **Email:** suporte@pipocagourmet.com.br
- **WhatsApp:** +55 11 99999-9999
- **Documentação:** `API_DOCUMENTATION.md`

## 📄 Licença

Proprietário - Todos os direitos reservados © 2026

---

## ⚡ Quick Start

```bash
# Clone o repositório
git clone <seu-repositorio>
cd pipoca-gourmet-system

# Instale e rode o backend
cd backend
npm install
npm run dev

# Em outro terminal, rode o frontend
cd frontend
npm install
npm run dev

# Acesse: http://localhost:3000
# Login: admin@pipoca.com / admin123
```

---

**Desenvolvido com ❤️ para o mercado de pipoca gourmet**

🍿 **Pipoca Gourmet Management System** - A solução completa para seu negócio!
# gestao-gourmet

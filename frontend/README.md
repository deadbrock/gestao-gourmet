# Frontend - Sistema de Gestão Pipoca Gourmet

Interface moderna e responsiva para o sistema de gestão de loja de pipoca gourmet e aluguel de carrinhos.

## 🚀 Tecnologias

- React 18 + TypeScript
- Vite
- TailwindCSS
- React Router DOM
- Recharts (gráficos)
- Axios
- Zustand (state management)
- React Hook Form
- React Toastify
- React Icons
- date-fns

## 📦 Instalação

```bash
# Instalar dependências
npm install

# Iniciar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview
```

## 🌐 Acesso

- Desenvolvimento: http://localhost:3000
- Produção: Configurar de acordo com seu servidor

## 🔐 Login

Credenciais padrão:
- **Email:** admin@pipoca.com
- **Senha:** admin123

## 📱 Funcionalidades

### Dashboard
- Visão geral com métricas principais
- Gráficos de receita e vendas
- Alertas e notificações
- Cards coloridos com gradientes

### Produtos
- Catálogo completo de produtos
- Grid responsivo com imagens
- Filtros e busca
- Controle de estoque
- Status ativo/inativo

### Serviços
- Gestão de serviços de aluguel
- Preços por hora/dia/evento
- Diferentes tipos de serviço
- Cálculo de taxas

### Pedidos
- Lista completa de pedidos
- Filtros por status
- Indicação de origem (chatbot/manual)
- Status de pagamento
- Timeline de pedidos

### Clientes
- Base de clientes completa
- Histórico de compras
- Total gasto por cliente
- Origem do cadastro
- Cards com estatísticas

### Financeiro
- Controle de receitas e despesas
- Gráfico de fluxo de caixa
- Resumo com métricas principais
- Últimas transações
- Margem de lucro

### Analytics
- Tendências de receita (12 meses)
- Vendas por categoria
- Top 10 produtos
- Identificação de períodos de baixa venda
- Recomendações automáticas

### Metas
- Gestão de metas e objetivos
- Diferentes tipos (financeira, vendas, clientes)
- Barra de progresso visual
- Prioridades
- Alertas de vencimento

### Campanhas
- Gestão de campanhas de marketing
- Múltiplos canais (Facebook, Instagram, Google, WhatsApp)
- Métricas de desempenho
- CTR, CPC, ROI
- Resumo de performance

## 🎨 Design System

### Cores Principais
- **Primary:** Laranja (#f97316)
- **Success:** Verde (#10b981)
- **Danger:** Vermelho (#ef4444)
- **Warning:** Amarelo (#f59e0b)
- **Info:** Azul (#3b82f6)

### Componentes
- Cards com shadow e hover effects
- Badges coloridas
- Buttons com variações
- Inputs com focus states
- Loading states (skeleton)
- Gradientes coloridos
- Animações suaves

## 📂 Estrutura de Pastas

```
src/
├── components/        # Componentes reutilizáveis
│   └── Layout.tsx
├── pages/            # Páginas da aplicação
│   ├── Dashboard.tsx
│   ├── Products.tsx
│   ├── Services.tsx
│   ├── Orders.tsx
│   ├── Customers.tsx
│   ├── Finance.tsx
│   ├── Analytics.tsx
│   ├── Goals.tsx
│   ├── Campaigns.tsx
│   └── Login.tsx
├── stores/           # Gerenciamento de estado
│   └── authStore.ts
├── lib/              # Utilitários e configurações
│   └── api.ts
├── App.tsx
├── main.tsx
└── index.css
```

## 🔌 Integração com Backend

O frontend se comunica com o backend através da API REST:

```typescript
// Configuração do Axios
import api from './lib/api';

// Exemplo de chamada
const response = await api.get('/products');
const products = response.data.products;
```

Todas as requisições autenticadas incluem automaticamente o token JWT no header:
```
Authorization: Bearer <token>
```

## 🛠️ Desenvolvimento

### Adicionar Nova Página

1. Criar arquivo em `src/pages/NovaPagina.tsx`
2. Adicionar rota em `src/App.tsx`
3. Adicionar item no menu em `src/components/Layout.tsx`

### Fazer Chamadas à API

```typescript
// GET
const response = await api.get('/endpoint');

// POST
const response = await api.post('/endpoint', data);

// PUT
const response = await api.put('/endpoint/:id', data);

// DELETE
const response = await api.delete('/endpoint/:id');
```

### Usar o Store de Autenticação

```typescript
import { useAuthStore } from './stores/authStore';

function MeuComponente() {
  const { user, token, setAuth, logout } = useAuthStore();
  
  // Usar user e token
  console.log(user?.name);
}
```

## 📊 Gráficos com Recharts

Exemplo de gráfico de linha:

```typescript
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

<ResponsiveContainer width="100%" height={300}>
  <LineChart data={data}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="month" />
    <YAxis />
    <Tooltip />
    <Legend />
    <Line type="monotone" dataKey="revenue" stroke="#f97316" />
  </LineChart>
</ResponsiveContainer>
```

## 🌍 Deploy

### Build para Produção

```bash
npm run build
```

Os arquivos estarão em `dist/` e podem ser servidos por qualquer servidor web estático.

### Configurar API em Produção

Editar `vite.config.ts`:

```typescript
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'https://sua-api.com.br',
        changeOrigin: true,
      },
    },
  },
});
```

## 📝 Licença

Proprietário - Todos os direitos reservados

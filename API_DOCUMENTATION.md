# 📚 Documentação da API - Sistema Pipoca Gourmet

Documentação completa da API REST com exemplos de integração para chatbot.

## 🔗 Base URL

```
http://localhost:4000/api
```

## 🔐 Autenticação

A maioria dos endpoints requer autenticação via Bearer Token JWT.

### Login

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@pipoca.com",
  "password": "admin123"
}
```

**Resposta:**
```json
{
  "user": {
    "id": 1,
    "name": "Admin",
    "email": "admin@pipoca.com",
    "role": "admin"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Usar Token nas Requisições

```http
GET /api/products
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 🤖 Integração com Chatbot

### 1. Webhook para Eventos

Endpoint público para receber eventos do chatbot:

```http
POST /api/chatbot/webhook
Content-Type: application/json

{
  "event": "order_created",
  "data": {
    "orderId": 123,
    "chatbotId": "chat_abc123"
  }
}
```

### 2. Listar Produtos (Público)

```http
GET /api/chatbot/products?category=pipoca&active=true
```

**Resposta:**
```json
[
  {
    "id": 1,
    "name": "Pipoca Doce Gourmet",
    "description": "Pipoca doce premium com caramelo",
    "category": "pipoca",
    "price": "25.00",
    "image": "/uploads/pipoca-doce.jpg",
    "sabor": "caramelo",
    "tamanho": "grande",
    "active": true
  }
]
```

### 3. Listar Serviços (Público)

```http
GET /api/chatbot/services?type=aluguel_carrinho
```

**Resposta:**
```json
[
  {
    "id": 1,
    "name": "Carrinho de Pipoca Premium",
    "type": "aluguel_carrinho",
    "pricePerHour": "150.00",
    "pricePerDay": "800.00",
    "pricePerEvent": "1200.00",
    "deposit": "300.00",
    "image": "/uploads/carrinho.jpg"
  }
]
```

### 4. Criar Cliente (Público)

```http
POST /api/chatbot/customers
Content-Type: application/json

{
  "name": "João Silva",
  "phone": "+5511999999999",
  "email": "joao@email.com",
  "address": "Rua Exemplo, 123",
  "city": "São Paulo",
  "state": "SP"
}
```

**Resposta:**
```json
{
  "id": 1,
  "name": "João Silva",
  "phone": "+5511999999999",
  "email": "joao@email.com",
  "source": "chatbot",
  "totalOrders": 0,
  "totalSpent": "0.00"
}
```

### 5. Buscar Cliente por Telefone (Público)

```http
GET /api/chatbot/customers/+5511999999999
```

### 6. Criar Pedido via Chatbot (Público)

```http
POST /api/chatbot/orders
Content-Type: application/json

{
  "customerData": {
    "name": "João Silva",
    "phone": "+5511999999999",
    "email": "joao@email.com"
  },
  "items": [
    {
      "productId": 1,
      "itemType": "produto",
      "name": "Pipoca Doce Gourmet",
      "quantity": 2,
      "unitPrice": 25.00
    }
  ],
  "type": "venda",
  "deliveryAddress": "Rua Exemplo, 123 - São Paulo/SP",
  "deliveryDate": "2026-01-20T14:00:00.000Z",
  "deliveryFee": 10.00,
  "discount": 0,
  "notes": "Entregar após às 14h",
  "chatbotId": "chat_abc123"
}
```

**Resposta:**
```json
{
  "id": 1,
  "orderNumber": "PED1737148800000",
  "customerId": 1,
  "type": "venda",
  "status": "pendente",
  "paymentStatus": "pendente",
  "subtotal": "50.00",
  "deliveryFee": "10.00",
  "discount": "0.00",
  "total": "60.00",
  "chatbotSource": true,
  "chatbotId": "chat_abc123",
  "items": [
    {
      "id": 1,
      "name": "Pipoca Doce Gourmet",
      "quantity": 2,
      "unitPrice": "25.00",
      "subtotal": "50.00"
    }
  ],
  "customer": {
    "name": "João Silva",
    "phone": "+5511999999999"
  }
}
```

### 7. Consultar Status do Pedido (Público)

```http
GET /api/chatbot/orders/chat_abc123
```

**Resposta:**
```json
{
  "id": 1,
  "orderNumber": "PED1737148800000",
  "status": "confirmado",
  "paymentStatus": "pendente",
  "total": "60.00",
  "deliveryDate": "2026-01-20T14:00:00.000Z",
  "items": [...],
  "customer": {...}
}
```

---

## 📦 Produtos

### Listar Produtos

```http
GET /api/products?page=1&limit=20&category=pipoca&search=doce
Authorization: Bearer <token>
```

### Criar Produto

```http
POST /api/products
Authorization: Bearer <token>
Content-Type: multipart/form-data

name=Pipoca Gourmet
description=Deliciosa pipoca artesanal
category=pipoca
type=produto
price=25.00
cost=10.00
stock=100
minStock=10
sabor=doce
tamanho=grande
image=<arquivo>
```

### Atualizar Produto

```http
PUT /api/products/1
Authorization: Bearer <token>
Content-Type: application/json

{
  "price": 28.00,
  "stock": 90
}
```

### Deletar Produto

```http
DELETE /api/products/1
Authorization: Bearer <token>
```

### Ativar/Desativar Produto

```http
PATCH /api/products/1/toggle
Authorization: Bearer <token>
```

### Produtos com Estoque Baixo

```http
GET /api/products/low-stock/alert
Authorization: Bearer <token>
```

---

## 🛒 Pedidos

### Listar Pedidos

```http
GET /api/orders?status=pendente&type=venda&startDate=2026-01-01&endDate=2026-01-31
Authorization: Bearer <token>
```

### Criar Pedido

```http
POST /api/orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "customerId": 1,
  "type": "venda",
  "items": [
    {
      "productId": 1,
      "itemType": "produto",
      "name": "Pipoca Doce",
      "quantity": 2,
      "unitPrice": 25.00
    }
  ],
  "deliveryFee": 10.00,
  "discount": 0,
  "paymentMethod": "pix",
  "paymentStatus": "pago",
  "notes": "Entregar pela manhã"
}
```

### Atualizar Status do Pedido

```http
PATCH /api/orders/1/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "confirmado"
}
```

### Atualizar Pagamento

```http
PATCH /api/orders/1/payment
Authorization: Bearer <token>
Content-Type: application/json

{
  "paymentStatus": "pago",
  "paymentMethod": "pix"
}
```

---

## 💰 Financeiro

### Resumo Financeiro

```http
GET /api/finance/summary?startDate=2026-01-01&endDate=2026-01-31
Authorization: Bearer <token>
```

**Resposta:**
```json
{
  "totalRevenue": 15000.00,
  "totalExpense": 5000.00,
  "profit": 10000.00,
  "profitMargin": "66.67"
}
```

### Relatório Mensal

```http
GET /api/finance/monthly-report?year=2026&months=12
Authorization: Bearer <token>
```

### Fluxo de Caixa

```http
GET /api/finance/cash-flow?startDate=2026-01-01&endDate=2026-01-31
Authorization: Bearer <token>
```

### Criar Transação

```http
POST /api/finance/transactions
Authorization: Bearer <token>
Content-Type: application/json

{
  "type": "despesa",
  "category": "Operacional",
  "subcategory": "Fornecedores",
  "description": "Compra de ingredientes",
  "amount": 500.00,
  "date": "2026-01-18",
  "paymentMethod": "pix",
  "status": "confirmado"
}
```

### Demonstrativo de Resultados

```http
GET /api/finance/profit-loss?year=2026
Authorization: Bearer <token>
```

---

## 📊 Analytics

### Dashboard

```http
GET /api/analytics/dashboard
Authorization: Bearer <token>
```

### Vendas por Período

```http
GET /api/analytics/sales-by-period?startDate=2026-01-01&endDate=2026-01-31&groupBy=day
Authorization: Bearer <token>
```

### Tendências de Receita

```http
GET /api/analytics/revenue-trends?months=12
Authorization: Bearer <token>
```

### Períodos de Baixa Venda

```http
GET /api/analytics/low-sales-periods?months=12&threshold=0.5
Authorization: Bearer <token>
```

**Resposta:**
```json
{
  "avgRevenue": 12000.00,
  "threshold": 6000.00,
  "lowSalesPeriods": [
    {
      "month": "Janeiro/2026",
      "revenue": 4500.00,
      "orderCount": 15
    }
  ],
  "allPeriods": [...]
}
```

### Top Produtos

```http
GET /api/analytics/top-products?limit=10
Authorization: Bearer <token>
```

### Crescimento de Clientes

```http
GET /api/analytics/customer-growth?months=12
Authorization: Bearer <token>
```

---

## 🎯 Metas

### Listar Metas

```http
GET /api/goals?type=financeira&status=ativa
Authorization: Bearer <token>
```

### Criar Meta

```http
POST /api/goals
Authorization: Bearer <token>
Content-Type: application/json

{
  "type": "financeira",
  "name": "Faturar R$ 50.000 no trimestre",
  "description": "Meta de faturamento Q1 2026",
  "targetValue": 50000.00,
  "currentValue": 0,
  "unit": "reais",
  "startDate": "2026-01-01",
  "endDate": "2026-03-31",
  "priority": "alta",
  "category": "Vendas"
}
```

### Atualizar Progresso

```http
PATCH /api/goals/1/update-progress
Authorization: Bearer <token>
Content-Type: application/json

{
  "currentValue": 25000.00
}
```

---

## 📣 Campanhas

### Listar Campanhas

```http
GET /api/campaigns?type=facebook&status=ativa
Authorization: Bearer <token>
```

### Criar Campanha

```http
POST /api/campaigns
Authorization: Bearer <token>
Content-Type: multipart/form-data

name=Promoção Black Friday
type=multipla
objective=sales
budget=5000.00
startDate=2026-11-20
endDate=2026-11-30
targetAudience=Adultos 25-45 anos
content=Texto do anúncio
media=<arquivo>
```

### Atualizar Métricas

```http
PATCH /api/campaigns/1/metrics
Authorization: Bearer <token>
Content-Type: application/json

{
  "impressions": 50000,
  "clicks": 2500,
  "conversions": 150,
  "reach": 30000,
  "spent": 3500.00
}
```

### Resumo de Performance

```http
GET /api/campaigns/performance/summary?startDate=2026-01-01&endDate=2026-12-31
Authorization: Bearer <token>
```

---

## 📝 Exemplos de Integração

### Exemplo 1: Chatbot recebe pedido e cria no sistema

```python
import requests

# 1. Buscar produtos disponíveis
produtos = requests.get("http://localhost:4000/api/chatbot/products").json()

# 2. Criar/buscar cliente
cliente = requests.post("http://localhost:4000/api/chatbot/customers", json={
    "name": "Cliente Teste",
    "phone": "+5511999999999",
    "email": "cliente@email.com"
}).json()

# 3. Criar pedido
pedido = requests.post("http://localhost:4000/api/chatbot/orders", json={
    "customerData": {
        "phone": "+5511999999999"
    },
    "items": [
        {
            "productId": produtos[0]["id"],
            "itemType": "produto",
            "name": produtos[0]["name"],
            "quantity": 2,
            "unitPrice": float(produtos[0]["price"])
        }
    ],
    "type": "venda",
    "chatbotId": "bot_123456"
}).json()

print(f"Pedido criado: {pedido['orderNumber']}")
```

### Exemplo 2: Node.js - Webhook do Chatbot

```javascript
const express = require('express');
const axios = require('axios');

const app = express();
app.use(express.json());

app.post('/webhook/chatbot', async (req, res) => {
  const { message, from } = req.body;
  
  // Processar mensagem do chatbot
  if (message.includes('pedido')) {
    // Criar pedido no sistema
    const order = await axios.post('http://localhost:4000/api/chatbot/orders', {
      customerData: { phone: from },
      items: [/* ... */],
      type: 'venda',
      chatbotId: `chat_${Date.now()}`
    });
    
    res.json({ success: true, orderNumber: order.data.orderNumber });
  }
});

app.listen(3000);
```

---

## 🔄 Códigos de Status HTTP

- **200** OK - Requisição bem-sucedida
- **201** Created - Recurso criado com sucesso
- **400** Bad Request - Dados inválidos
- **401** Unauthorized - Token inválido ou ausente
- **403** Forbidden - Sem permissão
- **404** Not Found - Recurso não encontrado
- **500** Internal Server Error - Erro no servidor

---

## 📞 Suporte

Para dúvidas ou problemas com a API, entre em contato:
- Email: suporte@pipocagourmet.com.br
- WhatsApp: +55 11 99999-9999

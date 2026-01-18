# 🚀 Guia Rápido - Sistema Pipoca Gourmet

## ⚡ Instalação Rápida (Linux/Mac)

```bash
# 1. Dar permissão aos scripts
chmod +x start.sh stop.sh

# 2. Iniciar o sistema
./start.sh

# O sistema irá:
# - Instalar dependências automaticamente
# - Criar banco de dados
# - Iniciar backend (porta 4000)
# - Iniciar frontend (porta 3000)
```

## 🪟 Instalação Rápida (Windows)

```bash
# 1. Instalar dependências do backend
cd backend
npm install

# 2. Instalar dependências do frontend (novo terminal)
cd frontend
npm install

# 3. Iniciar backend (terminal 1)
cd backend
npm run dev

# 4. Iniciar frontend (terminal 2)
cd frontend
npm run dev
```

## 🌱 Popular Banco de Dados com Dados de Exemplo

```bash
cd backend
npm run migrate
# ou
npx ts-node src/database/seed.ts
```

Isso irá criar:
- ✅ 1 usuário admin
- ✅ 5 produtos de exemplo
- ✅ 3 serviços de exemplo
- ✅ 3 clientes de exemplo

## 🔑 Primeiro Acesso

1. Acesse: http://localhost:3000
2. Faça login com:
   - **Email:** admin@pipoca.com
   - **Senha:** admin123

## 📱 Principais Funcionalidades

### Dashboard
- Veja métricas em tempo real
- Gráficos de vendas e receitas
- Alertas importantes

### Produtos
1. Clique em "Produtos" no menu
2. Clique em "Novo Produto"
3. Preencha os dados
4. Upload de imagem (opcional)
5. Salvar

### Pedidos
1. Clique em "Pedidos"
2. "Novo Pedido"
3. Selecione cliente
4. Adicione produtos
5. Confirme

### Financeiro
- Adicione receitas e despesas
- Veja fluxo de caixa
- Acompanhe lucros

### Metas
1. Crie metas de vendas
2. Acompanhe progresso
3. Receba alertas

## 🤖 Integração com Chatbot

### Endpoints Públicos (não precisa de autenticação)

```javascript
// Listar produtos
fetch('http://localhost:4000/api/chatbot/products')

// Criar pedido
fetch('http://localhost:4000/api/chatbot/orders', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    customerData: {
      name: "Cliente",
      phone: "+5511999999999"
    },
    items: [{
      productId: 1,
      itemType: "produto",
      name: "Pipoca",
      quantity: 2,
      unitPrice: 25.00
    }],
    type: "venda",
    chatbotId: "chat_123"
  })
})
```

## 🛑 Parar o Sistema

### Linux/Mac
```bash
./stop.sh
```

### Windows
Pressione `Ctrl+C` em cada terminal

## 📊 Estrutura de Permissões

### Roles
- **admin:** Acesso total
- **manager:** Gestão sem configurações
- **operator:** Apenas operações

## 🐛 Troubleshooting

### Porta em uso
```bash
# Verificar o que está usando a porta
lsof -i :4000
lsof -i :3000

# Matar processo
kill -9 <PID>
```

### Erro de banco de dados
```bash
# Deletar banco e recriar
cd backend
rm database.sqlite
npm run migrate
```

### Erro de dependências
```bash
# Limpar e reinstalar
rm -rf node_modules package-lock.json
npm install
```

## 📚 Documentação Completa

- **README.md** - Visão geral completa
- **API_DOCUMENTATION.md** - Todos os endpoints da API
- **backend/README.md** - Documentação do backend
- **frontend/README.md** - Documentação do frontend

## 💡 Dicas

1. **Backup Regular:** Faça backup do arquivo `database.sqlite`
2. **Produção:** Use PostgreSQL ao invés de SQLite
3. **Segurança:** Mude a `JWT_SECRET` em produção
4. **Performance:** Configure caching em produção
5. **Monitoramento:** Use PM2 para manter o servidor rodando

## 🎯 Próximos Passos

1. ✅ Instalar e rodar o sistema
2. ✅ Fazer login
3. ✅ Adicionar seus produtos reais
4. ✅ Configurar serviços de aluguel
5. ✅ Criar suas metas
6. ✅ Integrar com seu chatbot
7. ✅ Começar a vender! 🎉

## 📞 Suporte

Precisa de ajuda? Consulte:
- 📖 API_DOCUMENTATION.md para integração
- 📋 README.md para informações gerais
- 🐛 Abra uma issue no GitHub

---

**🍿 Boa sorte com suas vendas!**

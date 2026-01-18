#!/bin/bash

echo "🍿 Iniciando Sistema de Gestão Pipoca Gourmet..."
echo ""

# Verificar se Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não está instalado. Por favor, instale o Node.js 18+ primeiro."
    exit 1
fi

# Cores
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Função para verificar e instalar dependências
install_deps() {
    if [ ! -d "$1/node_modules" ]; then
        echo -e "${YELLOW}📦 Instalando dependências do $2...${NC}"
        cd "$1"
        npm install
        cd ..
    else
        echo -e "${GREEN}✅ Dependências do $2 já instaladas${NC}"
    fi
}

# Instalar dependências
install_deps "backend" "Backend"
install_deps "frontend" "Frontend"

echo ""
echo -e "${BLUE}🚀 Iniciando servidores...${NC}"
echo ""

# Criar arquivo .env se não existir
if [ ! -f "backend/.env" ]; then
    echo -e "${YELLOW}⚙️  Criando arquivo .env...${NC}"
    cat > backend/.env << EOF
PORT=4000
NODE_ENV=development
DB_PATH=./database.sqlite
JWT_SECRET=pipoca_gourmet_secret_key_2026
JWT_EXPIRES_IN=7d
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=10485760
BUSINESS_NAME=Pipoca Gourmet Premium
BUSINESS_PHONE=+5511999999999
BUSINESS_EMAIL=contato@pipocagourmet.com.br
EOF
    echo -e "${GREEN}✅ Arquivo .env criado${NC}"
fi

# Criar diretório de uploads
mkdir -p backend/uploads

# Iniciar backend em background
echo -e "${BLUE}🔧 Iniciando Backend na porta 4000...${NC}"
cd backend
npm run dev > ../logs-backend.txt 2>&1 &
BACKEND_PID=$!
cd ..

# Aguardar 3 segundos para o backend iniciar
sleep 3

# Iniciar frontend
echo -e "${BLUE}🎨 Iniciando Frontend na porta 3000...${NC}"
cd frontend
npm run dev > ../logs-frontend.txt 2>&1 &
FRONTEND_PID=$!
cd ..

# Aguardar 2 segundos
sleep 2

echo ""
echo -e "${GREEN}✅ Sistema iniciado com sucesso!${NC}"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "${BLUE}📊 ACESSO AO SISTEMA${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "  🌐 Frontend:  http://localhost:3000"
echo "  🔌 Backend:   http://localhost:4000"
echo "  📡 API:       http://localhost:4000/api"
echo "  ❤️  Health:    http://localhost:4000/health"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "${BLUE}🔑 LOGIN INICIAL${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "  📧 Email:  admin@pipoca.com"
echo "  🔒 Senha:  admin123"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "  Backend PID: $BACKEND_PID"
echo "  Frontend PID: $FRONTEND_PID"
echo ""
echo -e "${YELLOW}💡 Para parar os servidores:${NC}"
echo "   kill $BACKEND_PID $FRONTEND_PID"
echo ""
echo -e "${YELLOW}📝 Logs:${NC}"
echo "   Backend:  tail -f logs-backend.txt"
echo "   Frontend: tail -f logs-frontend.txt"
echo ""

# Salvar PIDs em arquivo
echo "$BACKEND_PID" > .pids
echo "$FRONTEND_PID" >> .pids

# Aguardar
echo "Pressione Ctrl+C para parar os servidores..."
wait

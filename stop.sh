#!/bin/bash

echo "🛑 Parando Sistema de Gestão Pipoca Gourmet..."

if [ -f ".pids" ]; then
    while read pid; do
        if ps -p $pid > /dev/null 2>&1; then
            echo "Parando processo $pid..."
            kill $pid
        fi
    done < .pids
    rm .pids
    echo "✅ Sistema parado com sucesso!"
else
    echo "⚠️  Arquivo .pids não encontrado. Tentando parar manualmente..."
    pkill -f "npm run dev"
    echo "✅ Processos parados"
fi

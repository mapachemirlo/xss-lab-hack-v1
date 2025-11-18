#!/bin/bash

# Script para detener el laboratorio XSS

echo "⏹  Deteniendo Laboratorio XSS..."

# Matar procesos por puerto
for port in 3000 4000; do
    if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null 2>&1 ; then
        echo "Deteniendo proceso en puerto $port..."
        lsof -ti:$port | xargs kill -9 2>/dev/null
    fi
done

# Limpiar archivo de PIDs si existe
if [ -f ".lab-pids" ]; then
    while read pid; do
        if ps -p $pid > /dev/null 2>&1; then
            kill -9 $pid 2>/dev/null
        fi
    done < ".lab-pids"
    rm ".lab-pids"
fi

echo "✅ Laboratorio detenido"

#!/bin/bash

# Script para iniciar el laboratorio XSS

echo "🎯 Iniciando Laboratorio XSS..."
echo ""

# Colores
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Verificar que Node.js esté instalado
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js no está instalado${NC}"
    echo "Por favor instala Node.js desde https://nodejs.org/"
    exit 1
fi

echo -e "${GREEN}✅ Node.js detectado: $(node --version)${NC}"
echo ""

# Verificar si las dependencias están instaladas
if [ ! -d "vulnerable-app/node_modules" ]; then
    echo -e "${YELLOW}📦 Instalando dependencias de la aplicación vulnerable...${NC}"
    cd vulnerable-app
    npm install
    cd ..
    echo ""
fi

if [ ! -d "attacker-server/node_modules" ]; then
    echo -e "${YELLOW}📦 Instalando dependencias del servidor atacante...${NC}"
    cd attacker-server
    npm install
    cd ..
    echo ""
fi

# Verificar que los puertos estén libres
if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
    echo -e "${RED}❌ Puerto 3000 ya está en uso${NC}"
    echo "Ejecuta: lsof -ti:3000 | xargs kill -9"
    exit 1
fi

if lsof -Pi :4000 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
    echo -e "${RED}❌ Puerto 4000 ya está en uso${NC}"
    echo "Ejecuta: lsof -ti:4000 | xargs kill -9"
    exit 1
fi

# Crear archivo temporal para capturar PIDs
TEMP_DIR=$(mktemp -d)
trap "rm -rf $TEMP_DIR" EXIT

echo -e "${GREEN}🚀 Iniciando servidores...${NC}"
echo ""

# Iniciar aplicación vulnerable
echo -e "${YELLOW}▶ Iniciando aplicación vulnerable (puerto 3000)...${NC}"
cd vulnerable-app
node server.js > "$TEMP_DIR/vulnerable.log" 2>&1 &
VULNERABLE_PID=$!
echo $VULNERABLE_PID > "$TEMP_DIR/vulnerable.pid"
cd ..
sleep 2

# Iniciar servidor atacante
echo -e "${YELLOW}▶ Iniciando servidor atacante (puerto 4000)...${NC}"
cd attacker-server
node server.js > "$TEMP_DIR/attacker.log" 2>&1 &
ATTACKER_PID=$!
echo $ATTACKER_PID > "$TEMP_DIR/attacker.pid"
cd ..
sleep 2

echo ""
echo -e "${GREEN}Laboratory started successfully${NC}"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "${GREEN}VULNERABLE APPLICATION:${NC}"
echo "   http://localhost:3000"
echo ""
echo -e "${RED}ATTACKER SERVER:${NC}"
echo "   Control panel: http://localhost:4000/panel.html"
echo "   Instructions:  http://localhost:4000/instructions.html"
echo "   Malicious page: http://localhost:4000/malicious.html"
echo ""
echo -e "${YELLOW}CREDENTIALS:${NC}"
echo "   admin:admin123"
echo "   usuario:pass123"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo -e "${YELLOW}Press Ctrl+C to stop the laboratory${NC}"
echo ""

# Guardar PIDs en archivo
cat > ".lab-pids" << EOF
$VULNERABLE_PID
$ATTACKER_PID
EOF

# Función para detener los servidores
cleanup() {
    echo ""
    echo -e "${YELLOW}⏹  Deteniendo laboratorio...${NC}"
    
    if [ -f ".lab-pids" ]; then
        while read pid; do
            if ps -p $pid > /dev/null 2>&1; then
                kill $pid 2>/dev/null
            fi
        done < ".lab-pids"
        rm ".lab-pids"
    fi
    
    echo -e "${GREEN}✅ Laboratorio detenido${NC}"
    exit 0
}

# Capturar Ctrl+C
trap cleanup INT TERM

# Mantener el script corriendo
echo "Logs en vivo (Ctrl+C para detener):"
echo ""
tail -f "$TEMP_DIR/vulnerable.log" "$TEMP_DIR/attacker.log" 2>/dev/null

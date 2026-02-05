#!/bin/bash
echo "🚀 Deploy Tibia Calculators"
echo ""

# Parar container anterior se existir
echo "🛑 Parando container anterior..."
docker stop tibia-calculators 2>/dev/null || true
docker rm tibia-calculators 2>/dev/null || true
echo "✅ Container anterior removido"
echo ""

# Build da imagem
echo "🏗️  Buildando imagem Docker..."
docker build -t tibia-calculators .
echo "✅ Imagem criada"
echo ""

# Rodar container
echo "🚀 Iniciando container..."
docker run -d \
  --name tibia-calculators \
  -p 80:80 \
  --restart unless-stopped \
  tibia-calculators
echo "✅ Container iniciado"
echo ""

echo "✨ Deploy concluído!"
echo "🌐 Acesse: http://SEU_IP"

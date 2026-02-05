#!/bin/bash
echo "🚀 Deploy Tibia Calculators com Nginx (Porta 4200)"
echo ""

# Instalar Nginx se não tiver
if ! command -v nginx &> /dev/null; then
    echo "📦 Instalando Nginx..."
    apt update -qq
    apt install nginx -y
    echo "✅ Nginx instalado"
else
    echo "✅ Nginx já instalado"
fi
echo ""

# Criar diretório para a aplicação
echo "📁 Criando diretório..."
mkdir -p /var/www/tibia-calculators
echo "✅ Diretório criado"
echo ""

# Copiar arquivos do build
echo "📋 Copiando arquivos..."
cp -r dist/* /var/www/tibia-calculators/
echo "✅ Arquivos copiados"
echo ""

# Criar configuração do Nginx para porta 4200
echo "⚙️  Configurando Nginx..."
cat > /etc/nginx/sites-available/tibia-calculators << 'EOF'
server {
    listen 4200;
    server_name _;
    root /var/www/tibia-calculators;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/javascript application/json;
}
EOF

# Ativar site
ln -sf /etc/nginx/sites-available/tibia-calculators /etc/nginx/sites-enabled/tibia-calculators

# Testar configuração
nginx -t

# Reiniciar Nginx
systemctl restart nginx
echo "✅ Nginx configurado e reiniciado"
echo ""

echo "✨ Deploy concluído!"
echo "🌐 Acesse: http://165.227.62.22:4200"
echo ""
echo "💡 Comandos úteis:"
echo "   - Ver status: systemctl status nginx"
echo "   - Reiniciar: systemctl restart nginx"
echo "   - Ver logs: tail -f /var/log/nginx/error.log"

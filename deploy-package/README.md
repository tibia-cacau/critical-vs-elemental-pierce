# 📦 Pacote de Deploy - Tibia Calculators

Este pacote contém tudo necessário para fazer deploy do projeto.

## 📁 Conteúdo

- `dist/` - Build de produção do Angular
- `nginx.conf` - Configuração do Nginx
- `Dockerfile` - Configuração Docker
- `deploy.sh` - Script automatizado de deploy

## 🚀 Como fazer deploy

### Método 1: Com Docker (Recomendado)

1. **Copie este pacote para o servidor:**
   ```bash
   scp -r deploy-package root@SEU_IP:/root/
   ```

2. **Conecte no servidor:**
   ```bash
   ssh root@SEU_IP
   ```

3. **Execute o deploy:**
   ```bash
   cd /root/deploy-package
   chmod +x deploy.sh
   ./deploy.sh
   ```

Pronto! Acesse http://SEU_IP

---

### Método 2: Apenas Nginx (sem Docker)

1. **Instale o Nginx no servidor:**
   ```bash
   apt update
   apt install nginx -y
   ```

2. **Copie os arquivos:**
   ```bash
   # Copiar build
   scp -r deploy-package/dist/* root@SEU_IP:/var/www/html/

   # Copiar configuração nginx
   scp deploy-package/nginx.conf root@SEU_IP:/etc/nginx/sites-available/calculators
   ```

3. **Configure o Nginx:**
   ```bash
   ssh root@SEU_IP
   ln -s /etc/nginx/sites-available/calculators /etc/nginx/sites-enabled/
   rm /etc/nginx/sites-enabled/default
   nginx -t
   systemctl restart nginx
   ```

---

## ⚙️ Requisitos do Servidor

### Para Docker:
- Ubuntu 20.04+ ou Debian 11+
- Docker instalado
- Porta 80 liberada

### Para Nginx:
- Ubuntu 20.04+ ou Debian 11+
- Nginx instalado
- Porta 80 liberada

---

## 🔧 Comandos úteis

```bash
# Ver logs do container
docker logs -f tibia-calculators

# Reiniciar container
docker restart tibia-calculators

# Parar container
docker stop tibia-calculators

# Ver status do Nginx
systemctl status nginx

# Reiniciar Nginx
systemctl restart nginx
```

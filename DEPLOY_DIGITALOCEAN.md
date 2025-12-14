# 🚀 Deploy do Calculators no DigitalOcean

Este guia mostra como fazer deploy do projeto **calculators** (Exercise Weapons) no DigitalOcean.

## 📋 Opções de Deploy

### Opção 1: DigitalOcean App Platform (Recomendado)

A forma mais simples e gerenciada pelo DigitalOcean.

#### Passos:

1. **Acesse o DigitalOcean App Platform**
   - Faça login em https://cloud.digitalocean.com/
   - Vá em "Apps" no menu lateral
   - Clique em "Create App"

2. **Conecte seu repositório**
   - Selecione GitHub/GitLab/Bitbucket
   - Autorize o DigitalOcean a acessar seu repositório
   - Selecione este repositório: `tibia-cacau`
   - Escolha a branch: `main` (ou a que você usa)

3. **Configure o Build**
   - **Type**: Static Site
   - **Build Command**: `npm run build:calculators`
   - **Output Directory**: `dist/calculators`
   - **HTTP Port**: 80

4. **Configure as variáveis de ambiente** (se necessário)
   ```
   NODE_ENV=production
   ```

5. **Escolha o plano**
   - Para site estático: **Starter ($0/mês)** ou **Basic ($5/mês)**
   - O plano Starter é gratuito para sites estáticos!

6. **Deploy!**
   - Clique em "Create Resources"
   - O DigitalOcean fará deploy automaticamente
   - Você receberá uma URL tipo: `https://calculators-xxxx.ondigitalocean.app`

#### Deploy Automático

O App Platform pode fazer deploy automático sempre que você der push na branch configurada.

---

### Opção 2: DigitalOcean Droplet + Docker

Para mais controle sobre a infraestrutura.

#### 1. Criar um Droplet

```bash
# Na interface do DigitalOcean:
# - Create > Droplets
# - Escolha Ubuntu 22.04
# - Plano básico: $6/mês (1GB RAM)
# - Escolha uma região (ex: New York)
```

#### 2. Conectar via SSH

```bash
ssh root@SEU_IP_DO_DROPLET
```

#### 3. Instalar Docker

```bash
# Atualizar sistema
apt update && apt upgrade -y

# Instalar Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# Instalar Docker Compose
apt install docker-compose -y
```

#### 4. Fazer Deploy com Docker

```bash
# Clonar o repositório
git clone https://github.com/SEU_USUARIO/tibia-cacau.git
cd tibia-cacau

# Buildar a imagem Docker
docker build -f Dockerfile.calculators -t tibia-calculators .

# Rodar o container
docker run -d \
  --name tibia-calculators \
  -p 80:80 \
  --restart unless-stopped \
  tibia-calculators
```

#### 5. Configurar domínio (opcional)

Se você tem um domínio, configure um registro A apontando para o IP do Droplet.

---

### Opção 3: Static Hosting com Spaces + CDN

Para máxima performance e custo baixo.

#### 1. Criar um Space

```bash
# Na interface do DigitalOcean:
# - Manage > Spaces
# - Create Space
# - Escolha uma região
# - Nome: tibia-calculators
```

#### 2. Build local

```bash
npm run build:calculators
```

#### 3. Upload manual

Use a interface web do Spaces ou o CLI:

```bash
# Instalar s3cmd
apt install s3cmd

# Configurar
s3cmd --configure

# Upload
s3cmd sync dist/calculators/ s3://tibia-calculators/
```

#### 4. Habilitar CDN

- No painel do Space, habilite CDN
- Configure para servir `index.html` como fallback

---

## 🔧 Configurações Adicionais

### Custom Domain

1. No App Platform ou Droplet, vá em Settings > Domains
2. Adicione seu domínio
3. Configure os DNS records conforme instruções

### HTTPS

- **App Platform**: HTTPS automático com Let's Encrypt
- **Droplet**: Instale Certbot

```bash
apt install certbot python3-certbot-nginx
certbot --nginx -d seudominio.com
```

### Monitoramento

Configure alertas no DigitalOcean:
- Monitoring > Create Alert Policy
- CPU, RAM, Disk usage

---

## 💰 Custos Estimados

| Opção | Custo/mês | Recursos |
|-------|-----------|----------|
| App Platform (Starter) | $0 | 3 sites estáticos, 100GB bandwidth |
| App Platform (Basic) | $5 | Builds ilimitados, 1GB RAM |
| Droplet Básico | $6 | 1 vCPU, 1GB RAM, 25GB SSD |
| Spaces + CDN | $5 | 250GB storage, 1TB transfer |

---

## 🎯 Recomendação

Para o projeto **calculators** (site Angular estático):

👉 **Use App Platform (Starter - Gratuito)**

Vantagens:
- ✅ Totalmente gerenciado
- ✅ HTTPS automático
- ✅ Deploy automático no git push
- ✅ Escalável automaticamente
- ✅ **GRÁTIS!**

---

## 🔗 Links Úteis

- [DigitalOcean App Platform](https://www.digitalocean.com/products/app-platform)
- [Documentação App Platform](https://docs.digitalocean.com/products/app-platform/)
- [Pricing](https://www.digitalocean.com/pricing/app-platform)
- [Deploy Angular Tutorial](https://docs.digitalocean.com/products/app-platform/how-to/deploy-angular-app/)

---

## 📝 Notas

- O arquivo `.do/app.yaml` já está configurado para deploy direto
- O `Dockerfile.calculators` está pronto para uso com Docker
- O `nginx.conf` otimiza o servidor para aplicações Angular
- Certifique-se de ter a configuração de produção no `angular.json`

# CRM Médico - Sistema de Gestão de Marketing para Médicos

Sistema pessoal para organizar marketing focado em médicos, com histórico de contatos, tarefas, funil de vendas e muito mais.

## 🚀 Deploy no Vercel

### Pré-requisitos
- Conta no [Vercel](https://vercel.com)
- Git instalado
- Projeto no GitHub/GitLab/Bitbucket (opcional, mas recomendado)

### Opção 1: Deploy via GitHub (Recomendado)

1. **Criar repositório no GitHub:**
   ```bash
   cd meu-crm-medico
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/meu-crm-medico.git
   git push -u origin main
   ```

2. **Conectar no Vercel:**
   - Acesse [vercel.com](https://vercel.com)
   - Clique em "Add New Project"
   - Importe o repositório do GitHub
   - O Vercel detectará automaticamente as configurações
   - Clique em "Deploy"

### Opção 2: Deploy via CLI

1. **Instalar Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Fazer login:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   cd meu-crm-medico
   vercel
   ```

4. **Para produção:**
   ```bash
   vercel --prod
   ```

## 📦 Como Funciona o Salvamento

### ⚠️ IMPORTANTE: Limitações do localStorage

Quando você faz deploy no Vercel, os dados são salvos no **localStorage do navegador** de cada usuário. Isso significa:

✅ **Funciona:**
- Cada pessoa que acessar terá seus próprios dados
- Os dados persistem entre sessões no mesmo navegador
- Funciona offline (depois do primeiro carregamento)

❌ **Limitações:**
- Dados não são compartilhados entre dispositivos
- Se limpar o cache do navegador, perde os dados
- Cada navegador/dispositivo tem dados separados

### 💾 Solução: Sistema de Backup

O sistema já tem um **sistema de backup integrado**:
- Clique no botão "💾 Backup" no menu
- Exporte seus dados regularmente
- Guarde o arquivo JSON em local seguro (Google Drive, Dropbox, etc.)

## 🔧 Configuração

O projeto já está configurado com:
- ✅ `vercel.json` para roteamento SPA
- ✅ Build otimizado com Vite
- ✅ React Router configurado

## 📝 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview

# Lint
npm run lint
```

## 🎯 Funcionalidades

- ✅ Gestão completa de médicos
- ✅ Histórico de contatos
- ✅ Sistema de tarefas e lembretes
- ✅ Funil de vendas visual
- ✅ Tags e categorização
- ✅ Dashboard com métricas
- ✅ Sistema de backup/restore
- ✅ Notificações toast
- ✅ Links diretos para WhatsApp/Email

## 🔐 Privacidade

Todos os dados ficam armazenados localmente no navegador. Nenhum dado é enviado para servidores externos (exceto o deploy estático no Vercel).

## 📱 Acesso

Após o deploy, você terá uma URL como:
- `https://meu-crm-medico.vercel.app`

Compartilhe apenas com pessoas que você confia, pois cada um terá acesso à aplicação (mas dados separados por navegador).

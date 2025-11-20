# 🗄️ Configuração do Supabase - Salvar Dados no Servidor

Este guia vai te ajudar a configurar o Supabase para que seus dados sejam salvos no servidor e você possa acessá-los de qualquer dispositivo!

## 📋 O que é Supabase?

Supabase é um serviço gratuito (com plano generoso) que funciona como um banco de dados na nuvem. É como ter um servidor próprio, mas sem precisar configurar nada complexo.

## 🚀 Passo a Passo

### 1️⃣ Criar Conta no Supabase

1. Acesse [supabase.com](https://supabase.com)
2. Clique em **"Start your project"** ou **"Sign Up"**
3. Faça login com GitHub (mais fácil) ou email
4. É **100% gratuito** para começar!

### 2️⃣ Criar um Novo Projeto

1. Clique em **"New Project"**
2. Preencha:
   - **Name**: `meu-crm-medico` (ou qualquer nome)
   - **Database Password**: Crie uma senha forte (anote ela!)
   - **Region**: Escolha a mais próxima (ex: `South America`)
3. Clique em **"Create new project"**
4. Aguarde 2-3 minutos enquanto o projeto é criado

### 3️⃣ Criar as Tabelas no Banco de Dados

1. No menu lateral, clique em **"SQL Editor"**
2. Clique em **"New query"**
3. Cole o código abaixo e clique em **"Run"**:

```sql
-- Tabela de médicos
CREATE TABLE IF NOT EXISTS doctors (
  id BIGINT PRIMARY KEY,
  name TEXT,
  specialty TEXT,
  phone TEXT,
  email TEXT,
  website TEXT,
  social TEXT,
  notes TEXT,
  status TEXT DEFAULT 'lead',
  last_contact TEXT,
  tags JSONB DEFAULT '[]',
  image TEXT,
  contacts JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de tarefas
CREATE TABLE IF NOT EXISTS tasks (
  id BIGINT PRIMARY KEY,
  doctor_id BIGINT,
  title TEXT,
  description TEXT,
  completed BOOLEAN DEFAULT false,
  due_date TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

-- Habilitar Row Level Security (RLS) - mas permitir tudo para simplificar
ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

-- Políticas para permitir tudo (para uso pessoal)
CREATE POLICY "Allow all on doctors" ON doctors FOR ALL USING (true);
CREATE POLICY "Allow all on tasks" ON tasks FOR ALL USING (true);
```

4. Você deve ver uma mensagem de sucesso ✅

### 4️⃣ Pegar as Chaves da API

1. No menu lateral, clique em **"Project Settings"** (ícone de engrenagem)
2. Clique em **"API"** no menu
3. Você verá:
   - **Project URL** (algo como: `https://xxxxx.supabase.co`)
   - **anon public key** (uma chave longa)

### 5️⃣ Configurar no Projeto

1. Na pasta do projeto, crie um arquivo `.env` na raiz:

```bash
cd meu-crm-medico
touch .env
```

2. Abra o arquivo `.env` e adicione:

```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anon-aqui
```

**Substitua:**
- `https://xxxxx.supabase.co` pela sua **Project URL**
- `sua-chave-anon-aqui` pela sua **anon public key**

3. Salve o arquivo

### 6️⃣ Instalar Dependências e Testar

```bash
# Instalar o Supabase
npm install

# Rodar o projeto
npm run dev
```

### 7️⃣ Verificar se Funcionou

1. Abra o site no navegador
2. Adicione um médico de teste
3. Acesse o Supabase → **"Table Editor"** → **"doctors"**
4. Você deve ver o médico que acabou de adicionar! 🎉

## ✅ Pronto!

Agora seus dados estão sendo salvos no servidor! Você pode:
- ✅ Acessar de qualquer dispositivo
- ✅ Dados sincronizados automaticamente
- ✅ Não perde dados se limpar o cache
- ✅ Backup automático no servidor

## 🔒 Segurança

O Supabase usa **Row Level Security (RLS)**. Como configuramos para permitir tudo, qualquer pessoa com a URL pode acessar seus dados. Para uso pessoal está ok, mas se quiser mais segurança, você pode adicionar autenticação depois.

## 📱 Acessar de Outros Dispositivos

1. Faça deploy no Vercel (como já configurado)
2. Acesse a URL do seu site de qualquer dispositivo
3. Os dados estarão sincronizados! ✨

## 🆘 Problemas?

### Erro ao conectar
- Verifique se as chaves no `.env` estão corretas
- Certifique-se de que o arquivo `.env` está na raiz do projeto
- Reinicie o servidor (`npm run dev`)

### Dados não aparecem
- Verifique se as tabelas foram criadas corretamente
- Veja se há erros no console do navegador (F12)
- Verifique o SQL Editor no Supabase

### Limite do plano gratuito
- O plano gratuito do Supabase é muito generoso
- 500MB de banco de dados
- 2GB de transferência por mês
- Mais que suficiente para uso pessoal!

## 💡 Dica

Se não configurar o Supabase, o sistema continua funcionando normalmente com localStorage. É opcional, mas recomendado para ter dados no servidor!


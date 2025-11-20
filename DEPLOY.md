# 🚀 Guia Rápido de Deploy no Vercel

## Passo a Passo Simplificado

### 1️⃣ Preparar o Projeto

Certifique-se de que está na pasta do projeto:
```bash
cd meu-crm-medico
```

### 2️⃣ Criar Repositório no GitHub (Opcional mas Recomendado)

```bash
# Se ainda não tem git inicializado
git init
git add .
git commit -m "Initial commit"

# Criar repositório no GitHub primeiro, depois:
git remote add origin https://github.com/SEU_USUARIO/meu-crm-medico.git
git branch -M main
git push -u origin main
```

### 3️⃣ Deploy no Vercel

#### Opção A: Via Site (Mais Fácil)
1. Acesse [vercel.com](https://vercel.com) e faça login
2. Clique em **"Add New Project"**
3. Se conectou GitHub: escolha o repositório
4. Se não: arraste a pasta `meu-crm-medico` ou use o CLI
5. Clique em **"Deploy"**
6. Pronto! 🎉

#### Opção B: Via CLI
```bash
# Instalar Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Para produção
vercel --prod
```

## ⚠️ IMPORTANTE: Sobre o Salvamento

### Como Funciona:
- ✅ Os dados são salvos no **localStorage do navegador**
- ✅ Funciona perfeitamente no Vercel
- ✅ Cada navegador/dispositivo tem seus próprios dados

### Limitações:
- ❌ Dados não sincronizam entre dispositivos automaticamente
- ❌ Se limpar cache do navegador, perde os dados
- ❌ Cada pessoa que acessar terá dados separados

### Solução: Use o Sistema de Backup!
1. Clique no botão **"💾 Backup"** no menu
2. Exporte regularmente seus dados
3. Guarde o arquivo JSON em local seguro (Google Drive, etc.)
4. Importe quando precisar restaurar

## 🔄 Atualizações Futuras

Para atualizar o site após fazer mudanças:
```bash
git add .
git commit -m "Atualização"
git push
```

O Vercel atualiza automaticamente! ✨

## 📱 Acessar

Após o deploy, você terá uma URL como:
- `https://meu-crm-medico.vercel.app`
- Ou um domínio personalizado se configurar

## 💡 Dica

Para ter dados sincronizados entre dispositivos, você precisaria de um backend (Firebase, Supabase, etc.). Mas para uso pessoal, o localStorage + backup funciona perfeitamente!

---

# 🌐 Tutorial: Salvando dados “no site” com um backend (Supabase)

Você comentou que nunca fez backend. A ideia abaixo é a rota mais simples possível para guardar os dados numa base online. Vamos usar o **Supabase** porque ele já entrega banco + APIs prontas e tem plano gratuito.

### Visão geral
1. Criar conta no Supabase (gratuito).
2. Criar um projeto + banco Postgres.
3. Criar tabelas (médicos, contatos, tarefas).
4. Pegar as chaves de acesso.
5. Instalar o SDK do Supabase no projeto React.
6. Ajustar os hooks para carregar/salvar dados via Supabase em vez do localStorage.

### Passo a passo detalhado

#### 1. Criar conta e projeto
1. Acesse [https://supabase.com](https://supabase.com) e crie uma conta.
2. Clique em **New Project**.
3. Dê um nome (ex.: `crm-medico`), escolha a região mais próxima.
4. Defina uma senha (guarde, é a senha do banco Postgres).

#### 2. Criar tabelas
No painel do Supabase:
1. Vá em **SQL Editor**.
2. Cole o script abaixo e clique em “Run”:

```sql
create table doctors (
  id bigint generated always as identity primary key,
  name text not null,
  specialty text,
  phone text,
  email text,
  website text,
  social text,
  notes text,
  status text default 'lead',
  last_contact timestamptz,
  tags text[],
  image text,
  created_at timestamptz default now()
);

create table contacts (
  id bigint generated always as identity primary key,
  doctor_id bigint references doctors(id) on delete cascade,
  type text,
  date timestamptz default now(),
  notes text,
  next_action text,
  next_action_date timestamptz,
  new_status text
);

create table tasks (
  id bigint generated always as identity primary key,
  doctor_id bigint references doctors(id) on delete cascade,
  title text not null,
  description text,
  due_date timestamptz,
  completed boolean default false,
  created_at timestamptz default now(),
  completed_at timestamptz
);
```

#### 3. Pegar chaves de API
1. No menu lateral, vá em **Settings → API**.
2. Copie:
   - `Project URL` (ex.: `https://xyzcompany.supabase.co`)
   - `anon public key`
3. Nunca exponha a `service_role key` no frontend.

#### 4. Configurar variáveis no projeto
Crie um arquivo `meu-crm-medico/.env` (não versionado) com:
```
VITE_SUPABASE_URL=https://SEU_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=SUACHAVEANON
```

> No Vercel: em **Project Settings → Environment Variables**, adicione as mesmas chaves (`VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`) com os valores acima. Faça um redeploy.

#### 5. Instalar o SDK do Supabase
```bash
cd meu-crm-medico
npm install @supabase/supabase-js
```

Crie `src/lib/supabaseClient.js`:
```js
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseKey)
```

#### 6. Adaptar o hook `useDoctors`
Ideia geral (pseudo‑passos):
1. Ao montar o hook, buscar médicos do Supabase:
   ```js
   const { data } = await supabase.from('doctors').select('*').order('created_at', { ascending: false })
   setDoctors(data)
   ```
2. No `addDoctor`, em vez de `localStorage`, chamar:
   ```js
   const { data, error } = await supabase.from('doctors').insert(doctor).select().single()
   ```
   e então atualizar o estado local (`setDoctors`).
3. Repetir a lógica para `updateDoctor`, `deleteDoctor`, `addContact`, `addTask`, etc., usando as tabelas correspondentes.
4. Manter `setDoctors`/`setTasks` apenas como cache local para evitar refetch o tempo todo.
5. Adicionar estados de loading/erro (ex.: `const [loading, setLoading] = useState(true);`) e mostrar “Carregando...” até terminar.

#### 7. Testar localmente
1. Rode `npm run dev`.
2. Ao abrir o app, os dados devem vir vazios (porque o banco está vazio).
3. Cadastre novos médicos → confirme no painel do Supabase (tabela `doctors`).

#### 8. Deploy com backend
1. Gere o build normal (`vercel` ou `npm run build`).
2. Certifique-se de que as variáveis de ambiente estão configuradas no Vercel.
3. Após o deploy, os dados ficarão no banco e você poderá acessar de qualquer lugar.

### FAQ rápido
- **“E se eu errar o schema?”** → No Supabase você pode editar as tabelas depois (adicionar colunas, etc.).
- **“Preciso criar um backend próprio?”** → Não. O Supabase já expõe uma API REST segura.
- **“Preciso de login?”** → Para uso pessoal, não. Mas se quiser proteger, ative o Auth do Supabase e exija login antes de exibir os dados.
- **“Consigo importar meus dados atuais?”** → Sim. Exporte pelo botão Backup, abra o JSON e insira manualmente no Supabase (ou escreva um script para fazer isso).

Pronto! Com esses passos, você passa a ter um banco online e pode acessar seu CRM de qualquer dispositivo. Se quiser ajuda para implementar cada passo no código, é só pedir. 💪


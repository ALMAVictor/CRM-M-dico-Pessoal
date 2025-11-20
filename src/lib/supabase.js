import { createClient } from '@supabase/supabase-js';

// Configuração do Supabase
// Você vai pegar essas informações no dashboard do Supabase
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Cria o cliente Supabase
export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Verifica se está configurado
export const isSupabaseConfigured = !!supabase;


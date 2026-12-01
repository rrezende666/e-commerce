// ============================================================================
// KAMILLA · configuração do frontend
//
// A anon/publishable key é PÚBLICA por design (vai no navegador). A segurança
// fica nas políticas de RLS do Supabase. NUNCA coloque a service_role key aqui.
//
// Enquanto a URL e a chave estiverem vazias, a loja roda em modo demonstração
// (somente leitura) usando public/store/demo-data.js.
// ============================================================================

// Permite sobrescrever em testes/console sem editar este arquivo:
//   window.KAMILLA_CONFIG = { url: '...', key: '...' }
// ou, para desenvolvimento local:
//   localStorage.setItem('kamilla_config_override', '{"url":"...","key":"..."}')
const runtime = { ...((typeof globalThis !== 'undefined' && globalThis.KAMILLA_CONFIG) || {}) };
try {
  const raw = globalThis.localStorage?.getItem('kamilla_config_override');
  if (raw) Object.assign(runtime, JSON.parse(raw));
} catch {
  /* localStorage indisponível ou JSON inválido */
}

// === CONFIGURAÇÃO REAL DO SUPABASE ===
// Estes valores são lidos do config.js no build estático.
// A anon key (publishable key) é pública por design — o navegador usa ela para
// todas as requisições REST/RPC ao Supabase. A segurança fica nas políticas RLS.
// === FIM DA CONFIGURAÇÃO REAL DO SUPABASE ===

export const SUPABASE_URL = 'https://cioenxvjlqfmmuyzglk.supabase.co';
export const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNpb2VueHZqeWxxZm1tdXl6Z2xrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYxNDM4NzgsImV4cCI6MjExMTcxOTg3OH0.JfcmD_UXz0DcEXEb7aJ7GVKAkNQOL7pn6Hr1e91U5c8';

export const STORE = {
  name: 'KAMILLA',
  tagline: 'Smartphones & Tecnologia',
  email: 'contato@kamilla.com.br',
  whatsapp: '',
  adminEmail: 'zmove.digital@gmail.com',
  freeShippingFrom: 29900, // R$ 299,00
  shippingCents: 2990, // R$ 29,90
  pixDiscount: 0.05,
  maxInstallments: 12,
};

// Conta compartilhada para visitantes explorarem o painel na versão de
// demonstração. Crie este usuário no Supabase (Authentication → Users) e
// cadastre o e-mail na tabela public.admins. Deixe vazio para não exibir.
// IMPORTANTE: use esta conta apenas em um projeto de demonstração.
export const DEMO_ADMIN = {
  email: 'demo@kamilla.com.br',
  password: 'KamillaDemo2026!',
};

export const isDemo = !SUPABASE_URL || !SUPABASE_ANON_KEY;

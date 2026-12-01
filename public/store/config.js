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

// Preencha com a URL e a publishable/anon key do SEU projeto Supabase.
// A publishable key é pública por design.
// Use `??` para que um override explícito com string vazia force o modo demo.
export const SUPABASE_URL = runtime.url ?? '';
export const SUPABASE_ANON_KEY = runtime.key ?? '';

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

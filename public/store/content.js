// ============================================================================
// KAMILLA · conteúdo editável do site
//
// Os textos padrão abaixo reproduzem exatamente a loja original. Quando o
// Supabase está conectado, o painel (#/admin/conteudo) grava as alterações na
// tabela public.site_settings e a loja passa a usar o conteúdo salvo.
//
// O merge é profundo: campos novos que ainda não existem no banco continuam
// usando o padrão, então atualizar o site nunca "quebra" o que já foi salvo.
// ============================================================================

import { getSiteContent } from './api.js';
import { isDemo } from './config.js';

export const DEFAULT_CONTENT = {
  brand: {
    name: 'KAMILLA',
    tagline: 'tech store',
  },
  announcement: {
    items: [
      '🚚 Frete grátis acima de R$ 299',
      '💳 Até 12x sem juros',
      '🔒 Compra 100% segura',
      '↩️ Troca em até 7 dias',
      '⚡ Envio em até 24h',
    ],
  },
  hero: {
    eyebrow: 'Oferta relâmpago · termina hoje',
    title: 'O celular dos seus sonhos',
    highlight: 'com preço de hoje.',
    lede:
      'iPhone, Galaxy, Motorola, Xiaomi e mais — <strong>novos, lacrados e com garantia</strong>. Parcele em <strong>12x sem juros</strong>, pague no Pix com <strong>5% OFF</strong> e receba em até 24h.',
    primaryLabel: 'Quero meu celular agora →',
    primaryHref: '#/loja',
    secondaryLabel: 'Ver iPhones',
    secondaryHref: '#/loja?categoria=Apple',
    socialStrong: '+12.400 clientes felizes',
    socialText: '4,9/5 em avaliações reais',
    points: ['Frete grátis acima de R$ 299', 'Envio em até 24h', 'Garantia de 12 meses'],
  },
  trust: [
    ['🚚', 'Frete grátis', 'Acima de R$ 299 para todo o Brasil'],
    ['💳', '12x sem juros', 'No cartão, com parcelas que cabem no bolso'],
    ['🛡️', '12 meses de garantia', 'Produto novo, lacrado e com nota fiscal'],
    ['↩️', 'Troca em 7 dias', 'Comprou e não era pra você? A gente resolve'],
  ].map(([icon, title, text]) => ({ icon, title, text })),
  featured: {
    kicker: 'Os mais desejados',
    title: 'Celulares que todo mundo quer',
    text: 'Seleção de best-sellers com o melhor custo-benefício do Brasil.',
  },
  categories: {
    kicker: 'Escolha pela marca',
    title: 'Qual é a sua vibe?',
  },
  promo: {
    badge: '⚡ Só hoje',
    title: 'Leve o celular novo pagando menos.',
    text:
      'Use o cupom <strong>KAMILLA5</strong> e ganhe <strong>5% OFF no Pix</strong>. Estoque limitado — quando acaba, acabou.',
  },
  values: {
    kicker: 'Por que KAMILLA',
    title: 'Comprar aqui é diferente',
    items: [
      ['🔒', 'Compra 100% segura', 'Seus dados protegidos do início ao fim. Pagamento processado com criptografia.'],
      ['⚡', 'Envio em até 24h', 'Pedido confirmado, celular a caminho. Acompanhe tudo pelo e-mail.'],
      ['💬', 'Atendimento humano', 'Nada de robô sem saída. Fale com gente de verdade de segunda a sexta.'],
      ['✅', 'Só produto original', 'Aparelhos novos, lacrados, com garantia oficial e nota fiscal.'],
    ].map(([icon, title, text]) => ({ icon, title, text })),
  },
  reviews: {
    kicker: 'Quem comprou, recomenda',
    title: 'Histórias que dão vontade de trocar de celular',
    text: 'Mais de 12 mil clientes já receberam em casa. Veja o que eles dizem.',
    items: [
      {
        name: 'Mariana S.',
        city: 'São Paulo, SP',
        text: 'Comprei o iPhone 16 e chegou em 1 dia. Lacrado, com nota e ainda ganhei frete grátis. Atendimento impecável!',
      },
      {
        name: 'Rafael M.',
        city: 'Belo Horizonte, MG',
        text: 'Estava em dúvida entre dois modelos e me ajudaram de verdade pelo WhatsApp. O Galaxy S24 Ultra é surreal.',
      },
      {
        name: 'Camila R.',
        city: 'Curitiba, PR',
        text: 'Parcelamento sem juros e o Pix com desconto fez diferença. Já é a segunda compra na KAMILLA.',
      },
    ],
  },
  faq: {
    kicker: 'Dúvidas frequentes',
    title: 'Tudo o que você precisa saber',
    items: [
      {
        q: 'Os celulares são novos e originais?',
        a: 'Sim. Todos os aparelhos são novos, lacrados, com nota fiscal e garantia oficial de 12 meses.',
      },
      {
        q: 'Em quanto tempo meu pedido chega?',
        a: 'Enviamos em até 24h úteis após a confirmação do pagamento. O prazo de transporte varia de 2 a 7 dias úteis, conforme a sua região.',
      },
      {
        q: 'Posso parcelar sem juros?',
        a: 'Sim, em até 12x sem juros no cartão de crédito. No Pix você ainda garante 5% de desconto.',
      },
      {
        q: 'E se eu precisar trocar?',
        a: 'Você tem 7 dias corridos após o recebimento para solicitar troca ou devolução, com o produto na embalagem original.',
      },
      {
        q: 'O frete é grátis?',
        a: 'Para compras acima de R$ 299, o frete é grátis para todo o Brasil. Abaixo disso, cobramos R$ 29,90.',
      },
    ],
  },
  footer: {
    about:
      'Smartphones das melhores marcas, com preço justo, parcelamento sem juros e atendimento de verdade. A KAMILLA leva tecnologia até você.',
    email: 'contato@kamilla.com.br',
    supportText: 'Atendimento de segunda a sexta, das 9h às 18h.',
  },
};

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function mergeDeep(base, override) {
  if (Array.isArray(base)) {
    return Array.isArray(override) ? override : base;
  }
  if (!isPlainObject(base)) {
    return override === undefined || override === null ? base : override;
  }
  const result = { ...base };
  if (isPlainObject(override)) {
    for (const [key, value] of Object.entries(override)) {
      result[key] = key in base ? mergeDeep(base[key], value) : value;
    }
  }
  return result;
}

export function mergeContent(remote) {
  return mergeDeep(structuredClone(DEFAULT_CONTENT), remote || {});
}

let cached = null;
let pending = null;

export async function loadContent({ force = false } = {}) {
  if (cached && !force) return cached;
  if (pending && !force) return pending;

  pending = (async () => {
    let remote = null;
    if (!isDemo) {
      try {
        remote = await getSiteContent();
      } catch {
        // Se a tabela ainda não existir (Supabase antigo), a loja continua
        // funcionando com os textos padrão.
        remote = null;
      }
    }
    cached = mergeContent(remote);
    return cached;
  })();

  try {
    return await pending;
  } finally {
    pending = null;
  }
}

export function currentContent() {
  return cached || DEFAULT_CONTENT;
}

export function setCachedContent(next) {
  cached = mergeContent(next);
  return cached;
}

export function linesToArray(value) {
  return String(value || '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

// ============================================================================
// KAMILLA · build para a Vercel (e qualquer hospedagem estática)
//
//   node scripts/build-vercel.js
//   npm run build
//
// Gera dist/vercel/ somente com os arquivos que a SPA precisa. A Vercel usa
// a pasta como outputDirectory (veja vercel.json). Nada de Node/PHP em
// produção: o backend é o Supabase, acessado pelo navegador.
// ============================================================================
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'dist', 'vercel');

function copy(source, destination = source) {
  const from = join(ROOT, source);
  if (!existsSync(from)) throw new Error(`Arquivo não encontrado: ${source}`);
  cpSync(from, join(OUT, destination), { recursive: true });
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

// Shell da SPA e página de apresentação.
copy('index.html');
copy('apresentacao.html');

// CSS, logo, favicon, imagens e módulos JavaScript da loja.
copy('public');

// O public/app.js pertence ao app SSR legado e não é usado pela SPA.
rmSync(join(OUT, 'public', 'app.js'), { force: true });
rmSync(join(OUT, 'public', 'images', '.gitkeep'), { force: true });

writeFileSync(join(OUT, 'robots.txt'), ['User-agent: *', 'Allow: /', ''].join('\n'), 'utf8');

console.log(`Build estático pronto em ${OUT}`);

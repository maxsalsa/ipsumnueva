import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import nextConfig from '../next.config.mjs';
import {
  EXPORT_SCHEMA_COLUMNS,
  buildSoftwareApplicationJsonLd,
  computeSha256Hex,
  encodeCsvField,
  generateExecutiveSummaryPdf,
  sanitizeCsvCell,
  serializeSafeCsv,
} from '../lib/safeExport.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');

test('next.config.mjs preserves existing options and exports non-breaking OWASP + Vary: Accept headers', async () => {
  assert.equal(nextConfig.output, undefined, 'output: "export" is not set, so async headers() is fully supported');
  assert.equal(nextConfig.typescript?.ignoreBuildErrors, true);
  assert.equal(nextConfig.images?.unoptimized, true);
  assert.equal(typeof nextConfig.headers, 'function');

  const rules = await nextConfig.headers();
  assert.ok(Array.isArray(rules) && rules.length >= 1);
  const globalRule = rules.find((r) => r.source === '/:path*');
  assert.ok(globalRule, 'Expected /:path* header rule');

  const map = Object.fromEntries(globalRule.headers.map((h) => [h.key, h.value]));
  assert.equal(map['X-Content-Type-Options'], 'nosniff');
  assert.equal(map['Referrer-Policy'], 'strict-origin-when-cross-origin');
  assert.equal(map['X-Frame-Options'], 'SAMEORIGIN');
  assert.equal(map.Vary, 'Accept');
  assert.equal(map['Content-Security-Policy'], undefined, 'Must not add restrictive CSP that could block external fonts/scripts');
});

test('GEMINI.md, Antigravity /theme preset, robots.txt, llms.txt, .well-known/llms.txt, and sitemap.xml are valid', () => {
  const geminiMd = fs.readFileSync(path.join(REPO_ROOT, 'GEMINI.md'), 'utf8');
  assert.match(geminiMd, /gemini-helium/);
  assert.match(geminiMd, /v1\/interactions/);

  const theme = JSON.parse(
    fs.readFileSync(
      path.join(REPO_ROOT, '.agents', 'themes', 'bds-antigravity-theme.json'),
      'utf8',
    ),
  );
  assert.equal(typeof theme.name, 'string');
  assert.equal(typeof theme.colors?.accent, 'string');
  assert.equal(typeof theme.code?.keyword, 'string');

  const robots = fs.readFileSync(path.join(REPO_ROOT, 'public', 'robots.txt'), 'utf8');
  assert.match(robots, /User-agent:\s*\*/);
  assert.match(robots, /Allow:\s*\/llms\.txt/);
  assert.match(robots, /Allow:\s*\/\.well-known\/llms\.txt/);
  assert.match(robots, /Sitemap:\s*https:\/\/ipsumnueva\.vercel\.app\/sitemap\.xml/);

  const llms = fs.readFileSync(path.join(REPO_ROOT, 'public', 'llms.txt'), 'utf8');
  const wellKnownLlms = fs.readFileSync(
    path.join(REPO_ROOT, 'public', '.well-known', 'llms.txt'),
    'utf8',
  );
  assert.equal(wellKnownLlms, llms, '.well-known/llms.txt must match public/llms.txt');
  assert.match(llms, /^#\s+/m);
  assert.match(llms, /\/partidas/);
  assert.match(llms, /\/generadores/);

  const sitemap = fs.readFileSync(path.join(REPO_ROOT, 'public', 'sitemap.xml'), 'utf8');
  assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(sitemap, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
  for (const route of ['/', '/movimientos', '/partidas', '/catalogo', '/generadores', '/renovaciones', '/proyectos']) {
    assert.ok(
      sitemap.includes(`<loc>https://ipsumnueva.vercel.app${route}</loc>`),
      `sitemap.xml missing route ${route}`,
    );
  }
});

test('CSV Anti-Formula-Injection neutralizes =, +, -, @, \\t, \\r across movimientos, partidas, plantillas, proyectos', () => {
  assert.equal(sanitizeCsvCell('=CMD|\' /C calc\'!A0'), '\'=CMD|\' /C calc\'!A0');
  assert.equal(sanitizeCsvCell('+SUM(A1:A5)'), '\'+SUM(A1:A5)');
  assert.equal(sanitizeCsvCell('-HYPERLINK("http://evil")'), '\'-HYPERLINK("http://evil")');
  assert.equal(sanitizeCsvCell('@IMPORTXML(A1,A2)'), '\'@IMPORTXML(A1,A2)');
  assert.equal(sanitizeCsvCell('\t=1+1'), '\'\t=1+1');
  assert.equal(sanitizeCsvCell('\r=1+1'), '\'\r=1+1');
  assert.equal(sanitizeCsvCell('  =WEBSERVICE("http://evil")'), '\'  =WEBSERVICE("http://evil")');
  assert.equal(sanitizeCsvCell(-420000), '-420000', 'numeric negative balances remain valid numbers');
  assert.equal(encodeCsvField('=A1,"quoted"'), '"\'=A1,""quoted"""');

  for (const entity of ['movimientos', 'partidas', 'plantillas', 'proyectos']) {
    assert.ok(Array.isArray(EXPORT_SCHEMA_COLUMNS[entity]) && EXPORT_SCHEMA_COLUMNS[entity].length >= 6);
  }

  const csv = serializeSafeCsv(
    [
      {
        id: 1,
        fecha: '2026-12-30',
        tipo: 'gasto',
        categoria: 'Materiales',
        detalle: '=1+1',
        descripcion: '@SUM(A1:A2)',
        proyecto: '+Proyecto Escazú',
        monto: -185000,
      },
    ],
    { entity: 'movimientos' },
  );

  const lines = csv.trim().split('\r\n');
  assert.equal(lines.length, 2);
  assert.equal(lines[0], 'id,fecha,tipo,categoria,detalle,descripcion,proyecto,monto');
  assert.match(lines[1], /'=1\+1,'@SUM\(A1:A2\),\+Proyecto Escazú|-185000/);
  assert.ok(lines[1].includes("'=1+1"));
  assert.ok(lines[1].includes("'@SUM(A1:A2)"));
  assert.ok(lines[1].includes("'+Proyecto Escazú"));
  assert.ok(lines[1].endsWith(',-185000'));
});

test('Deterministic %PDF-1.4 Executive Summary generator emits valid PDF with verified SHA-256 seal and JSON-LD helper', () => {
  const sample = 'IPSUM-BDS-SHA256-TEST';
  assert.equal(
    computeSha256Hex(sample),
    crypto.createHash('sha256').update(sample, 'utf8').digest('hex'),
  );

  const payload = {
    appName: 'IPSUM Nueva Etapa',
    appUrl: 'https://ipsumnueva.vercel.app',
    reportTitle: 'Resumen Ejecutivo de Obra',
    period: 'Diciembre 2026',
    currency: 'CRC',
    generatedAt: '2026-12-30T12:00:00Z',
    entity: 'partidas',
    items: [
      { codigo: 'P-01', nombre: '=Cimentacion estructural', proyecto: 'Casa Escazú', tipo: 'gasto', subtotal: 450000 },
      { codigo: 'P-02', nombre: 'Desembolso avance #1', proyecto: 'Casa Escazú', tipo: 'ingreso', subtotal: 950000 },
    ],
  };

  const first = generateExecutiveSummaryPdf(payload);
  const second = generateExecutiveSummaryPdf(payload);

  assert.equal(first.sha256Seal.length, 64);
  assert.equal(first.sha256Seal, second.sha256Seal);
  assert.deepEqual(first.pdfBytes, second.pdfBytes, 'PDF output must be byte-for-byte deterministic');

  const pdfText = Buffer.from(first.pdfBytes).toString('latin1');
  assert.ok(pdfText.startsWith('%PDF-1.4\n'), 'Must start with %PDF-1.4 header');
  assert.ok(pdfText.trimEnd().endsWith('%%EOF'), 'Must end with %%EOF trailer');
  assert.ok(pdfText.includes(`SHA-256 Seal: ${first.sha256Seal}`));
  assert.ok(pdfText.includes("'=Cimentacion estructural"), 'Formula prefix neutralized in PDF listing');

  const jsonLd = buildSoftwareApplicationJsonLd({
    name: 'IPSUM Nueva Etapa',
    url: 'https://ipsumnueva.vercel.app',
    description: 'Control financiero de obra',
  });
  assert.equal(jsonLd['@context'], 'https://schema.org');
  assert.equal(jsonLd['@type'], 'WebApplication');
  assert.equal(jsonLd.applicationCategory, 'FinanceApplication');
});

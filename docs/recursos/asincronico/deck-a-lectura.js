#!/usr/bin/env node
// Convierte el deck del Módulo 13 en su versión de lectura (Markdown lineal, sin directivas),
// para imprimir desde doc.html o compartir en PDF.
//
//   node docs/recursos/asincronico/deck-a-lectura.js
//
// Lee docs/sessions/13-ia-implementacion-bim.md y escribe docs/recursos/asincronico/modulo-13-lectura.md.
// Reglas: el eyebrow "Unidad N / ..." abre una sección ## la primera vez que aparece; cada lámina
// pasa a ###; las tarjetas pasan a párrafos con entrada en negrita; note/warn/ok pasan a citas;
// metrics pasa a tabla; flow a una línea; chips a un párrafo; los enlaces internos se vuelven nombres.
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..', '..');
const src = path.join(root, 'sessions', '13-ia-implementacion-bim.md');
const dst = path.join(__dirname, 'modulo-13-lectura.md');

const raw = fs.readFileSync(src, 'utf8');
const m = raw.match(/^---\n([\s\S]*?)\n---\n/);
const meta = {};
for (const l of m[1].split('\n')) { const i = l.indexOf(':'); if (i > 0) meta[l.slice(0, i).trim()] = l.slice(i + 1).trim(); }
const body = raw.slice(m[0].length);
const slides = body.split(/\n---\n/).map(s => s.trim()).filter(Boolean);

function links(s) {
  return s.replace(/<a href="[^"]*"[^>]*>([^<]*)<\/a>/g, (_, t) => '*' + t + '*');
}
const etiquetas = { note: '', warn: '**Advertencia.** ', ok: '**Clave.** ' };

function convertSlide(text) {
  const lines = text.split('\n');
  const out = [];
  let unit = null, titleDone = false;
  const stack = []; // tipos de directiva abiertos
  let metrics = null;
  for (let raw of lines) {
    let l = raw;
    if (l.startsWith('^^ ')) { unit = l.slice(3).split(' / ')[0].trim(); continue; }
    if (l.startsWith('## ') && !titleDone) { out.push('### ' + l.slice(3)); titleDone = true; continue; }
    if (l.startsWith('# ')) { out.push(l); continue; }
    const open = l.match(/^:::(\w[\w-]*)(.*)$/);
    if (open) {
      // :::spoiler plain es transparente en la lectura; :::spoiler note/warn/ok es un aviso
      const kind = open[1] === 'spoiler' ? ((open[2].trim().match(/^(note|warn|ok)$/) || [, 'plain'])[1]) : open[1];
      stack.push(kind);
      if (kind === 'card') {
        const t = open[2].trim().replace(/^\[([^\]]*)\]\s*/, (_, lab) => lab + ': ').replace(/:\s*!/, ': ');
        const tt = t.replace(/^([^:]*: )(\p{Lu})(\p{Ll})/u, (_, a, b, c) => a + b.toLowerCase() + c);
        out.push('**' + tt.replace(/\.$/, '') + '.**');
      } else if (kind === 'note' || kind === 'warn' || kind === 'ok') {
        out.push('> ' + etiquetas[kind] + '\u0000');
      } else if (kind === 'metrics') { metrics = []; }
      continue;
    }
    if (l === ':::') {
      const kind = stack.pop();
      if (kind === 'metrics') {
        out.push('| Cifra | Qué mide |', '|---|---|');
        for (const r of metrics) { const [a, b] = r.split('|').map(x => x.trim()); out.push('| **' + a + '** | ' + b + ' |'); }
        metrics = null;
      }
      out.push('');
      continue;
    }
    const top = stack[stack.length - 1];
    if (top === 'metrics') { if (l.trim()) metrics.push(l); continue; }
    if (top === 'chips') { if (l.trim()) out.push('Los seis objetos: **' + l.trim().replace(/, /g, ' · ') + '**.'); continue; }
    if (top === 'flow') { if (l.trim()) out.push(l.trim().replace(/\*/g, '').replace(/ -> /g, ' → ') + '.'); continue; }
    if (top === 'note' || top === 'warn' || top === 'ok') {
      if (!l.trim()) continue;
      // la primera línea se pega a la etiqueta
      const i = out.findIndex(x => x.endsWith('\u0000'));
      if (i >= 0) { out[i] = out[i].replace('\u0000', l); } else { out.push('> ' + l); }
      continue;
    }
    if (top === 'card') { if (l.trim() || out[out.length - 1] !== '') out.push(l); continue; }
    out.push(l);
  }
  // etiquetas sin texto (no debería pasar)
  const res = out.map(x => x.replace('\u0000', '')).join('\n');
  return { unit, md: links(res).replace(/\n{3,}/g, '\n\n').trim() };
}

const parts = [];
parts.push('# ' + meta.titulo.replace(/\*\*/g, ''));
parts.push('');
parts.push('**' + meta.eyebrow + '**');
parts.push('');
parts.push('Versión de lectura del módulo. Es el mismo contenido del video, en texto corrido, para leer o imprimir. Se genera desde el deck con `deck-a-lectura.js`; no se edita a mano.');
parts.push('');
parts.push('> ' + meta.subtitulo);
parts.push('');
parts.push('---');
let lastUnit = null;
for (const s of slides) {
  const { unit, md } = convertSlide(s);
  if (unit && unit !== lastUnit) {
    parts.push('');
    if (unit.startsWith('Unidad')) {
      const t = md.match(/^### (.*)$/m);
      parts.push('---', '', '## ' + unit + (lastUnit ? '' : ''));
    }
    lastUnit = unit;
  }
  parts.push('', md.replace(/^### (.*)$/m, (unit && unit.startsWith('Módulo')) ? '## $1' : '### $1'));
}
let text = parts.join('\n').replace(/\n{3,}/g, '\n\n') + '\n';
// Títulos de unidad: usar el nombre completo de la tabla de la lámina 2
const nombres = {
  'Unidad 1': 'Unidad 1 · Cómo responde una IA, y por qué inventa',
  'Unidad 2': 'Unidad 2 · Qué puede salir de la entidad',
  'Unidad 3': 'Unidad 3 · Conectar la IA al CDE y al modelo',
  'Unidad 4': 'Unidad 4 · Revisar con reglas escritas',
  'Unidad 5': 'Unidad 5 · Anticipar con el histórico',
  'Unidad 6': 'Unidad 6 · El asistente que se llevan',
};
for (const [k, v] of Object.entries(nombres)) text = text.replace('## ' + k + '\n', '## ' + v + '\n');
fs.writeFileSync(dst, text);
console.log('lectura: ' + path.relative(root, dst) + ' · ' + text.split('\n').length + ' líneas · ' + slides.length + ' láminas');

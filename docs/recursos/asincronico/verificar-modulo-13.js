#!/usr/bin/env node
// Revisa el paquete completo del Módulo 13 después de cualquier cambio de contenido. Regenera lo
// derivado (expediente del caso y versión de lectura) y verifica que deck, lectura, programa,
// cuaderno, expediente, manifiesto y notas sigan cuadrando entre sí. Uso, desde la raíz del repo:
//   node docs/recursos/asincronico/verificar-modulo-13.js
// Sale con código 1 si algo falla. Cada chequeo dice qué miró y dónde.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const root = path.resolve(__dirname, '..', '..', '..');
const R = p => path.join(root, p);
const read = p => fs.readFileSync(R(p), 'utf8');
const fallos = [];
const ok = [];
const fail = (q, d) => fallos.push(q + (d ? ' — ' + d : ''));
const pass = q => ok.push(q);
const check = (cond, q, d) => (cond ? pass(q) : fail(q, d));

const DECK = 'docs/sessions/13-ia-implementacion-bim.md';
const LECT = 'docs/recursos/asincronico/modulo-13-lectura.md';
const PROG = 'docs/recursos/asincronico/programa-ia-implementacion-bim.md';
const CUAD = 'docs/recursos/talleres/taller-13.md';
const NOTAS = 'notas/13-ia-implementacion-bim.md';
const MANI = 'docs/recursos/manifest.json';
const CASO = 'docs/recursos/caso-manzana7';
const estudiante = [DECK, LECT, PROG, CUAD, CASO + '/caso-edificio-manzana7.md', CASO + '/pliego-anexo-tecnico-fragmento.md', CASO + '/actas-comite-fragmento.md', CASO + '/catalogo-reglas-calidad.md'];

// 1. Regenerar lo derivado (determinista) y capturar las cifras del expediente
let gen = '';
try {
  gen = execFileSync(process.execPath, [R(CASO + '/generar-expediente.js'), R(CASO)], { encoding: 'utf8' });
  pass('expediente regenerado (csv, xlsx, docx, pptx)');
} catch (e) { fail('generar-expediente.js', String(e.message).split('\n')[0]); }
try { execFileSync(process.execPath, [R('docs/recursos/asincronico/deck-a-lectura.js')], { encoding: 'utf8' }); pass('versión de lectura regenerada'); }
catch (e) { fail('deck-a-lectura.js', String(e.message).split('\n')[0]); }

// 2. Cifras del expediente que el deck afirma
const esperado = [
  [/criterios 6\/9\/10\/37 -> 6 9 10 37/, 'criterios 6, 9, 10 y 37 sobre el export'],
  [/columnas: 45 filas; 44 ids; 13 de concreto/, '44 columnas en la parcial, 13 de concreto, una fila repetida'],
  [/C-01 en todo el export \(ids\): vacio 10 \| N\/D 3 \| PENDIENTE 1 \| sin codigo: 4 \| sin material: 143/, 'C-01: 10 + 3 + 1; sin código 4; sin material 143'],
  [/altas\/criticas abiertas v4 sin repetidos: 13 \|/, '13 altas abiertas con criterio'],
  [/filtro exacto Alta\+Abierta .*: 11/, '11 con el filtro exacto (la cifra de la presentación)'],
  [/terminados: 37 \| sobre presupuesto: 37/, '37 de 37 sobre presupuesto'],
  [/sobrecosto medio con sotano: 21\.8 % \| sin sotano: 11\.5 %/, '22 % contra 12 %'],
  [/corr\(otrosi, sobrecosto\): 0\.98\d/, 'correlación 0,99 con los otrosíes'],
  [/comparables: 7 \| recorte: 0 \| quedan: 7 \| banda sobre 38500 : 451\d\d - 501\d\d/, '7 comparables, banda $45.100–$50.100'],
];
for (const [re, q] of esperado) check(re.test(gen), 'expediente · ' + q, 'el generador imprimió otra cosa');

// 3. Deck: estructura
const deck = read(DECK);
check(/^---\n[\s\S]*?\n---\n/.test(deck), 'deck · frontmatter');
let prof = 0, linea = 0, desbalance = null;
for (const l of deck.split('\n')) { linea++; if (/^:::\w/.test(l)) prof++; else if (l === ':::') prof--; if (prof < 0 && !desbalance) desbalance = linea; }
check(prof === 0 && !desbalance, 'deck · directivas ::: balanceadas', desbalance ? 'cierre de más en la línea ' + desbalance : 'quedan ' + prof + ' sin cerrar');
const cuerpo = deck.replace(/^---\n[\s\S]*?\n---\n/, '');
const slides = cuerpo.split(/\n---\n/).map(s => s.trim()).filter(Boolean);
const total = slides.length + 1; // la portada es la 1
const eyebrow = s => (s.match(/^\^\^ (.*)$/m) || [, ''])[1];
const titulo = s => (s.match(/^## (.*)$/m) || [, ''])[1];
pass('deck · ' + total + ' láminas con la portada');

// 4. Texto del estudiante: registro, meta, caso viejo, entidades reales
const VOSEO = /\b(vos|podés|tenés|querés|necesitás|sabés|hablás|pedís|dirigís|verificás|asignás|pegás)\b|\b(tomá|definí|revisá|contrastá|pedí|mostrá|escribí|duplicá|completá|agregá)\b/u;
const META = /ya (se vio|están vistos|lo vieron)|este módulo no (los )?repite|los doce contenidos/i;
const VIEJO = /Guayacanes|Tramo 2|corredor|sumidero|Marcela|Andrés|K0\+|GUA-T2|SUM-0|taller-12/;
// La pila de la demo de la unidad 3 (Desktop Connector, Antigravity, MCP de Revit) sí se nombra, pero
// nunca con versión ni fecha: eso es lo que envejece el material grabado.
const REAL = /Bentley|Trimble|Procore|Bluebeam|Dalux|ProjectWise|CONPES|MinTIC|Superintendencia|Ley 1581|Plan de Acción BIM/;
const FECHADA = /(Autodesk|Desktop Connector|Antigravity|Google|servidor MCP de Revit)[^\n]{0,80}\b(20\d\d(?!\.rvt)|versión \d|v\d+\.\d)/;
for (const f of estudiante) {
  const t = read(f);
  const n = f.replace('docs/recursos/', '').replace('docs/sessions/', '');
  const hit = (re) => { const i = t.split('\n').findIndex(l => re.test(l)); return i >= 0 ? 'línea ' + (i + 1) : null; };
  check(!VOSEO.test(t), n + ' · sin voseo', hit(VOSEO));
  check(!META.test(t), n + ' · sin texto meta', hit(META));
  check(!VIEJO.test(t), n + ' · sin el caso anterior', hit(VIEJO));
  check(!REAL.test(t), n + ' · sin entidades ni marcas reales', hit(REAL));
  check(!FECHADA.test(t), n + ' · la pila de la demo se nombra sin versión ni fecha', hit(FECHADA));
}

// 5. Enlaces: doc.html#d= y recursos/ en deck, cuaderno, programa, lectura
for (const f of [DECK, CUAD, PROG, LECT]) {
  const t = read(f);
  const n = f.split('/').pop();
  const malos = [];
  for (const m of t.matchAll(/doc\.html#d=([A-Za-z0-9_\/.-]+)/g)) if (!fs.existsSync(R('docs/recursos/' + m[1] + '.md'))) malos.push(m[1]);
  for (const m of t.matchAll(/(?:href="|\]\()(recursos\/[A-Za-z0-9_\/.-]+)/g)) if (!fs.existsSync(R('docs/' + m[1]))) malos.push(m[1]);
  check(!malos.length, n + ' · enlaces a recursos existen', malos.join(', '));
}

// 6. Manifiesto
let mani = null;
try { mani = JSON.parse(read(MANI)); pass('manifest.json · JSON válido'); } catch (e) { fail('manifest.json · JSON válido', e.message); }
if (mani) {
  const items = mani.grupos.flatMap(g => g.items.map(i => ({ ...i, grupo: g.nombre })));
  const m13 = items.filter(i => String(i.sesion) === '13');
  const faltan = m13.filter(i => !fs.existsSync(R('docs/recursos/' + i.archivo))).map(i => i.archivo);
  check(!faltan.length, 'manifest.json · los ' + m13.length + ' archivos del Módulo 13 existen', faltan.join(', '));
  const enCaso = fs.readdirSync(R(CASO)).filter(f => /\.(md|csv|xlsx|docx|pptx)$/.test(f));
  const sinListar = enCaso.filter(f => !items.some(i => i.archivo === 'caso-manzana7/' + f) && !/\.csv$/.test(f));
  check(!sinListar.length, 'manifest.json · todo el expediente (menos los csv) está listado', sinListar.join(', '));
  const editable = items.find(i => i.archivo === 'talleres/taller-13.md');
  check(editable && editable.editable === true, 'manifest.json · el cuaderno es editable');
}

// 7. Notas del docente contra el deck: unidades, giros y referencias a láminas
const notas = read(NOTAS);
const porUnidad = {};
slides.forEach((s, i) => { const m = eyebrow(s).match(/^Unidad (\d)/); if (m) (porUnidad[m[1]] = porUnidad[m[1]] || []).push({ n: i + 2, e: eyebrow(s), t: titulo(s) }); });
const unidades = Object.keys(porUnidad).sort();
for (const u of unidades) {
  const ns = porUnidad[u].map(x => x.n);
  // el video de la primera unidad arranca en la lámina 2 (cómo usar, pregunta, caso) y el de la
  // última llega hasta el cierre del módulo (resolución, lista, entrega)
  const a = u === unidades[0] ? 2 : Math.min(...ns);
  const b = u === unidades[unidades.length - 1] ? total : Math.max(...ns);
  const sec = notas.split(/^## Unidad /m).find(s => s.startsWith(u + ' '));
  if (!sec) { fail('notas · sección de la unidad ' + u); continue; }
  const h = sec.match(/\*\*Láminas (\d+) a (\d+)/);
  const a1 = Math.min(...ns);
  check(h && +h[1] === a1 && +h[2] === b, 'notas · unidad ' + u + ' cubre las láminas ' + a1 + ' a ' + b, h ? 'dice ' + h[1] + ' a ' + h[2] : 'sin cabecera');
  const giro = porUnidad[u].find(x => / El giro$/.test(x.e));
  const fila = sec.match(/^\| [0-9–]+ \| (\d+) \| \*\*El giro\.\*\*/m);
  if (giro || fila) check(giro && fila && +fila[1] === giro.n, 'notas · el giro de la unidad ' + u + ' es la lámina ' + (giro && giro.n), fila ? 'el minutado dice ' + fila[1] : 'sin fila de giro');
  const dem = [...sec.matchAll(/^- \*\*Láminas? (\d+(?:(?:, | y )\d+)*) ·/gm)].flatMap(m => m[1].match(/\d+/g).map(Number));
  const fuera = dem.filter(n => n < a || n > b);
  check(!fuera.length, 'notas · las demos de la unidad ' + u + ' apuntan a sus láminas', 'láminas ' + fuera.join(', '));
}
const refs = [...notas.matchAll(/[Ll]áminas? (\d+)/g)].map(m => +m[1]);
const altas = refs.filter(n => n > total);
check(!altas.length, 'notas · ninguna referencia pasa de la lámina ' + total, 'referencias a ' + [...new Set(altas)].join(', '));
const lista = slides.findIndex(s => /lista del implementador/i.test(eyebrow(s))) + 2;
check(lista > 1 && notas.includes('(lámina ' + lista + ')'), 'notas · la lista del implementador es la lámina ' + lista);

// 8. Cifras que el deck afirma y el expediente sostiene
// 8b. Desde la unidad 2, cada unidad tiene El caso de hoy y Resolución (la 1 ya está grabada y no los lleva)
for (const u of unidades.filter(u => u !== '1' && u !== '6')) { // la 6 es el bonus del asistente: sin caso ni resolución propios
  const tiene = re => porUnidad[u].some(x => re.test(x.e));
  check(tiene(/ El caso de hoy$/) && tiene(/ Resolución$/), 'deck · la unidad ' + u + ' tiene caso de hoy y resolución');
}
// 8d. Unidad 3: las dos llaves en pantalla, con la pila de la demo nombrada
check(/\^\^ Unidad 3 \/ El CDE en el escritorio/.test(deck) && /Desktop Connector/.test(deck) && /Antigravity/.test(deck), 'deck · unidad 3 muestra la carpeta sincronizada con el agente de escritorio');
check(/\^\^ Unidad 3 \/ El modelo por el enchufe/.test(deck) && /servidor MCP de Revit/.test(deck) && /ensayo en seco/.test(deck), 'deck · unidad 3 muestra el modelo por el enchufe, con ensayo en seco');

// 8c. La banda de plazo de la resolución de la unidad 5, recalculada desde el histórico
{
  const filas = read(CASO + '/historico-costos-edificaciones.csv').trim().split('\n').map(l => l.split(','));
  const h = filas[0]; const ix = k => h.indexOf(k);
  const comp = filas.slice(1).filter(c => c[ix('estado')] === 'Terminado' && c[ix('sotano')] === 'Si' && +c[ix('area_construida_m2')] >= 9600 * 0.8 && +c[ix('area_construida_m2')] <= 9600 * 1.2);
  const r = comp.map(c => +c[ix('plazo_real_meses')] / +c[ix('plazo_previsto_meses')]).sort((a, b) => a - b);
  const k = r.length >= 10 ? Math.round(r.length * 0.1) : 0; const m = r.slice(k, r.length - k);
  const lo = Math.round(18 * m[0]), hi = Math.round(18 * m[m.length - 1]);
  check(deck.includes(lo + ' – ' + hi + ' meses'), 'deck · afirma la banda de plazo ' + lo + '–' + hi + ' meses (' + comp.length + ' comparables)');
}
const cifras = [['6, 9, 10 y 37', /6, 9, 10 y 37/], ['13 → 14 (giro de la unidad 4)', /\b13\b[\s\S]{0,400}\b14\b/], ['37 de 37', /37 de 37/], ['22 % contra 12 %', /22 %[\s\S]{0,80}12 %/], ['$45.100–$50.100', /45\.100[\s\S]{0,20}50\.100/], ['0,99', /0,99/], ['54 columnas y 44 en el export', /\b54\b[\s\S]{0,200}\b44\b/]];
for (const [q, re] of cifras) check(re.test(deck), 'deck · afirma ' + q);

// 9. Lectura al día con el deck
const lect = read(LECT);
const deUnidad = slides.filter(s => !/^Módulo/.test(eyebrow(s))).length; // las del módulo pasan a ##
const secciones = lect.split('\n### ').length - 1;
check(secciones === deUnidad, 'lectura · una sección por lámina de unidad (' + deUnidad + ')', 'secciones: ' + secciones);

// Informe
console.log('Módulo 13 · verificación del paquete\n');
for (const q of ok) console.log('  ok   ' + q);
for (const q of fallos) console.log('  FALLA ' + q);
console.log('\n' + ok.length + ' chequeos ok · ' + fallos.length + ' fallas');
process.exit(fallos.length ? 1 : 0);

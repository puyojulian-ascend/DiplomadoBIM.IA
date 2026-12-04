// Genera el expediente de datos del caso Edificio Manzana 7 (Módulo 13) y verifica las
// propiedades que el deck afirma.
//
// Los ELEMENTOS son reales: salen de los exports del modelo `Ejemplo estructura 2025.rvt`
// (carpeta revit/, sacados con el MCP de Revit: identificadores, IfcGUID, familias, tipos, niveles,
// ejes, materiales, códigos de clasificación, longitudes, áreas y volúmenes en pies y pulgadas, y
// los campos Marca, Marca de tipo y Comentarios, que en el modelo de ejemplo vienen vacíos salvo la
// marca de tipo de los muros). Sobre ellos se
// plantan los defectos didácticos (resistencia del concreto, fila repetida, grafías de categoría) que
// el brief documenta en su sección 5. El informe de interferencias, el listado del CDE y el
// histórico de costos son ficticios pero apuntan a identificadores reales del modelo.
//
// Produce los CSV, sus copias en xlsx, los docx de los documentos .md y la presentación del
// comité en pptx (ooxml.js, sin dependencias). Uso, desde la raíz del repo:
//   node docs/recursos/caso-manzana7/generar-expediente.js docs/recursos/caso-manzana7
const fs = require('fs');
const path = require('path');
const ooxml = require('./ooxml.js');
const out = process.argv[2];

// PRNG determinista (solo lo usa el histórico de costos)
let seed = 20261020;
function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
function pick(a) { return a[Math.floor(rnd() * a.length)]; }
function csvOut(rows) { return rows.map(r => r.map(v => { v = v == null ? '' : String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(',')).join('\n') + '\n'; }
function csvIn(f) {
  const t = fs.readFileSync(f, 'utf8').replace(/^﻿/, '');
  const rows = []; let cur = [], cell = '', q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"') q = true;
    else if (c === ',') { cur.push(cell); cell = ''; }
    else if (c === '\n') { cur.push(cell.replace(/\r$/, '')); rows.push(cur); cur = []; cell = ''; }
    else cell += c;
  }
  if (cell || cur.length) { cur.push(cell); rows.push(cur); }
  const h = rows[0];
  return rows.slice(1).filter(r => r.length > 1).map(r => Object.fromEntries(h.map((k, i) => [k, r[i] == null ? '' : r[i]])));
}

// ---------- lo que viene del modelo ----------
const RV = path.join(out, 'revit');
const NIVEL = { 680325: 'Elevator Pit', 772903: 'Top of Footing', 581022: 'Parking', 618131: 'L1_35_Low', 618068: 'L1_37_Med', 329: 'L1_43_High', 621001: 'M1 TOS', 621978: 'M1', 613967: 'L2 TOS', 32567: 'L2', 627131: 'L3 TOS', 577976: 'L3', 761525: 'L4 TOS', 578051: 'L4', 707879: 'L5 TOS', 578058: 'L5', 701589: 'R2 TOS', 578067: 'R2', 585714: 'Parapet 2' };
const MAT = { 749: 'Concrete, Cast-in-Place gray', 952: 'Metal Deck', '-1': '' };
const nivel = v => NIVEL[v] || v || '';
const mat = v => (v in MAT ? MAT[v] : v);
const SOTANO = new Set(['Elevator Pit', 'Top of Footing', 'Parking']);
const NIVEL1 = new Set(['L1_35_Low', 'L1_37_Med', 'L1_43_High']);
const enParcial = n => SOTANO.has(n) || NIVEL1.has(n);
const pil = csvIn(path.join(RV, 'pilares.csv'));
const mur = csvIn(path.join(RV, 'muros.csv'));
const cim = csvIn(path.join(RV, 'cimentaciones.csv'));
const sue = csvIn(path.join(RV, 'suelos.csv'));
const vig = csvIn(path.join(RV, 'vigas.csv'));
const RESP = 'Consorcio Paramo';

// ---------- elementos-manzana7.csv ----------
// Entrega parcial: sótano (Elevator Pit, Top of Footing, Parking) y nivel 1 (L1_35_Low,
// L1_37_Med, L1_43_High). Las columnas de acero de L1 van porque arrancan en el nivel 1.
// Solo las columnas que el módulo usa (depurado tras la unidad 2), con el nombre exacto del parámetro
// en Revit. "Nivel" es la restricción de base en los muros y el nivel de referencia en las vigas; la
// resistencia es el parámetro de proyecto que el contratista agregó en su copia (plantado).
// Índices: 1 categoría, 2 familia, 3 tipo, 6 material, 7 código, 13 resistencia.
const H = ['Id', 'Categoría', 'Familia', 'Tipo', 'Nivel', 'Marca de ubicación de pilar', 'Material estructural', 'Código de montaje', 'Longitud', 'Área', 'Volumen', 'Marca de tipo', 'Comentarios', 'Resistencia del concreto'];
const esConcreto = r => /^Concrete/.test(r.Familia) || /^Concrete/.test(r.Nombre) || r.Familia === 'Muro básico' || r.Familia === 'Cimentación de muro' || r.Familia === 'Losa de cimentación' || /^SFD_/.test(r.Familia) || r.Familia === 'Suelo' && !/Metal Roof/.test(r.Nombre);

// Defectos plantados sobre la resistencia (ids reales del modelo)
const vacio = new Set(['606606', '606596', '606584', '606331', '711731', '607456', // columnas: B.1-2, B.1-3, B.1-4 (junto a la rampa), D-8, A-6, D-2
  '587034', '600852', // muros Concrete 18" y 24" del sótano
  '606873', '606877']); // vigas de concreto de L1
const nd = new Set(['606163', '711730', '671013']); // columnas D-5 y A-7; una zapata corrida
const pend = new Set(['606268']); // columna D-7
const catVar = { '606606': 'PILARES ESTRUCTURALES', '606596': 'Pilares estructurales ', '608209': 'Pilares estructurales ', '608224': 'pilares estructurales' };

function fila(r, cat, nb, eje, lon, area) {
  const id = r.Id;
  let fc = esConcreto(r) ? (cat === 'Pilares estructurales' ? 35 : 28) : '';
  if (vacio.has(id)) fc = '';
  else if (nd.has(id)) fc = 'N/D';
  else if (pend.has(id)) fc = 'PENDIENTE';
  return [id, catVar[id] || cat, r.Familia, r.Nombre, nb, eje, mat(r['Material estructural']), r['Código de montaje'] || '', lon || '', area || '', r.Volumen, r['Marca de tipo'] || '', r.Comentarios || '', fc];
}
const E = [];
for (const r of pil) { const nb = nivel(r['Nivel base']); if (!enParcial(nb)) continue; E.push(fila(r, 'Pilares estructurales', nb, r['Marca de ubicación de pilar'], r.Longitud, '')); }
for (const r of mur) E.push(fila(r, 'Muros', nivel(r['Restricción de base']), '', r.Longitud, r['Área']));
for (const r of cim) E.push(fila(r, 'Cimentacion estructural', r.Nivel, '', r.Longitud, ''));
for (const r of sue) { if (!enParcial(r.Nivel)) continue; E.push(fila(r, 'Suelos', r.Nivel, '', '', r['Área'])); }
for (const r of vig) { const nb = nivel(r['Nivel de referencia']); if (!enParcial(nb)) continue; E.push(fila(r, 'Armazon estructural', nb, '', r.Longitud, '')); }
// fila repetida, idéntica: la columna D-5
const dupIdx = E.findIndex(r => r[0] === '606163');
E.splice(dupIdx + 1, 0, E[dupIdx].slice());
fs.writeFileSync(path.join(out, 'elementos-manzana7.csv'), '\ufeff' + csvOut([H, ...E])); // BOM: cabeceras con tilde, para Excel

// Verificación de los cuatro criterios sobre las columnas del sótano y el nivel 1
const esCol = r => r[1].trim().toLowerCase() === 'pilares estructurales';
const esColConcreto = r => esCol(r) && r[2] === 'Concrete-Rectangular-Column';
const FC = 13; // columna Resistencia del concreto
const sinFc = (r, amplio) => r[FC] === '' || (amplio && (r[FC] === 'N/D' || r[FC] === 'PENDIENTE'));
const ids = a => new Set(a.map(r => r[0])).size;
const c1 = ids(E.filter(r => esColConcreto(r) && sinFc(r, false)));   // solo vacíos, columnas de concreto, por id
const c2 = ids(E.filter(r => esColConcreto(r) && sinFc(r, true)));    // vacío, N/D y PENDIENTE, por id
const c3 = E.filter(r => esColConcreto(r) && sinFc(r, true)).length;  // lo mismo, contando la fila repetida
const c4 = ids(E.filter(r => esCol(r) && sinFc(r, false)));           // sin filtrar por material: entran las de acero
console.log('criterios 6/9/10/37 ->', c1, c2, c3, c4);
const cols = E.filter(esCol);
console.log('elementos en el export:', E.length, 'filas;', ids(E), 'ids | columnas:', cols.length, 'filas;', ids(cols), 'ids;', ids(cols.filter(r => r[2] === 'Concrete-Rectangular-Column')), 'de concreto');
const g = { vacio: ids(E.filter(r => esConcretoFila(r) && r[FC] === '')), nd: ids(E.filter(r => r[FC] === 'N/D')), pend: ids(E.filter(r => r[FC] === 'PENDIENTE')) };
function esConcretoFila(r) { return /Concrete|Muro básico|Cimentación de muro|Losa de cimentación|SFD_|^Suelo$/.test(r[2]) && !/Metal Roof/.test(r[3]); }
console.log('C-01 en todo el export (ids): vacio', g.vacio, '| N/D', g.nd, '| PENDIENTE', g.pend, '| sin codigo:', ids(E.filter(r => !r[7])), '| sin material:', ids(E.filter(r => !r[6])));

// ---------- interferencias-manzana7.csv ----------
// Ficticio, sobre identificadores reales del modelo.
const vigL1 = vig.filter(r => r.Familia === 'Concrete-Rectangular Beam').map(r => r.Id);
const vigL2 = vig.filter(r => r.Familia === 'W Shapes' && nivel(r['Nivel de referencia']) === 'L2 TOS').map(r => r.Id);
const VB = i => vigL1[i], V2 = i => vigL2[i];
const HI = ['id_interferencia', 'id_elemento_a', 'disciplina_a', 'id_elemento_b', 'disciplina_b', 'nivel', 'eje', 'tipo', 'tolerancia_mm', 'holgura_mm', 'severidad', 'estado', 'asignado_a', 'fecha_deteccion', 'version_modelo', 'observacion'];
const v4 = 'MOD-FED-v4', v3 = 'MOD-FED-v3';
const I = [
  ['INT-001', VB(0), 'Estructura', 'DUC-004', 'Ventilacion', 'L1_35_Low', 'B-2', 'Dura', 0, -12, 'Alta', 'Abierta', RESP, '2025-07-02', v4, 'Ducto principal de extraccion cruza la viga'],
  ['INT-002', '606606', 'Estructura', 'RAM-01', 'Arquitectura', 'Parking', 'B.1-2', 'Blanda', 25, 10, 'Alta', 'Abierta', RESP, '2025-07-02', v4, 'Columna invade la holgura de la rampa vehicular'],
  ['INT-003', '606584', 'Estructura', 'TUB-008', 'Hidrosanitaria', 'Parking', 'B.1-4', 'Blanda', 25, 21, 'Media', 'En revision', RESP, '02/07/2025', v4, ''],
  ['INT-004', '606163', 'Estructura', 'TUB-011', 'Hidrosanitaria', 'Parking', 'D-5', 'Dura', 0, -30, 'ALTA', 'Abierta', RESP, '2025-07-02', v4, 'Bajante atraviesa la columna'],
  ['INT-005', VB(2), 'Estructura', 'DUC-005', 'Ventilacion', 'L1_37_Med', 'A-4', 'Blanda', 25, 18, 'Media', 'Abierta', RESP, '2025-07-02', v3, ''],
  ['INT-006', VB(1), 'Estructura', 'DUC-006', 'Ventilacion', 'L1_35_Low', 'C-4', 'Dura', 0, -8, 'Critica', 'Abierta', RESP, '2025-07-02', v4, ''],
  ['INT-007', '671001', 'Estructura', 'TUB-002', 'Hidrosanitaria', 'Top of Footing', 'A-1', 'Blanda', 25, 22, 'Baja', 'Abierta', RESP, '2025-07-02', v3, ''],
  ['INT-008', '773528', 'Estructura', 'TUB-014', 'Hidrosanitaria', 'Parking', 'C-2', 'Dura', 0, -45, 'Alta', 'Abierta', RESP, '2025-07-02', v4, 'Colector atraviesa la losa sin pase previsto'],
  ['INT-009', '670327', 'Estructura', 'TUB-017', 'Hidrosanitaria', 'L1_37_Med', 'C-5', 'Blanda', 25, 15, 'Media', 'Abierta', RESP, '2025-07-02', v4, ''],
  ['INT-010', '607456', 'Estructura', 'DUC-009', 'Ventilacion', 'Parking', 'D-2', 'Blanda', 25, 5, 'Alta', 'Abierta', RESP, '2025-07-02', v4, ''],
  ['INT-011', VB(3), 'Estructura', 'DUC-012', 'Ventilacion', 'L1_37_Med', 'A-2', 'Blanda', 25, 12, 'Media', 'Abierta', RESP, '2025-07-02', v3, ''],
  ['INT-012', '608224', 'Estructura', 'CAN-03', 'Electrica', 'L1_37_Med', 'A-4', 'Blanda', 25, 24, 'Baja', 'Abierta', RESP, '2025-07-02', v4, ''],
  ['INT-013', '606331', 'Estructura', 'DUC-010', 'Ventilacion', 'Parking', 'D-8', 'Dura', 0, -15, 'Alta', 'Abierta', RESP, '2025-07-02', v4, ''],
  ['INT-013', '606331', 'Estructura', 'DUC-010', 'Ventilacion', 'Parking', 'D-8', 'Dura', 0, -15, 'Alta', 'Abierta', RESP, '2025-07-02', v4, ''],
  ['INT-014', '606358', 'Estructura', 'DUC-013', 'Ventilacion', 'Parking', 'B.1-7', 'Dura', 0, -18, 'Alta', 'Abierta', RESP, '2025-06-25', v3, ''],
  ['INT-015', VB(4), 'Estructura', 'TUB-016', 'Hidrosanitaria', 'L1_37_Med', 'C-3', 'Blanda', 25, 20, 'Media', 'Cerrada', RESP, '2025-07-02', v4, ''],
  ['INT-016', VB(5), 'Estructura', 'BAN-02', 'Electrica', 'L1_37_Med', 'B-4', 'Dura', 0, -20, 'Alta', 'Abierta', RESP, '2025-07-02', v4, 'Bandeja portacables cruza la viga'],
  ['INT-017', '687839', 'Estructura', 'DUC-022', 'Ventilacion', 'L2', 'A-5', 'Blanda', 25, 9, 'Media', 'Abierta', RESP, '02/07/2025', v3, ''],
  ['INT-018', '600852', 'Estructura', 'TUB-020', 'Hidrosanitaria', 'Top of Footing', 'A-2', 'Dura', 0, -60, 'Critica', 'Abierta', RESP, '2025-07-02', v4, 'Tuberia de drenaje atraviesa el muro de contencion'],
  ['INT-019', '606596', 'Estructura', 'RAM-01', 'Arquitectura', 'Parking', 'B.1-3', 'Dura', 0, -120, 'Alta', 'Cerrada', RESP, '2025-06-25', v3, ''],
  ['INT-020', '608216', 'Estructura', 'MUR-A-07', 'Arquitectura', 'L1_37_Med', 'C-4', 'Blanda', 25, 23, 'Baja', 'Cerrada', RESP, '2025-07-02', v4, ''],
  ['INT-021', '711731', 'Estructura', 'DUC-015', 'Ventilacion', 'Parking', 'A-6', 'Dura', 0, '', 'Alta', 'Abierta', RESP, '2025-07-02', v4, ''],
  ['INT-022', VB(6), 'Estructura', 'TUB-019', 'Hidrosanitaria', 'L1_37_Med', 'C-1', 'Blanda', 25, 16, 'Media', '', RESP, '2025-07-02', v4, ''],
  ['INT-023', '680685', 'Estructura', 'DUC-019', 'Ventilacion', 'Elevator Pit', 'A-6', 'Blanda', 25, 11, 'Media', 'Por revisar', RESP, '2025-07-02', v4, ''],
  ['INT-024', VB(7), 'Estructura', 'DUC-021', 'Ventilacion', 'L1_43_High', 'D-2', 'Dura', 0, '', 'ALTA', 'Abierta', RESP, '2025-07-02', v4, ''],
  ['INT-025', '711730', 'Estructura', 'TUB-021', 'Hidrosanitaria', 'Parking', 'A-7', 'Blanda', 25, 19, 'Media', 'Cerrado ', RESP, '02/07/2025', v4, ''],
  ['INT-026', '606099', 'Estructura', 'DUC-018', 'Ventilacion', 'Parking', 'B-6', 'Dura', 0, -10, 'Alta', 'Abierta', RESP, '2025-07-02', v4, ''],
  ['INT-027', V2(0), 'Estructura', 'DUC-028', 'Ventilacion', 'L2 TOS', 'C-2', 'Dura', 0, -6, 'Media', 'Cerrada', RESP, '2025-07-02', v4, ''],
  ['INT-028', '773528', 'Estructura', 'TUB-015', 'Hidrosanitaria', 'Parking', 'B-4', 'Blanda', 25, 14, 'Media', 'Abierta', RESP, '2025-06-25', v3, ''],
  ['INT-029', V2(1), 'Estructura', 'DUC-030', 'Ventilacion', 'L2 TOS', 'B-3', 'Dura', 0, -25, 'Alta', 'Abierta', RESP, '2025-07-02', v4, ''],
  ['INT-030', '630213', 'Estructura', 'CAN-05', 'Electrica', 'L1_37_Med', 'B-4', 'Blanda', 25, 17, 'Baja', 'Cerrada', RESP, '2025-07-02', v4, ''],
  ['INT-031', VB(8), 'Estructura', 'DUC-007', 'Ventilacion', 'L1_35_Low', 'C-5', 'Blanda', 25, 13, 'Media', 'Abierta', RESP, '2025-06-25', v3, ''],
];
if (I.length !== 32) throw new Error('interferencias: ' + I.length);
fs.writeFileSync(path.join(out, 'interferencias-manzana7.csv'), csvOut([HI, ...I]));
const altaNorm = s => ['alta', 'critica'].includes(s.trim().toLowerCase());
const abiertas = new Set(I.filter(r => altaNorm(r[10]) && r[11] === 'Abierta' && r[14] === v4).map(r => r[0]));
console.log('altas/criticas abiertas v4 sin repetidos:', abiertas.size, '| cerradas:', I.filter(r => r[11].trim().toLowerCase() === 'cerrada' || r[11].trim().toLowerCase() === 'cerrado').length, '| filas v3:', I.filter(r => r[14] === v3).length);
console.log('filtro exacto Alta+Abierta (todas las versiones, con repetidos):', I.filter(r => r[10] === 'Alta' && r[11] === 'Abierta').length);
const idsExport = new Set(E.map(r => r[0]));
console.log('interferencias cuyo elemento no existe en el export:', I.filter(r => !idsExport.has(r[1])).map(r => r[0] + '→' + r[1]).join(', '));

// ---------- cde-listado-manzana7.csv ----------
const HC = ['id_contenedor', 'nombre_archivo', 'tipo_documento', 'disciplina', 'estado', 'revision', 'fecha_estado', 'cargado_por', 'concepto_interventoria', 'aprobado_publicacion'];
const C = [
  ['M7-GEN-EIR-0001', 'M7-GEN-EIR-0001_Anexo-Tecnico-7-Requisitos-Informacion-BIM.pdf', 'Anexo tecnico', 'General', 'Publicado', '2.0', '2025-05-12', 'ADEP', '', 'ADEP'],
  ['M7-GEN-PEB-0001', 'M7-GEN-PEB-0001_Plan-Ejecucion-BIM.pdf', 'Plan de ejecucion BIM', 'General', 'Publicado', '1.1', '2025-05-30', RESP, 'Aprobado', 'ADEP'],
  ['M7-GEN-MID-0001', 'M7-GEN-MID-0001_Plan-Entregas-Informacion.xlsx', 'Plan de entregas', 'General', 'Publicado', '1.0', '2025-05-30', RESP, 'Aprobado', 'ADEP'],
  ['M7-GEO-INF-0001', 'M7-GEO-INF-0001_Estudio-Geotecnico.pdf', 'Informe', 'Geotecnia', 'Publicado', '1.0', '2025-04-20', RESP, 'Aprobado', 'ADEP'],
  ['M7-FED-MOD-0001', 'M7-FED-MOD-0001_Modelo-Federado.ifc', 'Modelo federado', 'Coordinacion', 'Archivado', 'MOD-FED-v2', '2025-06-06', RESP, 'Devuelto', ''],
  ['M7-FED-MOD-0001', 'M7-FED-MOD-0001_Modelo-Federado.ifc', 'Modelo federado', 'Coordinacion', 'Archivado', 'MOD-FED-v3', '2025-06-27', RESP, 'Aprobado con observaciones', ''],
  ['M7-FED-MOD-0001', 'M7-FED-MOD-0001_Modelo-Federado.ifc', 'Modelo federado', 'Coordinacion', 'Publicado', 'MOD-FED-v4', '2025-07-11', RESP, 'Aprobado', 'ADEP'],
  ['M7-FED-MOD-0001', 'M7-FED-MOD-0001_Modelo-Federado.ifc', 'Modelo federado', 'Coordinacion', 'Trabajo en curso', 'MOD-FED-v5', '2025-07-29', RESP, '', ''],
  ['M7-EST-MOD-0001', 'M7-EST-MOD-0001_Modelo-Estructural.rvt', 'Modelo de disciplina', 'Estructura', 'Compartido', 'v4', '2025-07-11', RESP, 'Aprobado', ''],
  ['M7-ARQ-MOD-0001', 'M7-ARQ-MOD-0001_Modelo-Arquitectonico.rvt', 'Modelo de disciplina', 'Arquitectura', 'Compartido', 'v4', '2025-07-11', RESP, 'Aprobado', ''],
  ['M7-EST-MEM-0001', 'M7-EST-MEM-0001_Memoria-de-Calculo.pdf', 'Memoria', 'Estructura', 'Compartido', '1.0', '2025-07-11', RESP, 'En revision', ''],
  ['M7-COO-INF-0001', 'M7-COO-INF-0001_Informe-Interferencias.bcf', 'Informe de interferencias', 'Coordinacion', 'Compartido', 'R01', '2025-07-01', RESP, 'Devuelto', ''],
  ['M7-COO-INF-0001', 'M7-COO-INF-0001_Informe-Interferencias.bcf', 'Informe de interferencias', 'Coordinacion', 'Compartido', 'R02', '2025-07-15', RESP, 'Pendiente', ''],
  ['M7-EST-PLN-0012', 'M7-EST-PLN-0012_Planta-Estructural-Sotano.pdf', 'Plano', 'Estructura', 'Publicado', 'P02', '2025-07-18', RESP, '', ''],
  ['M7-EST-PLN-0013', 'M7-EST-PLN-0013_Planta-Estructural-Nivel-1.pdf', 'Plano', 'Estructura', 'Compartido', 'P01', '2025-07-18', RESP, 'Aprobado', ''],
  ['', 'Planta sotano final v3 (2).dwg', 'Plano', '', 'Compartido', '', '2025-07-20', RESP, '', ''],
  ['M7-GEN-ICM-0001', 'M7-GEN-ICM-0001_Informe-Calidad-Modelo-H1.pdf', 'Informe de calidad', 'General', 'Publicado', '1.0', '2025-05-30', RESP, 'Aprobado', 'ADEP'],
  ['M7-GEN-ICM-0002', 'M7-GEN-ICM-0002_Informe-Calidad-Modelo-H2-parcial.pdf', 'Informe de calidad', 'General', 'Compartido', '1.0', '2025-07-22', 'svc-integracion', '', ''],
  ['M7-EST-LST-0001', 'M7-EST-LST-0001_Listado-Columnas-Sin-Resistencia.xlsx', 'Listado', 'Estructura', 'Trabajo en curso', '0.1', '2025-07-25', RESP, '', ''],
  ['M7-GEN-ACT-0014', 'M7-GEN-ACT-0014_Acta-Comite-14.pdf', 'Acta', 'General', 'Publicado', '1.0', '2025-06-18', 'ADEP', '', 'ADEP'],
  ['M7-GEN-ACT-0015', 'M7-GEN-ACT-0015_Acta-Comite-15.pdf', 'Acta', 'General', 'Publicado', '1.0', '2025-07-02', 'ADEP', '', 'ADEP'],
  ['M7-GEN-ACT-0016', 'M7-GEN-ACT-0016_Acta-Comite-16.pdf', 'Acta', 'General', 'Publicado', '1.0', '2025-07-16', 'ADEP', '', 'ADEP'],
];
if (C.length !== 22) throw new Error('cde: ' + C.length);
fs.writeFileSync(path.join(out, 'cde-listado-manzana7.csv'), csvOut([HC, ...C]));

// ---------- historico-costos-edificaciones.csv ----------
const HH = ['id_proyecto', 'anio_inicio', 'tipo_edificacion', 'area_construida_m2', 'num_niveles', 'sotano', 'num_sotanos', 'cimentacion', 'presupuesto_inicial_mcop', 'plazo_previsto_meses', 'costo_final_mcop', 'plazo_real_meses', 'num_otrosi', 'estado', 'observacion'];
const Hs = [];
for (let i = 1; i <= 40; i++) {
  const tipo = pick(['Mixto', 'Mixto', 'Oficinas', 'Equipamiento', 'Oficinas']);
  const sot = rnd() < 0.55;
  const nsot = sot ? (rnd() < 0.7 ? 1 : 2) : 0;
  const area = Math.round(3000 + rnd() * 13000);
  const niv = Math.round(3 + rnd() * 6);
  const cim = sot && rnd() < 0.5 ? 'Pilotes' : 'Zapatas';
  const pres = Math.round(area * (3.6 + rnd() * 1.2)); // ~ 3,6–4,8 millones por m²
  const plazo = Math.round(12 + area / 900 + rnd() * 6);
  const estado = i === 38 ? 'En ejecucion' : i === 39 ? 'En ejecucion' : i === 40 ? 'Suspendido' : 'Terminado';
  const anio = 2015 + Math.floor(rnd() * 8);
  let sobre = sot ? 0.24 + (rnd() - 0.5) * 0.16 : 0.12 + (rnd() - 0.5) * 0.10;
  if (sobre < 0.02) sobre = 0.02 + rnd() * 0.02;
  const costo = estado === 'Terminado' ? Math.round(pres * (1 + sobre)) : '';
  const plazoReal = estado === 'Terminado' ? Math.round(plazo * (1 + sobre * 1.3 + rnd() * 0.1)) : '';
  const otrosi = estado === 'Terminado' ? Math.max(1, Math.round(sobre * 30 + (rnd() - 0.5) * 0.8)) : Math.round(rnd() * 2);
  Hs.push(['EDI-' + String(i).padStart(2, '0'), anio, tipo, area, niv, sot ? 'Si' : 'No', nsot, cim, pres, plazo, costo, plazoReal, otrosi, estado, estado === 'Suspendido' ? 'Suspendido por redistribucion presupuestal' : '']);
}
fs.writeFileSync(path.join(out, 'historico-costos-edificaciones.csv'), csvOut([HH, ...Hs]));
const T = Hs.filter(r => r[13] === 'Terminado');
const sobreDe = r => (r[10] - r[8]) / r[8];
const conS = T.filter(r => r[5] === 'Si'), sinS = T.filter(r => r[5] === 'No');
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
console.log('terminados:', T.length, '| sobre presupuesto:', T.filter(r => r[10] > r[8]).length, '| >20%:', T.filter(r => sobreDe(r) > 0.2).length);
console.log('sobrecosto medio con sotano:', (mean(conS.map(sobreDe)) * 100).toFixed(1), '% | sin sotano:', (mean(sinS.map(sobreDe)) * 100).toFixed(1), '%');
function corr(a, b) { const ma = mean(a), mb = mean(b); let n = 0, da = 0, db = 0; for (let i = 0; i < a.length; i++) { n += (a[i] - ma) * (b[i] - mb); da += (a[i] - ma) ** 2; db += (b[i] - mb) ** 2; } return n / Math.sqrt(da * db); }
console.log('corr(otrosi, sobrecosto):', corr(T.map(r => r[12]), T.map(sobreDe)).toFixed(3), '| corr(area, sobrecosto):', corr(T.map(r => r[3]), T.map(sobreDe)).toFixed(3));
// comparables: con sótano y área del Manzana 7 (9.600 m²) ±20 % (la ventana que usa el deck)
const comp = T.filter(r => r[5] === 'Si' && r[3] >= 9600 * 0.8 && r[3] <= 9600 * 1.2).map(sobreDe).sort((a, b) => a - b);
const k = comp.length >= 10 ? Math.round(comp.length * 0.1) : 0; // con pocos casos no se recorta
const band = comp.slice(k, comp.length - k);
const P = 38500;
console.log('comparables:', comp.length, '| recorte:', k, '| quedan:', band.length, '| banda sobre', P, ':', Math.round(P * (1 + band[0])), '-', Math.round(P * (1 + band[band.length - 1])), '| proporcion:', (band.length / comp.length).toFixed(2));

// ---------- copias en formatos de oficina ----------
const w = (n, b) => fs.writeFileSync(path.join(out, n), b);
w('elementos-manzana7.xlsx', ooxml.xlsx([{ name: 'Elementos', rows: [H, ...E] }], { title: 'Export de elementos estructurales - sotano y nivel 1', creator: 'Julian Mora', created: '2025-07-22T14:05:00Z' }));
w('interferencias-manzana7.xlsx', ooxml.xlsx([{ name: 'Interferencias', rows: [HI, ...I] }], { title: 'Informe de interferencias R02 - MOD-FED-v4', creator: 'Julian Mora', created: '2025-07-15T11:20:00Z' }));
w('cde-listado-manzana7.xlsx', ooxml.xlsx([{ name: 'Contenedores', rows: [HC, ...C] }], { title: 'Listado del CDE al 31/07/2025', creator: 'svc-integracion', created: '2025-07-31T23:59:00Z' }));
w('historico-costos-edificaciones.xlsx', ooxml.xlsx([{ name: 'Edificaciones', rows: [HH, ...Hs] }], { title: 'Historico de edificaciones - presupuesto y ejecucion', creator: 'ADEP - Subdireccion de Planeacion', created: '2025-03-10T16:30:00Z' }));
const md = n => fs.readFileSync(path.join(out, n), 'utf8');
w('anexo-tecnico-7-fragmento.docx', ooxml.docx(md('pliego-anexo-tecnico-fragmento.md'), { title: 'Anexo Tecnico 7 - Requisitos de Informacion BIM (fragmento)', creator: 'ADEP', footer: 'Contrato ADEP-CO-2025-0231 · Anexo Técnico 7 · Versión 2.0', created: '2025-05-12T09:00:00Z' }));
w('actas-comite-14-15-16.docx', ooxml.docx(md('actas-comite-fragmento.md'), { title: 'Actas de Comite de Seguimiento BIM 14, 15 y 16', creator: 'ADEP', footer: 'Contrato ADEP-CO-2025-0231 · Comité de Seguimiento BIM', created: '2025-07-16T12:10:00Z' }));
w('catalogo-reglas-calidad.docx', ooxml.docx(md('catalogo-reglas-calidad.md'), { title: 'Catalogo de reglas de calidad - Edificio Manzana 7', creator: 'ADEP - Gestion de Informacion', footer: 'Edificio Manzana 7 · Catálogo de reglas de calidad · Versión 1.0', created: '2026-10-20T10:00:00Z' }));

// Presentación del Consorcio al comité 16: lo que el contratista dijo de la entrega parcial.
// Trae afirmaciones que el export desmiente a propósito: resistencia declarada al 100 %, 11
// interferencias altas abiertas (filtro exacto por 'Alta' + 'Abierta') y columnas contadas por filas.
const altasExacto = I.filter(r => r[10] === 'Alta' && r[11] === 'Abierta').length;
const porSev = s => I.filter(r => r[10] === s).length;
const abiertasSev = s => I.filter(r => r[10] === s && r[11] === 'Abierta').length;
const nCat = c => String(E.filter(r => r[1].trim().toLowerCase() === c).length);
w('presentacion-comite-16-entrega-h2.pptx', ooxml.pptx([
  { cover: true, kicker: 'Comité de Seguimiento BIM · Sesión N.º 16 · 16 de julio de 2025', title: 'Edificio Manzana 7 · Entrega parcial del hito H-2', bullets: ['Consorcio Páramo · Coordinación BIM', 'Contrato ADEP-CO-2025-0231 · Agencia Distrital de Edificaciones Públicas'] },
  { kicker: 'Alcance', title: 'Qué se entrega en esta parcial', bullets: ['Modelo estructural del **sótano y el nivel 1**, sobre el modelo federado **MOD-FED-v4** publicado el 11 de julio.', 'Export de elementos radicado en el CDE junto con el informe de calidad H-2 parcial.', 'Nivel de información conforme al Acta N.º 14: LOD 350 en elementos principales, LOD 300 en vigas secundarias y viguetas.'], table: [['Elemento', 'Registros en el export', 'Nivel de información'], ['Columnas (concreto y acero)', nCat('pilares estructurales'), 'LOD 350'], ['Muros de contención', nCat('muros'), 'LOD 350'], ['Cimentación: pilotes, dados, zapatas y losas', nCat('cimentacion estructural'), 'LOD 350'], ['Vigas de concreto del nivel 1', nCat('armazon estructural'), 'LOD 350'], ['Losas del sótano y el nivel 1', nCat('suelos'), 'LOD 300']] },
  { kicker: 'Calidad del modelo', title: 'Cumplimiento del capítulo 4 del Anexo Técnico 7', bullets: ['**Resistencia del concreto declarada en el 100 %** de los elementos estructurales principales (numeral 4.3.1).', 'Código de clasificación asignado en la totalidad de los elementos (numeral 4.4.2).', 'Nomenclatura de archivos conforme al PEB aprobado (numeral 4.4.1).', 'Unidades en milímetros en el modelo de detalle (numeral 4.2.2).'], note: 'Fuente: informe de calidad del modelo H-2 parcial, M7-GEN-ICM-0002.' },
  { kicker: 'Coordinación', title: 'Resultado de la segunda ronda de interferencias', bullets: ['Informe **R02** radicado el 15 de julio, ejecutado sobre **MOD-FED-v4** (subsana la observación del Acta N.º 15).', 'Ninguna interferencia pendiente compromete el hito según el numeral 5.5.3 una vez cerradas las altas en curso.'], table: [['Severidad', 'Registros', 'Abiertas'], ['Alta', String(porSev('Alta')), String(altasExacto)], ['Media', String(porSev('Media')), String(abiertasSev('Media'))], ['Baja', String(porSev('Baja')), String(abiertasSev('Baja'))]], note: 'Conteo sobre el informe R02 con filtro por severidad y estado.' },
  { kicker: 'Solicitud', title: 'Ajuste del plazo de radicación del hito H-2', bullets: ['Se identificó una diferencia entre el modelo de autoría y el export entregado, atribuible al proceso de exportación.', 'Se solicita trasladar la radicación del hito H-2 del 30 de septiembre al **24 de octubre de 2025**.', 'El Consorcio radicará el listado detallado de elementos observados en un plazo de cinco días hábiles.'] },
  { kicker: 'Próximos pasos', title: 'Compromisos propuestos', table: [['N.º', 'Compromiso', 'Plazo'], ['1', 'Radicar listado de columnas observadas por la Interventoría', '5 días hábiles'], ['2', 'Corregir el campo de código de clasificación', 'Antes de H-2'], ['3', 'Verificar y documentar el proceso de exportación', 'Antes de H-2'], ['4', 'Resolver la ubicación de las columnas contiguas a la rampa vehicular', 'Antes de H-2']] },
], { title: 'Entrega parcial H-2 - Comite 16', creator: 'Julian Mora - Consorcio Paramo', footer: 'Consorcio Páramo · Edificio Manzana 7 · Comité de Seguimiento BIM N.º 16 · 16/07/2025', created: '2025-07-15T18:40:00Z' }));
console.log('copias de oficina: 4 xlsx, 3 docx, 1 pptx | altas abiertas con filtro exacto:', altasExacto, '| columnas que dice la presentacion:', nCat('pilares estructurales'));

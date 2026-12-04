// Escritor mínimo de archivos de Office (docx, xlsx, pptx) sin dependencias: arma el zip a mano
// y escribe el XML justo para que Word, Excel y PowerPoint los abran sin reparar.
// Lo usa generar-expediente.js para producir las copias "reales" del expediente del Manzana 7.
const zlib = require('zlib');

// ---------- zip ----------
const CRC = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t.push(c >>> 0); } return t; })();
function crc32(buf) { let c = 0xffffffff; for (let i = 0; i < buf.length; i++) c = CRC[(c ^ buf[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
function dosTime(d) { return ((d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1)) & 0xffff; }
function dosDate(d) { return (((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate()) & 0xffff; }

// files: [{ name, data: string|Buffer }] -> Buffer
function zip(files, date = new Date(2025, 6, 16, 9, 30, 0)) {
  const locals = [], centrals = [];
  let offset = 0;
  for (const f of files) {
    const name = Buffer.from(f.name, 'utf8');
    const raw = Buffer.isBuffer(f.data) ? f.data : Buffer.from(f.data, 'utf8');
    const comp = zlib.deflateRawSync(raw, { level: 9 });
    const crc = crc32(raw);
    const h = Buffer.alloc(30);
    h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(0x0800, 6); h.writeUInt16LE(8, 8);
    h.writeUInt16LE(dosTime(date), 10); h.writeUInt16LE(dosDate(date), 12); h.writeUInt32LE(crc, 14);
    h.writeUInt32LE(comp.length, 18); h.writeUInt32LE(raw.length, 22); h.writeUInt16LE(name.length, 26); h.writeUInt16LE(0, 28);
    locals.push(h, name, comp);
    const c = Buffer.alloc(46);
    c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); c.writeUInt16LE(20, 6); c.writeUInt16LE(0x0800, 8); c.writeUInt16LE(8, 10);
    c.writeUInt16LE(dosTime(date), 12); c.writeUInt16LE(dosDate(date), 14); c.writeUInt32LE(crc, 16);
    c.writeUInt32LE(comp.length, 20); c.writeUInt32LE(raw.length, 24); c.writeUInt16LE(name.length, 28);
    c.writeUInt16LE(0, 30); c.writeUInt16LE(0, 32); c.writeUInt16LE(0, 34); c.writeUInt16LE(0, 36); c.writeUInt32LE(0, 38); c.writeUInt32LE(offset, 42);
    centrals.push(c, name);
    offset += h.length + name.length + comp.length;
  }
  const cd = Buffer.concat(centrals);
  const e = Buffer.alloc(22);
  e.writeUInt32LE(0x06054b50, 0); e.writeUInt16LE(0, 4); e.writeUInt16LE(0, 6); e.writeUInt16LE(files.length, 8); e.writeUInt16LE(files.length, 10);
  e.writeUInt32LE(cd.length, 12); e.writeUInt32LE(offset, 16); e.writeUInt16LE(0, 20);
  return Buffer.concat([...locals, cd, e]);
}

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const XML = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
const RELS = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const PKG = 'http://schemas.openxmlformats.org/package/2006/relationships';
function rels(list) {
  return XML + `<Relationships xmlns="${PKG}">` + list.map((r, i) => `<Relationship Id="${r.id || 'rId' + (i + 1)}" Type="${RELS}/${r.type}" Target="${r.target}"/>`).join('') + '</Relationships>';
}
function coreProps({ title, creator, created }) {
  return XML + `<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${esc(title)}</dc:title><dc:creator>${esc(creator)}</dc:creator><cp:lastModifiedBy>${esc(creator)}</cp:lastModifiedBy><dcterms:created xsi:type="dcterms:W3CDTF">${created}</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">${created}</dcterms:modified></cp:coreProperties>`;
}
function appProps(app) {
  return XML + `<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"><Application>${esc(app)}</Application></Properties>`;
}

// ---------- docx desde Markdown ----------
// Soporta: # ## ###, párrafos, > citas, - listas (anidadas por sangría), tablas |, --- (salto de
// página), **negrita**, *cursiva*, `código`. Una línea que empieza con **Algo:** es párrafo propio.
const W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
function runs(text, base = '') {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g).filter(Boolean);
  return parts.map(p => {
    let pr = base, t = p;
    if (p.startsWith('**')) { pr += '<w:b/>'; t = p.slice(2, -2); }
    else if (p.startsWith('`')) { pr += '<w:rFonts w:ascii="Consolas" w:hAnsi="Consolas"/><w:sz w:val="20"/>'; t = p.slice(1, -1); }
    else if (p.startsWith('*')) { pr += '<w:i/>'; t = p.slice(1, -1); }
    return `<w:r>${pr ? '<w:rPr>' + pr + '</w:rPr>' : ''}<w:t xml:space="preserve">${esc(t)}</w:t></w:r>`;
  }).join('');
}
function para(text, style, extra = '', base = '') {
  return `<w:p><w:pPr>${style ? `<w:pStyle w:val="${style}"/>` : ''}${extra}</w:pPr>${runs(text, base)}</w:p>`;
}
function mdToDocxBody(md) {
  const lines = md.replace(/\r/g, '').split('\n');
  const out = [];
  let i = 0, titleDone = false, lastBreak = 0;
  const flushPara = buf => { if (buf.length) out.push(para(buf.join(' '), null, '<w:jc w:val="both"/>')); };
  let buf = [];
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { flushPara(buf); buf = []; i++; continue; }
    if (l === '---') {
      // salto de página solo cuando separa secciones grandes (lo que sigue es un ## y ya hay
      // bastante contenido en la página); si no, una línea horizontal
      flushPara(buf); buf = [];
      const next = lines.slice(i + 1).find(x => x.trim());
      if (next && next.startsWith('## ') && out.length - lastBreak > 12) { out.push('<w:p><w:r><w:br w:type="page"/></w:r></w:p>'); lastBreak = out.length; }
      else out.push('<w:p><w:pPr><w:pBdr><w:bottom w:val="single" w:sz="6" w:space="1" w:color="BFBFBF"/></w:pBdr><w:spacing w:before="120" w:after="240"/></w:pPr></w:p>');
      i++; continue;
    }
    const h = l.match(/^(#{1,3}) (.*)$/);
    if (h) {
      flushPara(buf); buf = [];
      const lvl = h[1].length;
      out.push(para(h[2].replace(/\*\*/g, ''), lvl === 1 && !titleDone ? 'Title' : 'Heading' + lvl));
      if (lvl === 1) titleDone = true;
      i++; continue;
    }
    if (l.startsWith('>')) {
      flushPara(buf); buf = [];
      const q = [];
      while (i < lines.length && lines[i].startsWith('>')) { q.push(lines[i].replace(/^>\s?/, '')); i++; }
      out.push(para(q.join(' ').trim(), 'Quote'));
      continue;
    }
    if (l.startsWith('|')) {
      flushPara(buf); buf = [];
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) { rows.push(lines[i]); i++; }
      const cells = rows.filter(r => !/^\|[\s:|-]+\|$/.test(r)).map(r => r.slice(1, -1).split('|').map(c => c.trim()));
      const n = Math.max(...cells.map(r => r.length));
      const wcol = Math.floor(9638 / n);
      let t = `<w:tbl><w:tblPr><w:tblStyle w:val="TableGrid"/><w:tblW w:w="5000" w:type="pct"/><w:tblLook w:val="04A0"/></w:tblPr><w:tblGrid>${'<w:gridCol w:w="' + wcol + '"/>'.repeat(n)}</w:tblGrid>`;
      cells.forEach((r, ri) => {
        t += `<w:tr>${ri === 0 ? '<w:trPr><w:tblHeader/></w:trPr>' : ''}`;
        for (let c = 0; c < n; c++) {
          const txt = r[c] || '';
          t += `<w:tc><w:tcPr><w:tcW w:w="${wcol}" w:type="dxa"/>${ri === 0 ? '<w:shd w:val="clear" w:color="auto" w:fill="D9E2F3"/>' : ''}</w:tcPr>${para(txt, null, '<w:spacing w:after="40"/>', ri === 0 ? '<w:b/>' : '')}</w:tc>`;
        }
        t += '</w:tr>';
      });
      out.push(t + '</w:tbl>', '<w:p/>');
      continue;
    }
    const li = l.match(/^(\s*)- (.*)$/);
    if (li) {
      flushPara(buf); buf = [];
      const lvl = Math.floor(li[1].length / 2);
      let txt = li[2];
      while (i + 1 < lines.length && /^\s{2,}\S/.test(lines[i + 1]) && !/^\s*- /.test(lines[i + 1])) { txt += ' ' + lines[++i].trim(); }
      const ind = 567 + lvl * 400;
      out.push(`<w:p><w:pPr><w:spacing w:after="60"/><w:ind w:left="${ind}" w:hanging="284"/></w:pPr><w:r><w:t xml:space="preserve">${lvl ? '–' : '•'}\t</w:t></w:r>${runs(txt)}</w:p>`);
      i++; continue;
    }
    if (/^\*\*[^*]+:\*\*/.test(l)) { flushPara(buf); buf = []; out.push(para(l, null, '<w:spacing w:after="40"/>')); i++; continue; }
    buf.push(l.trim()); i++;
  }
  flushPara(buf);
  return out.join('');
}
function docx(md, { title, creator, footer, created = '2025-05-12T09:00:00Z' }) {
  const body = mdToDocxBody(md);
  const document = XML + `<w:document xmlns:w="${W}" xmlns:r="${RELS}"><w:body>${body}<w:sectPr><w:footerReference w:type="default" r:id="rId2"/><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1418" w:right="1418" w:bottom="1418" w:left="1418" w:header="709" w:footer="709" w:gutter="0"/></w:sectPr></w:body></w:document>`;
  const styles = XML + `<w:styles xmlns:w="${W}"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:sz w:val="21"/><w:lang w:val="es-CO"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="140" w:line="264" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>` +
    `<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>` +
    `<w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:spacing w:after="240"/><w:pBdr><w:bottom w:val="single" w:sz="8" w:space="4" w:color="1F3864"/></w:pBdr></w:pPr><w:rPr><w:b/><w:color w:val="1F3864"/><w:sz w:val="40"/></w:rPr></w:style>` +
    `<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="360" w:after="160"/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:color w:val="1F3864"/><w:sz w:val="30"/></w:rPr></w:style>` +
    `<w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="280" w:after="120"/><w:outlineLvl w:val="1"/></w:pPr><w:rPr><w:b/><w:color w:val="2F5496"/><w:sz w:val="26"/></w:rPr></w:style>` +
    `<w:style w:type="paragraph" w:styleId="Heading3"><w:name w:val="heading 3"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="200" w:after="80"/><w:outlineLvl w:val="2"/></w:pPr><w:rPr><w:b/><w:sz w:val="22"/></w:rPr></w:style>` +
    `<w:style w:type="paragraph" w:styleId="Quote"><w:name w:val="Quote"/><w:basedOn w:val="Normal"/><w:qFormat/><w:pPr><w:pBdr><w:left w:val="single" w:sz="18" w:space="8" w:color="BFBFBF"/></w:pBdr><w:shd w:val="clear" w:color="auto" w:fill="F2F2F2"/><w:ind w:left="284"/></w:pPr><w:rPr><w:i/><w:color w:val="404040"/><w:sz w:val="20"/></w:rPr></w:style>` +
    `<w:style w:type="paragraph" w:styleId="Footer"><w:name w:val="footer"/><w:basedOn w:val="Normal"/><w:pPr><w:jc w:val="center"/><w:spacing w:after="0"/></w:pPr><w:rPr><w:color w:val="808080"/><w:sz w:val="16"/></w:rPr></w:style>` +
    `<w:style w:type="table" w:styleId="TableGrid"><w:name w:val="Table Grid"/><w:tblPr><w:tblBorders><w:top w:val="single" w:sz="4" w:color="BFBFBF"/><w:left w:val="single" w:sz="4" w:color="BFBFBF"/><w:bottom w:val="single" w:sz="4" w:color="BFBFBF"/><w:right w:val="single" w:sz="4" w:color="BFBFBF"/><w:insideH w:val="single" w:sz="4" w:color="BFBFBF"/><w:insideV w:val="single" w:sz="4" w:color="BFBFBF"/></w:tblBorders><w:tblCellMar><w:left w:w="80" w:type="dxa"/><w:right w:w="80" w:type="dxa"/></w:tblCellMar></w:tblPr><w:rPr><w:sz w:val="18"/></w:rPr></w:style></w:styles>`;
  const footerXml = XML + `<w:ftr xmlns:w="${W}"><w:p><w:pPr><w:pStyle w:val="Footer"/></w:pPr><w:r><w:t xml:space="preserve">${esc(footer)} · Página </w:t></w:r><w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText xml:space="preserve"> PAGE </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:t>1</w:t></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r></w:p></w:ftr>`;
  const ct = XML + `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/><Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/></Types>`;
  return zip([
    { name: '[Content_Types].xml', data: ct },
    { name: '_rels/.rels', data: rels([{ type: 'officeDocument', target: 'word/document.xml' }, { type: 'metadata/core-properties', target: 'docProps/core.xml' }, { type: 'extended-properties', target: 'docProps/app.xml' }]).replace('officeDocument/2006/relationships/metadata/core-properties', 'package/2006/relationships/metadata/core-properties') },
    { name: 'docProps/core.xml', data: coreProps({ title, creator, created }) },
    { name: 'docProps/app.xml', data: appProps('Microsoft Office Word') },
    { name: 'word/document.xml', data: document },
    { name: 'word/styles.xml', data: styles },
    { name: 'word/footer1.xml', data: footerXml },
    { name: 'word/_rels/document.xml.rels', data: rels([{ type: 'styles', target: 'styles.xml' }, { type: 'footer', target: 'footer1.xml' }]) },
  ]);
}

// ---------- xlsx desde filas ----------
// sheets: [{ name, rows: [[...], ...] }]; la primera fila es encabezado (negrita, relleno, filtro, fija).
function colName(n) { let s = ''; n++; while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; }
function xlsx(sheets, { title, creator, created = '2025-07-22T15:12:00Z' }) {
  const isNum = v => typeof v === 'number' || (typeof v === 'string' && /^-?\d+(\.\d+)?$/.test(v) && !/^0\d/.test(v));
  const sheetXml = s => {
    const rows = s.rows;
    const n = Math.max(...rows.map(r => r.length));
    const widths = [];
    for (let c = 0; c < n; c++) widths.push(Math.min(60, Math.max(8, ...rows.map(r => String(r[c] == null ? '' : r[c]).length + 2))));
    let x = XML + `<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="${RELS}"><sheetViews><sheetView workbookViewId="0"${s === sheets[0] ? ' tabSelected="1"' : ''}><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"/><cols>`;
    widths.forEach((w, c) => { x += `<col min="${c + 1}" max="${c + 1}" width="${w}" customWidth="1"/>`; });
    x += '</cols><sheetData>';
    rows.forEach((r, ri) => {
      x += `<row r="${ri + 1}">`;
      r.forEach((v, c) => {
        if (v == null || v === '') return;
        const ref = colName(c) + (ri + 1);
        if (ri === 0) x += `<c r="${ref}" s="1" t="inlineStr"><is><t xml:space="preserve">${esc(v)}</t></is></c>`;
        else if (isNum(v)) x += `<c r="${ref}"><v>${v}</v></c>`;
        else x += `<c r="${ref}" t="inlineStr"><is><t xml:space="preserve">${esc(v)}</t></is></c>`;
      });
      x += '</row>';
    });
    x += `</sheetData><autoFilter ref="A1:${colName(n - 1)}${rows.length}"/><pageMargins left="0.5" right="0.5" top="0.75" bottom="0.75" header="0.3" footer="0.3"/></worksheet>`;
    return x;
  };
  const workbook = XML + `<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="${RELS}"><bookViews><workbookView xWindow="0" yWindow="0" windowWidth="24000" windowHeight="12000"/></bookViews><sheets>${sheets.map((s, i) => `<sheet name="${esc(s.name)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets><definedNames>${sheets.map((s, i) => `<definedName name="_xlnm._FilterDatabase" localSheetId="${i}" hidden="1">'${esc(s.name)}'!$A$1:$${colName(Math.max(...s.rows.map(r => r.length)) - 1)}$${s.rows.length}</definedName>`).join('')}</definedNames></workbook>`;
  const styles = XML + `<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="10"/><name val="Arial"/></font><font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Arial"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF1F3864"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
  const ct = XML + `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((s, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/><Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/></Types>`;
  const files = [
    { name: '[Content_Types].xml', data: ct },
    { name: '_rels/.rels', data: rels([{ type: 'officeDocument', target: 'xl/workbook.xml' }, { type: 'metadata/core-properties', target: 'docProps/core.xml' }, { type: 'extended-properties', target: 'docProps/app.xml' }]).replace('officeDocument/2006/relationships/metadata/core-properties', 'package/2006/relationships/metadata/core-properties') },
    { name: 'docProps/core.xml', data: coreProps({ title, creator, created }) },
    { name: 'docProps/app.xml', data: appProps('Microsoft Excel') },
    { name: 'xl/workbook.xml', data: workbook },
    { name: 'xl/styles.xml', data: styles },
    { name: 'xl/_rels/workbook.xml.rels', data: rels([...sheets.map((s, i) => ({ type: 'worksheet', target: `worksheets/sheet${i + 1}.xml` })), { id: 'rId' + (sheets.length + 1), type: 'styles', target: 'styles.xml' }]) },
  ];
  sheets.forEach((s, i) => files.push({ name: `xl/worksheets/sheet${i + 1}.xml`, data: sheetXml(s) }));
  return zip(files);
}

// ---------- pptx desde una lista de láminas ----------
// slides: [{ title, kicker?, bullets?: [string], table?: [[...]], note?: string, cover?: true }]
const A = 'http://schemas.openxmlformats.org/drawingml/2006/main';
const P = 'http://schemas.openxmlformats.org/presentationml/2006/main';
const CX = 12192000, CY = 6858000;
function pptx(slides, { title, creator, footer, created = '2025-07-15T18:40:00Z', color = '1F3864' }) {
  let sid = 1;
  const sp = (x, y, w, h, paras, { fill, size = 1800, bold, color: col = '262626', anchor = 't', bullets } = {}) => {
    const ps = paras.map(t => {
      const b = bullets ? '<a:buFont typeface="Arial"/><a:buChar char="•"/>' : '<a:buNone/>';
      const pPr = `<a:pPr${bullets ? ' marL="285750" indent="-285750"' : ''}><a:spcBef><a:spcPts val="600"/></a:spcBef>${b}</a:pPr>`;
      const rs = t.split(/(\*\*[^*]+\*\*)/g).filter(Boolean).map(s => {
        const bb = s.startsWith('**'); const tx = bb ? s.slice(2, -2) : s;
        return `<a:r><a:rPr lang="es-CO" sz="${size}"${bold || bb ? ' b="1"' : ''}><a:solidFill><a:srgbClr val="${col}"/></a:solidFill><a:latin typeface="Arial"/></a:rPr><a:t>${esc(tx)}</a:t></a:r>`;
      }).join('');
      return `<a:p>${pPr}${rs}</a:p>`;
    }).join('');
    return `<p:sp><p:nvSpPr><p:cNvPr id="${++sid}" name="Cuadro ${sid}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="${x}" y="${y}"/><a:ext cx="${w}" cy="${h}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom>${fill ? `<a:solidFill><a:srgbClr val="${fill}"/></a:solidFill>` : '<a:noFill/>'}</p:spPr><p:txBody><a:bodyPr wrap="square" lIns="91440" tIns="45720" rIns="91440" bIns="45720" anchor="${anchor}"><a:normAutofit/></a:bodyPr><a:lstStyle/>${ps}</p:txBody></p:sp>`;
  };
  const table = (x, y, w, rows) => {
    const n = Math.max(...rows.map(r => r.length));
    const cw = Math.floor(w / n), rh = 370840;
    const tr = rows.map((r, ri) => `<a:tr h="${rh}">` + Array.from({ length: n }, (_, c) => `<a:tc><a:txBody><a:bodyPr/><a:lstStyle/><a:p><a:r><a:rPr lang="es-CO" sz="1400"${ri === 0 ? ' b="1"' : ''}><a:solidFill><a:srgbClr val="${ri === 0 ? 'FFFFFF' : '262626'}"/></a:solidFill><a:latin typeface="Arial"/></a:rPr><a:t>${esc(r[c] == null ? '' : r[c])}</a:t></a:r></a:p></a:txBody><a:tcPr><a:lnL w="6350"><a:solidFill><a:srgbClr val="BFBFBF"/></a:solidFill></a:lnL><a:lnR w="6350"><a:solidFill><a:srgbClr val="BFBFBF"/></a:solidFill></a:lnR><a:lnT w="6350"><a:solidFill><a:srgbClr val="BFBFBF"/></a:solidFill></a:lnT><a:lnB w="6350"><a:solidFill><a:srgbClr val="BFBFBF"/></a:solidFill></a:lnB>${ri === 0 ? `<a:solidFill><a:srgbClr val="${color}"/></a:solidFill>` : ri % 2 ? '<a:solidFill><a:srgbClr val="F2F2F2"/></a:solidFill>' : ''}</a:tcPr></a:tc>`).join('') + '</a:tr>').join('');
    return `<p:graphicFrame><p:nvGraphicFramePr><p:cNvPr id="${++sid}" name="Tabla ${sid}"/><p:cNvGraphicFramePr><a:graphicFrameLocks noGrp="1"/></p:cNvGraphicFramePr><p:nvPr/></p:nvGraphicFramePr><p:xfrm><a:off x="${x}" y="${y}"/><a:ext cx="${cw * n}" cy="${rh * rows.length}"/></p:xfrm><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/table"><a:tbl><a:tblPr firstRow="1" bandRow="1"/><a:tblGrid>${`<a:gridCol w="${cw}"/>`.repeat(n)}</a:tblGrid>${tr}</a:tbl></a:graphicData></a:graphic></p:graphicFrame>`;
  };
  const slideXml = (s, idx) => {
    sid = 1;
    let shapes = '';
    if (s.cover) {
      shapes += sp(0, 0, CX, CY, [''], { fill: color });
      shapes += sp(838200, 1900000, 10515600, 600000, [s.kicker || ''], { size: 1600, color: 'BFD2EA' });
      shapes += sp(838200, 2500000, 10515600, 1500000, [s.title], { size: 4000, bold: true, color: 'FFFFFF' });
      shapes += sp(838200, 4200000, 10515600, 1200000, s.bullets || [], { size: 1800, color: 'FFFFFF' });
    } else {
      shapes += sp(0, 0, CX, 1143000, [''], { fill: color });
      shapes += sp(838200, 180000, 10515600, 380000, [s.kicker || ''], { size: 1200, color: 'BFD2EA' });
      shapes += sp(838200, 480000, 10515600, 600000, [s.title], { size: 2800, bold: true, color: 'FFFFFF', anchor: 'ctr' });
      let y = 1450000;
      if (s.bullets && s.bullets.length) { const h = s.table ? 1800000 : 4400000; shapes += sp(838200, y, 10515600, h, s.bullets, { bullets: true, size: 1800 }); y += h + 100000; }
      if (s.table) shapes += table(838200, y, 10515600, s.table);
      if (s.note) shapes += sp(838200, 5700000, 10515600, 500000, [s.note], { size: 1200, color: '7F7F7F' });
    }
    shapes += sp(838200, 6350000, 8000000, 350000, [footer], { size: 1000, color: '7F7F7F' });
    shapes += sp(10500000, 6350000, 900000, 350000, [String(idx + 1)], { size: 1000, color: '7F7F7F' });
    return XML + `<p:sld xmlns:a="${A}" xmlns:r="${RELS}" xmlns:p="${P}"><p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>${shapes}</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>`;
  };
  const tree = '<p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr></p:spTree></p:cSld>';
  const master = XML + `<p:sldMaster xmlns:a="${A}" xmlns:r="${RELS}" xmlns:p="${P}">${tree.replace('<p:cSld>', '<p:cSld><p:bg><p:bgPr><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill><a:effectLst/></p:bgPr></p:bg>')}<p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst><p:txStyles><p:titleStyle><a:lvl1pPr><a:defRPr sz="2800"><a:latin typeface="Arial"/></a:defRPr></a:lvl1pPr></p:titleStyle><p:bodyStyle><a:lvl1pPr><a:defRPr sz="1800"><a:latin typeface="Arial"/></a:defRPr></a:lvl1pPr></p:bodyStyle><p:otherStyle><a:lvl1pPr><a:defRPr sz="1800"><a:latin typeface="Arial"/></a:defRPr></a:lvl1pPr></p:otherStyle></p:txStyles></p:sldMaster>`;
  const layout = XML + `<p:sldLayout xmlns:a="${A}" xmlns:r="${RELS}" xmlns:p="${P}" type="blank" preserve="1">${tree.replace('<p:cSld>', '<p:cSld name="En blanco">')}<p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>`;
  const fill3 = '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>'.repeat(3);
  const theme = XML + `<a:theme xmlns:a="${A}" name="Expediente"><a:themeElements><a:clrScheme name="Expediente"><a:dk1><a:srgbClr val="000000"/></a:dk1><a:lt1><a:srgbClr val="FFFFFF"/></a:lt1><a:dk2><a:srgbClr val="1F3864"/></a:dk2><a:lt2><a:srgbClr val="EEECE1"/></a:lt2><a:accent1><a:srgbClr val="2F5496"/></a:accent1><a:accent2><a:srgbClr val="C55A11"/></a:accent2><a:accent3><a:srgbClr val="7F7F7F"/></a:accent3><a:accent4><a:srgbClr val="BF9000"/></a:accent4><a:accent5><a:srgbClr val="4472C4"/></a:accent5><a:accent6><a:srgbClr val="70AD47"/></a:accent6><a:hlink><a:srgbClr val="0563C1"/></a:hlink><a:folHlink><a:srgbClr val="954F72"/></a:folHlink></a:clrScheme><a:fontScheme name="Expediente"><a:majorFont><a:latin typeface="Arial"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont><a:minorFont><a:latin typeface="Arial"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont></a:fontScheme><a:fmtScheme name="Expediente"><a:fillStyleLst>${fill3}</a:fillStyleLst><a:lnStyleLst><a:ln w="6350"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="12700"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="19050"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln></a:lnStyleLst><a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst><a:bgFillStyleLst>${fill3}</a:bgFillStyleLst></a:fmtScheme></a:themeElements></a:theme>`;
  const presentation = XML + `<p:presentation xmlns:a="${A}" xmlns:r="${RELS}" xmlns:p="${P}" saveSubsetFonts="1"><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:sldIdLst>${slides.map((s, i) => `<p:sldId id="${256 + i}" r:id="rId${i + 3}"/>`).join('')}</p:sldIdLst><p:sldSz cx="${CX}" cy="${CY}"/><p:notesSz cx="6858000" cy="9144000"/><p:defaultTextStyle><a:defPPr><a:defRPr lang="es-CO"/></a:defPPr></p:defaultTextStyle></p:presentation>`;
  const ct = XML + `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/><Override PartName="/ppt/presProps.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presProps+xml"/><Override PartName="/ppt/viewProps.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.viewProps+xml"/><Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/><Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/><Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>${slides.map((s, i) => `<Override PartName="/ppt/slides/slide${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`).join('')}<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/><Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/></Types>`;
  const files = [
    { name: '[Content_Types].xml', data: ct },
    { name: '_rels/.rels', data: rels([{ type: 'officeDocument', target: 'ppt/presentation.xml' }, { type: 'metadata/core-properties', target: 'docProps/core.xml' }, { type: 'extended-properties', target: 'docProps/app.xml' }]).replace('officeDocument/2006/relationships/metadata/core-properties', 'package/2006/relationships/metadata/core-properties') },
    { name: 'docProps/core.xml', data: coreProps({ title, creator, created }) },
    { name: 'docProps/app.xml', data: appProps('Microsoft Office PowerPoint') },
    { name: 'ppt/presentation.xml', data: presentation },
    { name: 'ppt/presProps.xml', data: XML + `<p:presentationPr xmlns:a="${A}" xmlns:r="${RELS}" xmlns:p="${P}"/>` },
    { name: 'ppt/viewProps.xml', data: XML + `<p:viewPr xmlns:a="${A}" xmlns:r="${RELS}" xmlns:p="${P}"><p:normalViewPr><p:restoredLeft sz="15620"/><p:restoredTop sz="94660"/></p:normalViewPr><p:gridSpacing cx="72008" cy="72008"/></p:viewPr>` },
    { name: 'ppt/_rels/presentation.xml.rels', data: rels([{ type: 'slideMaster', target: 'slideMasters/slideMaster1.xml' }, { type: 'theme', target: 'theme/theme1.xml' }, ...slides.map((s, i) => ({ type: 'slide', target: `slides/slide${i + 1}.xml` })), { id: 'rId' + (slides.length + 3), type: 'presProps', target: 'presProps.xml' }, { id: 'rId' + (slides.length + 4), type: 'viewProps', target: 'viewProps.xml' }]) },
    { name: 'ppt/slideMasters/slideMaster1.xml', data: master },
    { name: 'ppt/slideMasters/_rels/slideMaster1.xml.rels', data: rels([{ type: 'slideLayout', target: '../slideLayouts/slideLayout1.xml' }, { type: 'theme', target: '../theme/theme1.xml' }]) },
    { name: 'ppt/slideLayouts/slideLayout1.xml', data: layout },
    { name: 'ppt/slideLayouts/_rels/slideLayout1.xml.rels', data: rels([{ type: 'slideMaster', target: '../slideMasters/slideMaster1.xml' }]) },
    { name: 'ppt/theme/theme1.xml', data: theme },
  ];
  slides.forEach((s, i) => {
    files.push({ name: `ppt/slides/slide${i + 1}.xml`, data: slideXml(s, i) });
    files.push({ name: `ppt/slides/_rels/slide${i + 1}.xml.rels`, data: rels([{ type: 'slideLayout', target: '../slideLayouts/slideLayout1.xml' }]) });
  });
  return zip(files);
}

module.exports = { zip, docx, xlsx, pptx };

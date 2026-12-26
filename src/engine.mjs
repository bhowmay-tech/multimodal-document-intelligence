export const SAMPLE_INVOICE = `INVOICE #INV-2026-409
Vendor: Obsidian Cloud Systems
Date: 2026-12-20
Due Date: 2027-01-05
Currency: INR

| Item | Qty | Rate | Amount |
| --- | --- | --- | --- |
| GPU Compute Node | 2 | 4500 | 9000 |
| Vector Index Storage | 1 | 1800 | 1800 |
| SSL & Edge CDN | 1 | 700 | 700 |

Subtotal: ₹11,500
Tax: ₹2,070
Total: ₹13,570`;
export function parseDocument(raw) {
  if (!raw?.trim()) throw new Error('Document text is required');
  const lower = raw.toLowerCase();
  const docType = /invoice|subtotal|due date/.test(lower) ? 'Invoice' : /agreement|whereas|clause/.test(lower) ? 'Contract' : /endpoint|schema|architecture/.test(lower) ? 'Technical Spec' : 'General Report';
  const fields = {};
  for (const line of raw.split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z][A-Za-z\s#-]{1,22}):\s*(.+)$/);
    if (kv) fields[kv[1].trim()] = kv[2].trim();
  }
  const idMatch = raw.match(/#[A-Z0-9-]+/);
  if (idMatch && !fields['Document ID']) fields['Document ID'] = idMatch[0];
  // Markdown pipe table extraction
  const tableLines = raw.split(/\r?\n/).filter((l) => l.trim().startsWith('|') && l.trim().endsWith('|'));
  let tables = [];
  if (tableLines.length >= 2) {
    const splitRow = (l) => l.trim().slice(1, -1).split('|').map((c) => c.trim());
    const headers = splitRow(tableLines[0]);
    const body = tableLines.slice(1).filter((l) => !/^\|[\s:\-|]+\|$/.test(l.trim())).map((l) => Object.fromEntries(headers.map((h, i) => [h, splitRow(l)[i] || ''])));
    if (body.length) tables.push({ headers, rows: body });
  }
  return { docType, fieldCount: Object.keys(fields).length, fields, tableCount: tables.length, tables };
}
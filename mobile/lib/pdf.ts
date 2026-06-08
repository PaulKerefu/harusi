export type PdfDocumentKind = 'statement' | 'minutes';

export function buildPdfTitle(kind: PdfDocumentKind, name: string) {
  return `${name} ${kind === 'statement' ? 'Statement' : 'Meeting Minutes'}`;
}


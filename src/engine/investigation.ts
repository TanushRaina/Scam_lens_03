import { analyze } from './analyze';
import {intelligence,type Intelligence} from './intelligence';
import {evidenceGraph,type EvidenceGraph} from './graph';
import { MAX_INPUT_LENGTH } from './normalize';
import type { AnalysisResult, Category } from './types';

export type Mode = 'message' | 'url' | 'conversation' | 'email' | 'qr';
export interface Observation { title: string; detail: string; }
export interface Segment { index: number; start: number; end: number; score: number; findings: number; }
export interface Investigation {
  mode: Mode; result: AnalysisResult; observations: Observation[]; coverage: string[]; timeline: Segment[]; intelligence: Intelligence; graph: EvidenceGraph;
}
const categoryActions: Partial<Record<Category, string>> = {
  credential_theft: 'Credential or account-information request indicators',
  payment_redflag: 'Payment request indicators',
  financial_lure: 'Financial offer indicators',
  urgency: 'Pressure or deadline indicators',
  impersonation: 'Identity or authority claim indicators',
  suspicious_link: 'Link-related warning indicators',
};

/** Inspect user-provided email header text only. Never render HTML or open attachments. */
export function emailObservations(text: string): Observation[] {
  const header = text.split(/\r?\n\r?\n/, 1)[0].replace(/\r?\n[ \t]+/g, ' ');
  const fields = new Map<string, string[]>();
  for (const line of header.split(/\r?\n/)) {
    const match = /^([\w-]+):\s*(.*)$/.exec(line);
    if (match) { const name = match[1].toLowerCase(); fields.set(name, [...(fields.get(name) ?? []), match[2]]); }
  }
  const domain = (value: string | undefined) => value?.match(/@([a-z0-9.-]+)(?:>|\s|$)/i)?.[1].toLowerCase();
  const from = domain(fields.get('from')?.[0]);
  const reply = domain(fields.get('reply-to')?.[0]);
  const observations: Observation[] = [];
  if (from && reply && from !== reply) observations.push({title:'Sender / reply domain difference', detail:'From and Reply-To list different domains. This can be legitimate; independently verify the sender.'});
  if ((fields.get('from')?.length ?? 0) > 1) observations.push({title:'Multiple From headers',detail:'More than one From field was found; message identity is ambiguous.'});
  if (fields.has('authentication-results')) observations.push({title:'Authentication header present',detail:'The supplied Authentication-Results header is unverified text. SPF, DKIM and DMARC have not been independently checked.'});
  else observations.push({title:'Authentication not established',detail:'No Authentication-Results header found in the supplied text.'});
  if (fields.has('content-transfer-encoding') || fields.has('mime-version')) observations.push({title:'MIME content',detail:'Raw MIME is inspected as text only; encoded bodies and attachments are not decoded.'});
  return observations;
}

/** Conversation segments are user-supplied lines, not inferred speakers or intent. */
export function investigate(text: string, mode: Mode): Investigation {
  const input = text.slice(0, MAX_INPUT_LENGTH);
  const result = analyze(input);
  const observations: Observation[] = [];
  const coverage = ['Text patterns and structural link checks only; sender identity, destination contents and live reputation are not verified.'];
  if (text.length > MAX_INPUT_LENGTH) coverage.push('Input truncated to 10,000 UTF-16 code units. The remaining content was not inspected.');
  if (result.insufficientInput) coverage.push('Insufficient text for a useful assessment.');
  const active = result.findings.filter(f => !f.mitigated);
  for (const [category,title] of Object.entries(categoryActions)) {
    const count = active.filter(f => f.category === category).length;
    if (count) observations.push({title, detail:`${count} rule finding${count === 1 ? '' : 's'}; see evidence below.`});
  }
  if (mode === 'email') { observations.push(...emailObservations(input)); coverage.push('Header observations are separate from the risk index. MIME decoding and authenticity verification are not supported.'); }
  if (mode === 'qr') {
    coverage.push('Decoded payload only. No payment or navigation is performed.');
    if (/^upi:\/\/pay(?:\?|$)/i.test(input.trim())) {
      observations.push({title:'UPI payment payload',detail:'This payload describes a payment request, not verified recipient identity. Independently confirm the payee and amount in the official payment app; decoding is not authorization.'});
      try { const u = new URL(input.trim()); if (u.searchParams.has('am')) observations.push({title:'Amount included',detail:'The payload specifies a payment amount. Check it independently; it is not validated.'}); } catch { observations.push({title:'Malformed payment payload',detail:'The payment data could not be parsed.'}); }
    }
  }
  const timeline: Segment[] = [];
  if (mode === 'conversation') {
    let offset = 0;
    for (const line of input.split('\n')) {
      const start = offset; offset += line.length + 1;
      if (!line.trim()) continue;
      if (timeline.length === 40) { coverage.push('Timeline limited to the first 40 nonempty lines; the aggregate scan covers the bounded input.'); break; }
      const segment = analyze(line);
      timeline.push({index:timeline.length + 1, start, end:start + line.length, score:segment.score, findings:segment.findings.filter(f=>!f.mitigated).length});
    }
    coverage.push('Timeline scores are separate per-line heuristic indices, not probabilities or predictions of intent.');
  }
  return {mode,result,observations,coverage,timeline,intelligence:intelligence(result),graph:evidenceGraph(result)};
}

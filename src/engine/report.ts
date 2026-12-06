import type { Investigation, Mode } from './investigation';
import { CATEGORIES, type Category, type Verdict } from './types';
import { verdictFor } from './scoring';
export interface PrivateReport {
  schema: 1; id: string; createdAt: number; engineVersion: string; mode: Mode; score: number; verdict: Verdict;
  insufficient: boolean; categories: Record<Category, number>; findings: number; links: number;
}
/** Data minimization by construction: no arbitrary message strings, URLs, headers, or evidence. */
export function makeReport(scan: Investigation): PrivateReport {
  const r = scan.result;
  return {schema:1,id:r.id,createdAt:r.createdAt,engineVersion:r.engineVersion,mode:scan.mode,score:r.score,verdict:r.verdict,insufficient:r.insufficientInput,categories:{...r.categoryScores},findings:r.findings.filter(f=>!f.mitigated).length,links:r.urls.length};
}
const modes = new Set(['message','url','conversation','email','qr']);
const int = (x:unknown,min:number,max:number):x is number => typeof x === 'number' && Number.isSafeInteger(x) && x>=min && x<=max;
export function parseReport(value: unknown): PrivateReport | null {
  if (!value || typeof value !== 'object') return null;
  const v = value as Record<string,unknown>;
  if(v.schema!==1 || typeof v.id!=='string' || !/^scamlens-[a-z0-9-]{1,90}$/.test(v.id) || !int(v.createdAt,0,8640000000000000) || typeof v.engineVersion!=='string' || !/^\d+\.\d+\.\d+$/.test(v.engineVersion) || typeof v.mode!=='string' || !modes.has(v.mode) || !int(v.score,0,100) || typeof v.insufficient!=='boolean' || !int(v.findings,0,1000) || !int(v.links,0,1000) || !v.categories || typeof v.categories!=='object') return null;
  const input = v.categories as Record<string,unknown>;
  if(!CATEGORIES.every(c=>int(input[c],0,100))) return null;
  const categories = Object.fromEntries(CATEGORIES.map(c=>[c,input[c]])) as Record<Category,number>;
  return {schema:1,id:v.id,createdAt:v.createdAt,engineVersion:v.engineVersion,mode:v.mode as Mode,score:v.score,verdict:verdictFor(v.score),insufficient:v.insufficient,categories,findings:v.findings,links:v.links};
}
export function parseReports(text:string): PrivateReport[] {
  if(text.length>250_000) throw new Error('Report file exceeds 250 KB.');
  const raw:unknown=JSON.parse(text);
  const rows=Array.isArray(raw)?raw:[raw];
  if(rows.length>100) throw new Error('At most 100 reports per import.');
  const result=rows.map(parseReport);
  if(result.some(x=>x===null)) throw new Error('Invalid report schema; no records imported.');
  return result as PrivateReport[];
}

import { CATEGORY_LABEL } from './types.js';
export function evidenceGraph(r) {
    const nodes = [{ id: 'input', label: 'Inspected input', detail: 'Source of the observations; identity not verified.', kind: 'source' }];
    const edges = [];
    const groups = new Map();
    for (const f of r.findings.filter(x => !x.mitigated)) {
        const a = groups.get(f.category) ?? [];
        a.push(f);
        groups.set(f.category, a);
    }
    for (const [key, findings] of groups) {
        const m = findings.flatMap(f => f.matches)[0];
        nodes.push({ id: key, label: CATEGORY_LABEL[findings[0].category], detail: findings.map(f => f.label).join(' · '), kind: 'category', ...(m ? { start: m.start, end: m.end } : {}) });
        edges.push({ from: 'input', to: key, label: 'contains indicator' });
    }
    for (const [i, u] of r.urls.slice(0, 10).entries()) {
        const id = 'link-' + i;
        nodes.push({ id, label: u.host || 'Unknown host', detail: u.verdict, kind: 'link' });
        edges.push({ from: 'input', to: id, label: 'contains link' });
    }
    return { nodes, edges };
}

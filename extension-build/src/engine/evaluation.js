import { CHALLENGE } from '../data/challenge.js';
import { analyze } from './analyze.js';
import { intelligence } from './intelligence.js';
export function evaluateChallenge() {
    const methods = ['rules', 'model', 'hybrid'];
    const rows = CHALLENGE.map(([label, text]) => { const r = analyze(text), m = intelligence(r); return { label, rules: r.score, model: m.modelScore, hybrid: m.hybridScore }; });
    return methods.map(method => { let tp = 0, tn = 0, fp = 0, fn = 0, abstained = 0; for (const row of rows) {
        const n = row[method];
        if (n === null) {
            abstained++;
            continue;
        }
        const p = n >= (method === 'model' ? 50 : 60);
        if (row.label === 'scam') {
            if (p)
                tp++;
            else
                fn++;
        }
        else {
            if (p)
                fp++;
            else
                tn++;
        }
    } const ratio = (a, b) => b ? a / b : 0; const precision = ratio(tp, tp + fp), recall = ratio(tp, tp + fn); return { method, tp, tn, fp, fn, abstained, accuracy: ratio(tp + tn, tp + tn + fp + fn), precision, recall, f1: ratio(2 * precision * recall, precision + recall) }; });
}

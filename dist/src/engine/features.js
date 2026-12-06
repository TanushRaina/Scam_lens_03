/** Shared, bounded Unicode character n-gram features for training and inference. */
export const DIM = 2048;
export function terms(input) {
    return Array.from(input.slice(0, 10000).normalize('NFKC').toLowerCase().replace(/https?:\/\/[^\s]+/gu, ' URL ').replace(/\p{N}+/gu, ' 0 ').match(/\p{L}[\p{L}\p{M}]*|0/gu) ?? []).slice(0, 2000);
}
export function featureVector(input) {
    const out = new Float64Array(DIM);
    const words = terms(input);
    const text = ' ' + words.join(' ') + ' ';
    const chars = Array.from(text);
    const put = (term) => { let h = 2166136261; for (const c of term) {
        h = Math.imul(h ^ c.codePointAt(0), 16777619);
    } out[(h >>> 0) % DIM]++; };
    for (const w of words)
        put('w:' + w);
    for (const n of [3, 4, 5])
        for (let i = 0; i + n <= chars.length; i++)
            put('c:' + chars.slice(i, i + n).join(''));
    let norm = 0;
    for (let i = 0; i < DIM; i++) {
        out[i] = Math.log1p(out[i]);
        norm += out[i] * out[i];
    }
    if (norm)
        for (let i = 0; i < DIM; i++)
            out[i] /= Math.sqrt(norm);
    return out;
}
export function similarity(a, b) {
    if (!terms(a).length || !terms(b).length)
        return 0;
    const x = featureVector(a), y = featureVector(b);
    let d = 0;
    for (let i = 0; i < DIM; i++)
        d += x[i] * y[i];
    return Math.max(0, Math.min(1, d));
}

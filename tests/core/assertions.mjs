// Minimal assertion adapter for migrated, previously Vitest-based engine tests.
import assert from 'node:assert/strict';
import { describe, it as nodeIt } from 'node:test';
export {describe};
export const it=Object.assign(nodeIt,{each: rows=>(name,fn)=>{for(const row of rows)nodeIt(name.replace('%s',String(row[0])),()=>fn(...row));}});
export function expect(actual,message){
 const compare=(pred,desc)=>assert.ok(pred,message??`Expected ${JSON.stringify(actual)} ${desc}`);
 const checks={toBe:expected=>assert.strictEqual(actual,expected,message),toEqual:expected=>assert.deepStrictEqual(actual,expected,message),toBeCloseTo:(expected,digits=2)=>compare(Math.abs(actual-expected)<.5*10**-digits,`close to ${expected}`),toBeDefined:()=>compare(actual!==undefined,'defined'),toBeTruthy:()=>compare(!!actual,'truthy'),toBeGreaterThan:x=>compare(actual>x,`> ${x}`),toBeGreaterThanOrEqual:x=>compare(actual>=x,`>= ${x}`),toBeLessThan:x=>compare(actual<x,`< ${x}`),toBeLessThanOrEqual:x=>compare(actual<=x,`<= ${x}`),toContain:x=>compare(actual.includes(x),`contains ${x}`),toHaveLength:x=>assert.strictEqual(actual.length,x,message),toMatchObject:x=>{for(const [k,v] of Object.entries(x))assert.deepStrictEqual(actual[k],v,message);}};
 return checks;
}

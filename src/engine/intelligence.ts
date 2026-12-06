import {MODEL} from '../data/model';
import {featureVector,terms,similarity} from './features';
import type {AnalysisResult} from './types';
export {similarity};
export interface Intelligence {modelVersion:string;trainingCount:number;modelScore:number|null;hybridScore:number;note:string;language:string;}
export function predict(text:string):number|null {
  const words=terms(text);if(words.length<4)return null;
  // Model was trained mostly on English; abstain when Devanagari dominates.
  const dev=words.filter(w=>/\p{Script=Devanagari}/u.test(w)).length;if(dev/words.length>0.35)return null;
  const x=featureVector(text);let z=MODEL.bias;for(let i=0;i<x.length;i++)z+=x[i]*MODEL.weights[i];return Math.round(100/(1+Math.exp(-z)));
}
export function intelligence(r:AnalysisResult):Intelligence {
 const modelScore=r.insufficientInput||r.inputType==='url'?null:predict(r.inputText);
 // Conservative evidence fusion: cannot override rule warning or turn low into high on model alone.
 const boost=modelScore===null||modelScore<70||r.score<20?0:Math.min(12,Math.round((modelScore-65)*0.35));
 const hybridScore=r.score>=60?r.score:Math.max(r.score,Math.min(59,r.score+boost));
 return {modelVersion:MODEL.version,trainingCount:MODEL.trainingCount,modelScore,hybridScore,language:/\p{Script=Devanagari}/u.test(r.inputText)?'Devanagari present':'Latin / other',note:'Experimental statistical signal; trained on 95 curated examples. High false-positive rate on the separate synthetic challenge; do not rely on it. Hybrid never reduces rule risk or independently creates a high-risk verdict.'};
}

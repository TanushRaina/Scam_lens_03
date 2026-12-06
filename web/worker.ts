import { investigate, type Mode } from '../src/engine/investigation';
self.onmessage = (event: MessageEvent<{id:number; text:string; mode:Mode}>) => {
  try { self.postMessage({id:event.data.id, result:investigate(event.data.text,event.data.mode)}); }
  catch { self.postMessage({id:event.data.id,error:'Analysis failed. Try a shorter input.'}); }
};

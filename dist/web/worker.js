import { investigate } from '../src/engine/investigation.js';
self.onmessage = (event) => {
    try {
        self.postMessage({ id: event.data.id, result: investigate(event.data.text, event.data.mode) });
    }
    catch {
        self.postMessage({ id: event.data.id, error: 'Analysis failed. Try a shorter input.' });
    }
};

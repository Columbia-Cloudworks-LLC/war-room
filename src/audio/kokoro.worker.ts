import { KokoroTTS } from 'kokoro-js';

// One inference at a time, away from the map's animation thread.
let model: Promise<KokoroTTS> | undefined;
let queue = Promise.resolve();
self.onmessage = ({data}: MessageEvent<string>) => {
  queue = queue.then(async () => {
    model ??= KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', { dtype:'q8', device:'wasm' });
    const tts = await model;
    const result = await tts.generate(data, { voice:'bm_george' });
    const samples = result.audio;
    self.postMessage({text:data, samples, rate:result.sampling_rate}, { transfer:[samples.buffer] });
  }).catch(() => self.postMessage({error:true}));
};

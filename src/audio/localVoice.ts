import type { NarrationCallbacks, NarrationEngine, NarrationRequest } from './narrator';
import { toSpoken } from '../lib/speech';
import { splitSentences } from '../lib/sentences';

const spoken = (s:{text:string}) => toSpoken(s.text).trim();
export type VoiceState = 'off' | 'preparing' | 'ready' | 'failed';

/** Prepare ahead of playback. A cold or slow device always falls through to Web Speech.
 * Cache keys are the actual spoken lines, never a possibly stale shot number. */
export class LocalVoice implements NarrationEngine {
  readonly id = 'kokoro';
  private worker?: Worker;
  private context?: AudioContext;
  private buffers = new Map<string,AudioBuffer>();
  private pending = new Set<string>();
  private wanted: string[] = [];
  private source?: AudioBufferSourceNode;
  private timeout?: number;
  constructor(private status:(s:VoiceState)=>void) {}

  enable(){
    if(this.worker) return;
    try {
      this.context = new AudioContext();
      void this.context.resume().catch(this.fail);
      this.worker = new Worker(new URL('./kokoro.worker.ts',import.meta.url),{type:'module'});
      this.worker.onerror = this.fail;
      this.worker.onmessage = ({data})=>{
        if(data.error || !this.context) return this.fail();
        const buffer=this.context.createBuffer(1,data.samples.length,data.rate);
        buffer.copyToChannel(data.samples,0);
        this.pending.delete(data.text);
        this.buffers.set(data.text,buffer);
        while(this.buffers.size>32) this.buffers.delete(this.buffers.keys().next().value!);
        this.pump();
      };
      this.status('preparing');
      this.pump();
    } catch { this.fail(); }
  }

  private fail=()=>{
    this.dispose();
    this.status('failed');
  };

  prepare(current:string,next:string){
    this.wanted=[...new Set([...splitSentences(current),...splitSentences(next)].map(spoken).filter(Boolean))].slice(0,32);
    this.current=splitSentences(current).map(spoken);
    this.pump();
  }
  private current:string[]=[];
  private pump(){
    if(!this.worker) return;
    this.status(this.current.length && this.current.every(s=>this.buffers.has(s))?'ready':'preparing');
    if(this.pending.size) return;
    window.clearTimeout(this.timeout);
    const text=this.wanted.find(s=>!this.buffers.has(s));
    if(!text) return;
    this.pending.add(text);
    this.worker.postMessage(text);
    this.timeout=window.setTimeout(this.fail,240000);
  }

  async speak(req:NarrationRequest, cb:NarrationCallbacks){
    const ctx=this.context;
    const lines=req.sentences.map(s=>this.buffers.get(spoken(s)));
    if(!ctx || ctx.state!=='running' || !lines.length || lines.some(b=>!b)) return false;
    const play=(i:number)=>{
      if(i>=lines.length){ this.source=undefined; cb.onEnd(); return; }
      const node=ctx.createBufferSource();
      this.source=node;
      node.buffer=lines[i]!;
      node.connect(ctx.destination);
      node.onended=()=>{ if(this.source===node) play(i+1); };
      cb.onSentence(req.sentences[i]!.index, lines[i]!.duration);
      node.start();
    };
    play(0);
    return true;
  }
  stop(){
    const node=this.source;
    this.source=undefined;
    node?.stop();
  }
  dispose(){
    this.stop();
    window.clearTimeout(this.timeout);
    if(this.worker) this.worker.onmessage=this.worker.onerror=null;
    this.worker?.terminate();
    this.worker=undefined;
    void this.context?.close();
    this.context=undefined;
    this.pending.clear();
    this.buffers.clear();
  }
}

import type { TheaterId } from '../../../../types/briefing';

type Cue = {
  breach?: import('./breach').Breach;
  /** Centre the shot on a mapped site with this much ground in view (km). */
  site?: [string, number];
  /** Keep these forces together in frame across overlapping moves and fire. */
  ensemble?: string[];
  /** Movement tracks to emphasize together, in priority order. */
  routes?: string[];
  /** Begin closing in, settle on both contacts, release for withdrawal. */
  contact?: [number,number,number];
 move?: 'push' | 'widen'; trace?: string; hold?: number };
type Direction = {
  ranks?: import('./ranks').RankStyle;
  sentences?: Record<string,Record<number,number[]>>;
  openingPortraits?: Record<string,[string,string,string]>;
  portraits?: Record<number,[string,string,string]>; cues: Record<number,Cue>; standards: Record<string,'france'|'britain'|'prussia'> };

// Indexed by cut, independent of text, playback rate and the chosen side.
export const direction: Partial<Record<TheaterId,Direction>> = {
  BELGIAN_BRABANT: {
    ranks: {
      spacing:.105, detail:[950,1220],
      // Local wall segments in metres from the initial force position.
      defenses:{
        hougoumont:[[-42,-33,-42,34],[-35,42,26,42],[36,4,101,4],[108,4,166,4]],
        baring:[[-41,-30,-41,33],[-33,41,28,41]],
      },
    },
    sentences: {
      waterloo_1815__french: {
        3:[.46], 8:[.4], 9:[.4], 11:[.23], 12:[.53], 13:[.35], 14:[.3],
        17:[.19], 21:[.6], 22:[.7], 23:[.75], 24:[.2],
      },
      waterloo_1815__anglo_allied: {
        5:[.78], 3:[.46], 8:[.4], 9:[.4], 11:[.23], 12:[.35], 13:[.35], 14:[.55],
        17:[.48,.82], 21:[.6], 22:[.1], 23:[.75], 24:[.2],
      },
    },
    openingPortraits: { waterloo_1815__anglo_allied:['wellington','Wellington','Anglo-Allied Army'] },
    portraits: {
      0:['napoleon','Napoleon','French Army'],
      2:['jerome','Jérôme Bonaparte','6th Division'],
      8:['uxbridge2','Lord Uxbridge','Allied cavalry'],
      12:['reille','General Reille','II Corps'],
      21:['napoleon','Napoleon','French Army'],
      24:['wellington','Wellington','Anglo-Allied Army'],
    },
    cues: {
      0:{move:'push'}, 1:{trace:'bulow',hold:.7}, 2:{trace:'reille'},
      3:{move:'push',site:['Hougoumont',.61],breach:{
        attacker:'reille',defender:'hougoumont',begin:.18,end:.95,
        approach:[[-96,162],[-74,88],[-61,38],[-56,-14],[-18,-25],[0,-18]],entry:[0,22],
      }}, 4:{move:'widen'}, 5:{trace:'derlon', ensemble:['battery','derlon','picton']}, 6:{move:'push'},
      8:{trace:'heavies'}, 9:{contact:[.19,.53,.8],move:'widen',ensemble:['heavies','battery','milhaud'],routes:['heavies','milhaud']}, 10:{move:'push'},
      11:{trace:'milhaud',ensemble:['battery','alten','milhaud','maitland']}, 12:{move:'push',ensemble:['alten','maitland','milhaud']},
      14:{contact:[.16,.49,.85],ensemble:['kellermann','maitland','milhaud','alten'],routes:['kellermann','milhaud']},
      15:{move:'push'}, 17:{trace:'bulow',hold:.6}, 18:{move:'push',site:['Plancenoit',1.7]},
      20:{trace:'zieten'}, 21:{trace:'guard',ensemble:['guard','maitland','alten']}, 22:{move:'push'},
      23:{trace:'adam',ensemble:['adam','maitland','guard']},
      24:{move:'widen',ensemble:['maitland','picton','adam','alten','zieten','derlon'],routes:['adam','picton','zieten']}, 26:{move:'push'}, 27:{move:'widen'},
    },
    standards: { reille:'france',guard:'france',derlon:'france',lobau:'france',
      milhaud:'france',kellermann:'france',battery:'france',bulow:'prussia',zieten:'prussia',
      maitland:'britain',picton:'britain',adam:'britain',heavies:'britain' },
  }
};

export function standard(c:CanvasRenderingContext2D,flag:Direction['standards'][string]){
  c.save();
  c.strokeStyle='#382a19';c.lineWidth=1.6;
  c.beginPath();c.moveTo(0,0);c.lineTo(0,-24);c.stroke();
  c.translate(0,-23);
  c.fillStyle='#19170e66';c.fillRect(2,2,20,13);
  c.fillStyle=flag==='britain'?'#1b3262':'#fff9e8';c.fillRect(0,0,20,13);
  if(flag==='france'){
    c.fillStyle='#183873';c.fillRect(0,0,6.7,13);
    c.fillStyle='#af2624';c.fillRect(13.3,0,6.7,13);
  }else if(flag==='britain'){
    c.beginPath();c.rect(0,0,20,13);c.clip();
    for(const [color,width] of [['#fffaed',5],['#bd2626',2.6]] as const){
      c.strokeStyle=color;
      c.lineWidth=width*.55;c.stroke(new Path2D('M0 0L20 13M0 13L20 0'));
      c.lineWidth=width;c.stroke(new Path2D('M10 0V13M0 6.5H20'));
    }
  }else{
    c.fillStyle='#232428';
    c.fillRect(0,0,20,2);c.fillRect(0,11,20,2);
    c.fill(new Path2D('M10 4L12 6L18 3L14 8L11 8L13 11H7L9 8H6L2 3L8 6Z'));
  }
  c.restore();
}

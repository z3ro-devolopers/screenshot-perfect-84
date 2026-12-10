import green from '@/assets/green.png.asset.json';
import white from '@/assets/white.png.asset.json';
import mango from '@/assets/mango.png.asset.json';
import pipeline from '@/assets/pipeline.png.asset.json';
import violet from '@/assets/violet.png.asset.json';
import zero from '@/assets/zero.png.asset.json';
import absolute from '@/assets/absolute.png.asset.json';
import khaotic from '@/assets/khaotic.png.asset.json';
import jota from '@/assets/jota.jpg.asset.json';
import marina from '@/assets/marina.jpg.asset.json';
import rafa from '@/assets/rafa.jpg.asset.json';
import bia from '@/assets/bia.jpg.asset.json';
import leo from '@/assets/leo.jpg.asset.json';
import duda from '@/assets/duda.jpg.asset.json';
import feed from '@/assets/feed.jpg.asset.json';
export const feedImage = feed.url;
export const flavors = [
 {id:'green',name:'Original Green',image:green.url,count:48,owned:3,kcal:170,caffeine:156,sugar:54,king:'Rafa'},
 {id:'zero',name:'Zero Sugar',image:zero.url,count:64,owned:5,kcal:14,caffeine:142,sugar:0,king:'Jota'},
 {id:'absolute',name:'Absolutely Zero',image:absolute.url,count:12,owned:1,kcal:14,caffeine:142,sugar:0,king:'Jota'},
 {id:'white',name:'Ultra White',image:white.url,count:42,owned:4,kcal:14,caffeine:147,sugar:0,king:'Rafa'},
 {id:'violet',name:'Ultra Violet',image:violet.url,count:18,owned:1,kcal:null,caffeine:null,sugar:null,king:'Duda'},
 {id:'watermelon',name:'Ultra Watermelon',image:null,count:8,owned:0,kcal:null,caffeine:null,sugar:null,king:'Bia'},
 {id:'peach',name:'Ultra Peachy Keen',image:null,count:9,owned:0,kcal:null,caffeine:null,sugar:null,king:'Marina'},
 {id:'fiesta',name:'Ultra Fiesta Mango',image:null,count:11,owned:0,kcal:null,caffeine:null,sugar:null,king:'Léo'},
 {id:'strawberry',name:'Ultra Strawberry Dreams',image:null,count:22,owned:0,kcal:null,caffeine:null,sugar:null,king:'Bia'},
 {id:'lemon',name:'Dragon Ice Tea Lemon',image:null,count:5,owned:0,kcal:null,caffeine:null,sugar:null,king:'Léo'},
 {id:'tea-peach',name:'Dragon Ice Tea Peach',image:null,count:3,owned:0,kcal:null,caffeine:null,sugar:null,king:'Marina'},
 {id:'pacific',name:'Pacific Punch',image:null,count:16,owned:1,kcal:null,caffeine:null,sugar:null,king:'Léo'},
 {id:'mango',name:'Mango Loco',image:mango.url,count:51,owned:4,kcal:237,caffeine:147,sugar:null,king:'Marina'},
 {id:'khaotic',name:'Khaotic',image:khaotic.url,count:9,owned:1,kcal:null,caffeine:null,sugar:null,king:'Jota'},
 {id:'pipeline',name:'Pipeline Punch',image:pipeline.url,count:17,owned:3,kcal:null,caffeine:null,sugar:null,king:'Marina'},
 {id:'rio',name:'Rio Punch',image:null,count:6,owned:0,kcal:null,caffeine:null,sugar:null,king:'Rafa'},
];
export type Flavor = typeof flavors[number];
export const people = [
 {name:'Jota',count:23,photo:jota.url,favorite:'Zero Sugar',flavor:'zero',movement:2},
 {name:'Marina',count:17,photo:marina.url,favorite:'Mango Loco',flavor:'mango',movement:1},
 {name:'Rafa',count:14,photo:rafa.url,favorite:'Ultra White',flavor:'white',movement:-1},
 {name:'Bia',count:9,photo:bia.url,favorite:'Ultra Strawberry Dreams',flavor:'strawberry',movement:1},
 {name:'Léo',count:6,photo:leo.url,favorite:'Pacific Punch',flavor:'pacific',movement:-1},
 {name:'Duda',count:3,photo:duda.url,favorite:'Ultra Violet',flavor:'violet',movement:0},
];
export const periods = ['Semana','Mês','Sempre'] as const;
export type Period = typeof periods[number];
export function rankingFor(period:Period) { return people.map(p=>({...p,count:period==='Semana'?Math.max(1,Math.round(p.count/3)):period==='Mês'?p.count:p.count})); }
export const screens = ['Login','Ranking','Eu','Feed','Sabores','Ranking escuro'] as const;
export type Screen = typeof screens[number];

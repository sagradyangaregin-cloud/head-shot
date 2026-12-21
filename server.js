'use strict';
const express=require('express');
const http=require('node:http');
const {randomUUID,randomBytes,randomInt}=require('node:crypto');
const {Server}=require('socket.io');
const path=require('node:path');
const rules={
 "items": [
  [
   "АК-47",
   20,
   0.105,
   19,
   1
  ],
  [
   "Пистолет",
   14,
   0.24,
   33,
   1
  ],
  [
   "Нож",
   1,
   0.48,
   66,
   1
  ],
  [
   "Дробовик",
   7,
   0.72,
   14,
   9
  ],
  [
   "Снайперка",
   5,
   0.43,
   49,
   1
  ],
  [
   "Вихрь",
   36,
   0.078,
   13,
   1
  ],
  [
   "Титан",
   18,
   0.32,
   41,
   1
  ],
  [
   "Кулаки",
   1,
   0.29,
   30,
   1
  ],
  [
   "Permafrost",
   30,
   0.14,
   20,
   1
  ],
  [
   "Граната",
   1,
   0.55,
   90,
   1
  ],
  [
   "Флешка",
   1,
   0.55,
   0,
   1
  ],
  [
   "Аптечка",
   1,
   0.55,
   0,
   1
  ],
  [
   "Револьвер",
   6,
   0.35,
   30,
   1
  ],
  [
   "Crossbow",
   1,
   0.75,
   85,
   1
  ]
 ],
 "group": [
  [
   0,
   3,
   4,
   5,
   6,
   8,
   13
  ],
  [
   1,
   12
  ],
  [
   2,
   7
  ],
  [
   9,
   10,
   11
  ]
 ],
 "linked": [
  0,
  1,
  2,
  4,
  3,
  10,
  7,
  11,
  null,
  0,
  2,
  4,
  0,
  4,
  0,
  10,
  7,
  9,
  1,
  2,
  11,
  4,
  3,
  0,
  10,
  7,
  9,
  2,
  11,
  8,
  12,
  3,
  4,
  8,
  13,
  3
 ],
 "layouts": [
  [
   {
    "x": -21,
    "z": 0,
    "a": 0.5,
    "b": 25.5,
    "h": 7
   },
   {
    "x": 0,
    "z": -25,
    "a": 21.5,
    "b": 0.5,
    "h": 7
   },
   {
    "x": -14,
    "z": -14,
    "a": 0.41,
    "b": 4.5,
    "h": 5.3
   },
   {
    "x": -14,
    "z": 0,
    "a": 0.41,
    "b": 4.5,
    "h": 5.3
   },
   {
    "x": -14,
    "z": 14,
    "a": 0.41,
    "b": 4.5,
    "h": 5.3
   },
   {
    "x": -11,
    "z": -14,
    "a": 0.16,
    "b": 0.16,
    "h": 10
   },
   {
    "x": -11,
    "z": 14,
    "a": 0.16,
    "b": 0.16,
    "h": 10
   },
   {
    "x": -4,
    "z": -15,
    "a": 3.5,
    "b": 1.15,
    "h": 3.5
   },
   {
    "x": 8,
    "z": -18,
    "a": 1.5,
    "b": 2,
    "h": 3
   },
   {
    "x": -17,
    "z": 8,
    "a": 1.5,
    "b": 1,
    "h": 2.4
   },
   {
    "x": -18,
    "z": -10,
    "a": 1.4,
    "b": 1,
    "h": 2.7
   },
   {
    "x": -1,
    "z": -21,
    "a": 2,
    "b": 1,
    "h": 2.8
   },
   {
    "x": 21,
    "z": 0,
    "a": 0.5,
    "b": 25.5,
    "h": 7
   },
   {
    "x": 0,
    "z": 25,
    "a": 21.5,
    "b": 0.5,
    "h": 7
   },
   {
    "x": 14,
    "z": -14,
    "a": 0.41,
    "b": 4.5,
    "h": 5.3
   },
   {
    "x": 14,
    "z": 0,
    "a": 0.41,
    "b": 4.5,
    "h": 5.3
   },
   {
    "x": 14,
    "z": 14,
    "a": 0.41,
    "b": 4.5,
    "h": 5.3
   },
   {
    "x": 11,
    "z": -14,
    "a": 0.16,
    "b": 0.16,
    "h": 10
   },
   {
    "x": 11,
    "z": 14,
    "a": 0.16,
    "b": 0.16,
    "h": 10
   },
   {
    "x": 4,
    "z": 15,
    "a": 3.5,
    "b": 1.15,
    "h": 3.5
   },
   {
    "x": -8,
    "z": 18,
    "a": 1.5,
    "b": 2,
    "h": 3
   },
   {
    "x": 17,
    "z": -8,
    "a": 1.5,
    "b": 1,
    "h": 2.4
   },
   {
    "x": 18,
    "z": 10,
    "a": 1.4,
    "b": 1,
    "h": 2.7
   },
   {
    "x": 1,
    "z": 21,
    "a": 2,
    "b": 1,
    "h": 2.8
   },
   {
    "x": 0,
    "z": 0,
    "a": 1.85,
    "b": 1.6,
    "h": 3.2
   },
   {
    "x": -4,
    "z": -5,
    "a": 2,
    "b": 1.5,
    "h": 2.7
   },
   {
    "x": 4,
    "z": 5,
    "a": 2,
    "b": 1.5,
    "h": 2.7
   },
   {
    "x": 6,
    "z": -9,
    "a": 2,
    "b": 1.5,
    "h": 2.3
   },
   {
    "x": -6,
    "z": 9,
    "a": 2,
    "b": 1.5,
    "h": 2.3
   },
   {
    "x": -9,
    "z": -0.0,
    "a": 2,
    "b": 2.5,
    "h": 3.8
   },
   {
    "x": 9,
    "z": 0,
    "a": 2,
    "b": 2.5,
    "h": 3.8
   },
   {
    "x": -10,
    "z": -7,
    "a": 1,
    "b": 1,
    "h": 1.3
   },
   {
    "x": 10,
    "z": 7,
    "a": 1,
    "b": 1,
    "h": 1.3
   },
   {
    "x": 3.6,
    "z": -1,
    "a": 1,
    "b": 1,
    "h": 1.5
   },
   {
    "x": -3.6,
    "z": 1,
    "a": 1,
    "b": 1,
    "h": 1.5
   }
  ],
  [
   {
    "x": -21,
    "z": 0,
    "a": 0.5,
    "b": 25.5,
    "h": 7
   },
   {
    "x": 0,
    "z": -25,
    "a": 21.5,
    "b": 0.5,
    "h": 7
   },
   {
    "x": -14,
    "z": -14,
    "a": 0.41,
    "b": 4.5,
    "h": 5.3
   },
   {
    "x": -14,
    "z": 0,
    "a": 0.41,
    "b": 4.5,
    "h": 5.3
   },
   {
    "x": -14,
    "z": 14,
    "a": 0.41,
    "b": 4.5,
    "h": 5.3
   },
   {
    "x": -11,
    "z": -14,
    "a": 0.16,
    "b": 0.16,
    "h": 10
   },
   {
    "x": -11,
    "z": 14,
    "a": 0.16,
    "b": 0.16,
    "h": 10
   },
   {
    "x": -4,
    "z": -15,
    "a": 3.5,
    "b": 1.15,
    "h": 3.5
   },
   {
    "x": 8,
    "z": -18,
    "a": 1.5,
    "b": 2,
    "h": 3
   },
   {
    "x": -17,
    "z": 8,
    "a": 1.5,
    "b": 1,
    "h": 2.4
   },
   {
    "x": -18,
    "z": -10,
    "a": 1.4,
    "b": 1,
    "h": 2.7
   },
   {
    "x": -1,
    "z": -21,
    "a": 2,
    "b": 1,
    "h": 2.8
   },
   {
    "x": 21,
    "z": 0,
    "a": 0.5,
    "b": 25.5,
    "h": 7
   },
   {
    "x": 0,
    "z": 25,
    "a": 21.5,
    "b": 0.5,
    "h": 7
   },
   {
    "x": 14,
    "z": -14,
    "a": 0.41,
    "b": 4.5,
    "h": 5.3
   },
   {
    "x": 14,
    "z": 0,
    "a": 0.41,
    "b": 4.5,
    "h": 5.3
   },
   {
    "x": 14,
    "z": 14,
    "a": 0.41,
    "b": 4.5,
    "h": 5.3
   },
   {
    "x": 11,
    "z": -14,
    "a": 0.16,
    "b": 0.16,
    "h": 10
   },
   {
    "x": 11,
    "z": 14,
    "a": 0.16,
    "b": 0.16,
    "h": 10
   },
   {
    "x": 4,
    "z": 15,
    "a": 3.5,
    "b": 1.15,
    "h": 3.5
   },
   {
    "x": -8,
    "z": 18,
    "a": 1.5,
    "b": 2,
    "h": 3
   },
   {
    "x": 17,
    "z": -8,
    "a": 1.5,
    "b": 1,
    "h": 2.4
   },
   {
    "x": 18,
    "z": 10,
    "a": 1.4,
    "b": 1,
    "h": 2.7
   },
   {
    "x": 1,
    "z": 21,
    "a": 2,
    "b": 1,
    "h": 2.8
   },
   {
    "x": 0,
    "z": 0,
    "a": 1.2,
    "b": 4,
    "h": 2.8
   },
   {
    "x": -6,
    "z": -0.0,
    "a": 1,
    "b": 6,
    "h": 4
   },
   {
    "x": 6,
    "z": 0,
    "a": 1,
    "b": 6,
    "h": 4
   },
   {
    "x": 9,
    "z": -9,
    "a": 3,
    "b": 1,
    "h": 2.7
   },
   {
    "x": -9,
    "z": 9,
    "a": 3,
    "b": 1,
    "h": 2.7
   },
   {
    "x": -2,
    "z": -9,
    "a": 2.5,
    "b": 1,
    "h": 2.4
   },
   {
    "x": 2,
    "z": 9,
    "a": 2.5,
    "b": 1,
    "h": 2.4
   },
   {
    "x": -10,
    "z": -3,
    "a": 1,
    "b": 1.5,
    "h": 2
   },
   {
    "x": 10,
    "z": 3,
    "a": 1,
    "b": 1.5,
    "h": 2
   }
  ],
  [
   {
    "x": -21,
    "z": 0,
    "a": 0.5,
    "b": 25.5,
    "h": 7
   },
   {
    "x": 0,
    "z": -25,
    "a": 21.5,
    "b": 0.5,
    "h": 7
   },
   {
    "x": -14,
    "z": -14,
    "a": 0.41,
    "b": 4.5,
    "h": 5.3
   },
   {
    "x": -14,
    "z": 0,
    "a": 0.41,
    "b": 4.5,
    "h": 5.3
   },
   {
    "x": -14,
    "z": 14,
    "a": 0.41,
    "b": 4.5,
    "h": 5.3
   },
   {
    "x": -11,
    "z": -14,
    "a": 0.16,
    "b": 0.16,
    "h": 10
   },
   {
    "x": -11,
    "z": 14,
    "a": 0.16,
    "b": 0.16,
    "h": 10
   },
   {
    "x": -4,
    "z": -15,
    "a": 3.5,
    "b": 1.15,
    "h": 3.5
   },
   {
    "x": 8,
    "z": -18,
    "a": 1.5,
    "b": 2,
    "h": 3
   },
   {
    "x": -17,
    "z": 8,
    "a": 1.5,
    "b": 1,
    "h": 2.4
   },
   {
    "x": -18,
    "z": -10,
    "a": 1.4,
    "b": 1,
    "h": 2.7
   },
   {
    "x": -1,
    "z": -21,
    "a": 2,
    "b": 1,
    "h": 2.8
   },
   {
    "x": 21,
    "z": 0,
    "a": 0.5,
    "b": 25.5,
    "h": 7
   },
   {
    "x": 0,
    "z": 25,
    "a": 21.5,
    "b": 0.5,
    "h": 7
   },
   {
    "x": 14,
    "z": -14,
    "a": 0.41,
    "b": 4.5,
    "h": 5.3
   },
   {
    "x": 14,
    "z": 0,
    "a": 0.41,
    "b": 4.5,
    "h": 5.3
   },
   {
    "x": 14,
    "z": 14,
    "a": 0.41,
    "b": 4.5,
    "h": 5.3
   },
   {
    "x": 11,
    "z": -14,
    "a": 0.16,
    "b": 0.16,
    "h": 10
   },
   {
    "x": 11,
    "z": 14,
    "a": 0.16,
    "b": 0.16,
    "h": 10
   },
   {
    "x": 4,
    "z": 15,
    "a": 3.5,
    "b": 1.15,
    "h": 3.5
   },
   {
    "x": -8,
    "z": 18,
    "a": 1.5,
    "b": 2,
    "h": 3
   },
   {
    "x": 17,
    "z": -8,
    "a": 1.5,
    "b": 1,
    "h": 2.4
   },
   {
    "x": 18,
    "z": 10,
    "a": 1.4,
    "b": 1,
    "h": 2.7
   },
   {
    "x": 1,
    "z": 21,
    "a": 2,
    "b": 1,
    "h": 2.8
   },
   {
    "x": 0,
    "z": 0,
    "a": 3.5,
    "b": 3,
    "h": 3.8
   },
   {
    "x": -7,
    "z": -6,
    "a": 1,
    "b": 3.5,
    "h": 3.3
   },
   {
    "x": 7,
    "z": 6,
    "a": 1,
    "b": 3.5,
    "h": 3.3
   },
   {
    "x": 2,
    "z": -9,
    "a": 3.5,
    "b": 1,
    "h": 2.4
   },
   {
    "x": -2,
    "z": 9,
    "a": 3.5,
    "b": 1,
    "h": 2.4
   },
   {
    "x": -10,
    "z": 5,
    "a": 1.25,
    "b": 3,
    "h": 3.8
   },
   {
    "x": 10,
    "z": -5,
    "a": 1.25,
    "b": 3,
    "h": 3.8
   },
   {
    "x": 8,
    "z": -1,
    "a": 1.5,
    "b": 1,
    "h": 1.5
   },
   {
    "x": -8,
    "z": 1,
    "a": 1.5,
    "b": 1,
    "h": 1.5
   }
  ],
  [
   {
    "x": -21,
    "z": 0,
    "a": 0.5,
    "b": 25.5,
    "h": 7
   },
   {
    "x": 0,
    "z": -25,
    "a": 21.5,
    "b": 0.5,
    "h": 7
   },
   {
    "x": -14,
    "z": -14,
    "a": 0.41,
    "b": 4.5,
    "h": 5.3
   },
   {
    "x": -14,
    "z": 0,
    "a": 0.41,
    "b": 4.5,
    "h": 5.3
   },
   {
    "x": -14,
    "z": 14,
    "a": 0.41,
    "b": 4.5,
    "h": 5.3
   },
   {
    "x": -11,
    "z": -14,
    "a": 0.16,
    "b": 0.16,
    "h": 10
   },
   {
    "x": -11,
    "z": 14,
    "a": 0.16,
    "b": 0.16,
    "h": 10
   },
   {
    "x": -4,
    "z": -15,
    "a": 3.5,
    "b": 1.15,
    "h": 3.5
   },
   {
    "x": 8,
    "z": -18,
    "a": 1.5,
    "b": 2,
    "h": 3
   },
   {
    "x": -17,
    "z": 8,
    "a": 1.5,
    "b": 1,
    "h": 2.4
   },
   {
    "x": -18,
    "z": -10,
    "a": 1.4,
    "b": 1,
    "h": 2.7
   },
   {
    "x": -1,
    "z": -21,
    "a": 2,
    "b": 1,
    "h": 2.8
   },
   {
    "x": 21,
    "z": 0,
    "a": 0.5,
    "b": 25.5,
    "h": 7
   },
   {
    "x": 0,
    "z": 25,
    "a": 21.5,
    "b": 0.5,
    "h": 7
   },
   {
    "x": 14,
    "z": -14,
    "a": 0.41,
    "b": 4.5,
    "h": 5.3
   },
   {
    "x": 14,
    "z": 0,
    "a": 0.41,
    "b": 4.5,
    "h": 5.3
   },
   {
    "x": 14,
    "z": 14,
    "a": 0.41,
    "b": 4.5,
    "h": 5.3
   },
   {
    "x": 11,
    "z": -14,
    "a": 0.16,
    "b": 0.16,
    "h": 10
   },
   {
    "x": 11,
    "z": 14,
    "a": 0.16,
    "b": 0.16,
    "h": 10
   },
   {
    "x": 4,
    "z": 15,
    "a": 3.5,
    "b": 1.15,
    "h": 3.5
   },
   {
    "x": -8,
    "z": 18,
    "a": 1.5,
    "b": 2,
    "h": 3
   },
   {
    "x": 17,
    "z": -8,
    "a": 1.5,
    "b": 1,
    "h": 2.4
   },
   {
    "x": 18,
    "z": 10,
    "a": 1.4,
    "b": 1,
    "h": 2.7
   },
   {
    "x": 1,
    "z": 21,
    "a": 2,
    "b": 1,
    "h": 2.8
   },
   {
    "x": 0,
    "z": 0,
    "a": 1.6,
    "b": 1.6,
    "h": 3
   },
   {
    "x": -6,
    "z": -0.0,
    "a": 2.5,
    "b": 1,
    "h": 3.2
   },
   {
    "x": 6,
    "z": 0,
    "a": 2.5,
    "b": 1,
    "h": 3.2
   },
   {
    "x": 5,
    "z": -5,
    "a": 3.5,
    "b": 1,
    "h": 2.8
   },
   {
    "x": -5,
    "z": 5,
    "a": 3.5,
    "b": 1,
    "h": 2.8
   },
   {
    "x": -6,
    "z": -10,
    "a": 3.5,
    "b": 1,
    "h": 3.8
   },
   {
    "x": 6,
    "z": 10,
    "a": 3.5,
    "b": 1,
    "h": 3.8
   },
   {
    "x": 10,
    "z": -9,
    "a": 1,
    "b": 1.5,
    "h": 1.8
   },
   {
    "x": -10,
    "z": 9,
    "a": 1,
    "b": 1.5,
    "h": 1.8
   },
   {
    "x": -10,
    "z": -4,
    "a": 1,
    "b": 2,
    "h": 3
   },
   {
    "x": 10,
    "z": 4,
    "a": 1,
    "b": 2,
    "h": 3
   }
  ]
 ]
};
const combat=(()=>{
'use strict';
const {items,group,linked,layouts}=rules;
const {randomInt}=require('node:crypto');
const DT=.05;
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
function legalKit(list,bans){
 return Array.isArray(list)&&list.length===4&&list.every((v,i)=>group[i].includes(v)&&!bans.includes(v));
}
function validSkin(g,k){
 return Number.isInteger(k)&&k>=0&&(k<5||k<10&&g<7||k===10&&g===0||k===11&&g===4||linked[k-12]===g)?k:0;
}
function draft(r){
 const pick=a=>a[randomInt(a.length)];
 const maps=[0,1,2,3], bans=[];
 const options=()=>group.flat().filter(g=>!bans.includes(g)&&group.some(arr=>arr.includes(g)&&arr.some(v=>v!==g&&v!==5&&v!==6&&!bans.includes(v))));
 for(const p of r.players){
  const [m,g]=p.vote||[pick(maps),pick(options())];
  if(maps.includes(m))maps.splice(maps.indexOf(m),1);
  bans.push(options().includes(g)?g:pick(options()));
 }
 maps.splice(randomInt(maps.length),1);
 bans.push(pick(options()));
 r.map=pick(maps);r.bans=bans;
}
function blocked(r,x,z){
 return layouts[r.map].some(w=>Math.abs(x-w.x)<w.a+.39&&Math.abs(z-w.z)<w.b+.39);
}
function round(r){
 r.round++;r.phase='count';r.left=40;r.bombs=[];r.effects=[];
 r.players.forEach((p,i)=>{
  const sign=p.team?-1:1;
  let x=sign*(-2+Math.floor(i/2)*1.6),z=18*sign;
  while(blocked(r,x,z))z-=sign;
  Object.assign(p,{x,y:1.58,z,hp:100,vy:0,jumped:false,yaw:p.team?Math.PI:0,pitch:0,
   slot:0,ammo:p.kit.map(i=>items[i][1]),reload:0,cd:0,freeze:0,blind:0,ice:0,deadBy:null,input:{},actions:{}});
 });
}
function ray(o,v,b){
 let near=0,far=100;
 for(let j=0;j<3;j++){
  const t=b[j]-o[j],u=b[j+3]-o[j];
  if(Math.abs(v[j])<1e-8){if(t>0||u<0)return Infinity;continue}
  near=Math.max(near,Math.min(t/v[j],u/v[j]));
  far=Math.min(far,Math.max(t/v[j],u/v[j]));
  if(near>far)return Infinity;
 }
 return near;
}
function obstacle(r,o,v){
 let d=Infinity;
 for(const w of layouts[r.map])d=Math.min(d,ray(o,v,[w.x-w.a,0,w.z-w.b,w.x+w.a,w.h,w.z+w.b]));
 return d;
}
function damage(p,q,n,g,d){
 if(q.hp<=0)return;
 p.hits++;q.hp=Math.max(0,q.hp-n);
 if(!q.hp){
  p.kills++;q.deadBy={name:p.name,id:p.id,hp:p.hp,dmg:n,gear:[g,p.wear[g],Math.round(d)]};
 }
}
function fire(r,p,ice){
 const g=p.kit[p.slot],gun=items[g],melee=p.slot===2;
 if(p.cd>0||p.reload||!p.ammo[p.slot]||ice&&(g!==8||p.ice))return;
 if(g===11&&p.hp>=100)return;
 p.cd=gun[2];p.shots++;p.lastGun=g;
 if(!melee)p.ammo[p.slot]--;
 if(ice)p.ice=120;
 const cp=Math.cos(p.pitch),dir=[-Math.sin(p.yaw)*cp,Math.sin(p.pitch),-Math.cos(p.yaw)*cp];
 const o=[p.x,p.y,p.z];
 if(p.slot===3){
  if(g===11){p.hp=Math.min(100,p.hp+40);if(p.wear[g]===40)p.cd=1.6}
  else{
   const v=dir.map(a=>a*(g===9&&p.pitch<-.86?6:15));v[1]+=3.8;
   r.bombs.push({p,o,v,g,t:24});
  }
  return;
 }
 for(let i=0;i<gun[4];i++){
  const v=i?dir.map(a=>a+(Math.random()-.5)*.14):dir;
  let dist=Math.min(obstacle(r,o,v),melee?(g===7?2.15:2.8):90),target=null;
  for(const q of r.players){
   if(q.team===p.team||!q.hp)continue;
   const d=ray(o,v,[q.x-.52,q.y-1.58,q.z-.51,q.x+.52,q.y+.56,q.z+.51]);
   if(d<dist){dist=d;target=q}
  }
  if(!target)continue;
  if(ice){target.freeze=160;p.hits++;continue}
  const head=p.y+v[1]*dist>target.y+.05;
  const n=head&&!melee?({1:30,12:40,4:100,13:100}[g]??gun[3]*2):gun[3];
  damage(p,target,n,g,dist);
 }
}
function bombs(r){
 r.effects=[];
 r.bombs=r.bombs.filter(({o,v,g,p},i)=>{
  v[1]-=17*DT;
  for(let k=0;k<3;k++){
   const old=o[k];o[k]+=DT*v[k];
   if(o[1]<.2||layouts[r.map].some(w=>o[1]<w.h+.14&&Math.abs(o[0]-w.x)<w.a+.16&&Math.abs(o[2]-w.z)<w.b+.16)){
    o[k]=old;v[k]*=-.45;
   }
  }
  if(--r.bombs[i].t>0)return true;
  r.effects.push(o);
  for(const q of r.players){
   if(!q.hp)continue;
   const delta=[q.x-o[0],q.y-o[1],q.z-o[2]],d=Math.hypot(...delta);
   if(d>=10||obstacle(r,o,delta)<1)continue;
   if(p===q&&g===9&&d<5.4)q.vy=15.8-.85*d;
   if(p.team===q.team)continue;
   if(g===10)q.blind=46;
   else if(d<6)damage(p,q,Math.ceil(90-11*d),g,d);
  }
  return false;
 });
}
function playerStep(r,p){
 if(!p.hp)return;
 const a=p.actions,k=p.input;p.actions={};
 p.cd=Math.max(0,p.cd-DT);
 if(p.ice)p.ice--;
 if(p.blind)p.blind--;
 if(p.reload&&!--p.reload)p.ammo[p.slot]=items[p.kit[p.slot]][1];
 p.vy-=19*DT;p.y=Math.max(1.58,p.y+p.vy*DT);
 if(p.y===1.58){p.vy=0;p.jumped=false}
 if(p.freeze){p.freeze--;return}
 if(k.yaw!==undefined){p.yaw=k.yaw;p.pitch=k.pitch}
 let s=k.slot??p.slot;
 if(s===3&&!p.ammo[3])s=p.slot===3&&p.cd>0?3:0;
 if(p.slot!==s){p.slot=s;p.reload=0;p.cd=Math.max(.2,p.cd)}
 if(a.jump&&(p.y===1.58||p.kit[s]===7&&!p.jumped)){
  p.jumped=p.y>1.58;p.vy=7.1;p.y+=.01;
 }
 let x=(+!!k.KeyD)-(+!!k.KeyA)+(k.jx||0),z=(+!!k.KeyS)-(+!!k.KeyW)+(k.jz||0);
 const speed=DT*(s===2?5.65:k.aim?2.45:4.45)/Math.max(1,Math.hypot(x,z));
 const c=Math.cos(p.yaw),b=Math.sin(p.yaw);
 const nx=p.x+(x*c+z*b)*speed,nz=p.z+(z*c-x*b)*speed;
 if(!blocked(r,nx,p.z))p.x=nx;
 if(!blocked(r,p.x,nz))p.z=nz;
 if(s<2&&!p.reload&&(a.reload||!p.ammo[s]&&p.cd===0)&&p.ammo[s]<items[p.kit[s]][1])p.reload=25;
 if(a.ice||a.tap||k.fire)fire(r,p,!!a.ice);
}
function step(r){
 if(r.phase==='count'){if(--r.left<=0){r.phase='fight';r.left=1700}return}
 if(r.phase==='break'){
  if(--r.left<=0){
   if(Math.max(...r.score)>=5)r.phase='end';else round(r);
  }
  return;
 }
 if(r.phase!=='fight')return;
 for(const p of r.players){
  if(Date.now()-p.seen>450){p.input={};p.actions={}}
  playerStep(r,p);
 }
 bombs(r);
 let health=[0,0];
 for(const p of r.players)health[p.team]+=p.hp;
 if(--r.left<=0||health.includes(0)){
  let diff=health[0]-health[1];
  r.winner=diff===0?-1:diff>0?0:1;
  if(r.winner!==-1)r.score[r.winner]++;
  r.phase='break';r.left=80;
 }
}
return {step,round,legalKit,validSkin,draft,clamp};

})();
const {step,round,legalKit,validSkin,draft,clamp}=combat;
const {items,group}=rules;

function createGame(){
 const app=express(), server=http.createServer(app);
 const io=new Server(server,{maxHttpBufferSize:32768});
 const rooms=new Map();
 app.disable('x-powered-by');
 app.get(['/', '/index.html'],(req,res)=>{
  const root=path.join(__dirname,'index.html');
  res.sendFile(require('node:fs').existsSync(root)?root:path.join(__dirname,'public','index.html'));
 });
 const describe=r=>({code:r.code,map:r.map,ranked:r.ranked,quick:r.quick,host:r.players[0]?.id,
  players:r.players.map(({id,name,team,look})=>({id,name,team,look}))});
 function beginKit(r){
  if(r.ranked)draft(r);
  r.phase='kit';r.left=900;
  io.to(r.code).emit('kit',{...describe(r),bans:r.bans,faces:Object.fromEntries(r.players.map(p=>[p.id,p.avatar]))});
 }
 function begin(r){
  r.players.forEach((p,i)=>p.team=i%2);
  if(r.ranked){r.phase='draft';r.left=500;io.to(r.code).emit('draft',describe(r))}
  else beginKit(r);
 }
 function close(r,reason=''){
  io.to(r.code).emit('ended',{reason,score:r.score});
  for(const p of r.players){p.socket.leave(r.code);p.socket.data.room=null}
  rooms.delete(r.code);
 }
 function leave(s){
  const r=s.data.room;if(!r)return;
  s.data.room=null;s.leave(r.code);
  r.players=r.players.filter(p=>p.socket!==s);
  if(!r.players.length){rooms.delete(r.code);return}
  if(r.phase==='lobby'){io.to(r.code).emit('lobby',describe(r));return}
  if(r.ranked&&['fight','count','break'].includes(r.phase)){
   if(Math.max(...r.score)<5)r.score[r.players[0].team]=5;
   close(r);
  }else close(r,'Игрок вышел. Матч остановлен без потери рейтинга.');
 }
 io.on('connection',s=>{
  const id=randomUUID();s.emit('identity',id);
  const error=message=>s.emit('notice',message);
  s.on('enter',data=>{
   if(s.data.room||!data||!['create','join','quick'].includes(data.mode))return;
   const name=String(data.name||'').trim().slice(0,16);
   if(!/^[a-zа-яё0-9_-]{1,16}$/iu.test(name))return error('Ник может содержать буквы, цифры, дефис и подчёркивание.');
   const quick=data.mode==='quick';
   let r;
   if(data.mode==='join'){
    r=rooms.get(String(data.code).trim().toUpperCase());
    if(!r||r.phase!=='lobby'||r.quick||r.players.length>=10)return error('Комната закрыта, заполнена или код неверен.');
   }
   if(quick)r=[...rooms.values()].find(x=>x.quick&&x.phase==='lobby');
   if(!r){
    let code;do{code=randomBytes(3).toString('hex').toUpperCase()}while(rooms.has(code));
    r={code,quick,ranked:quick,players:[],phase:'lobby',map:randomInt(4),bans:[],round:0,score:[0,0],left:12000};
    rooms.set(code,r);
   }
   const avatar=typeof data.avatar==='string'&&data.avatar.length<=18000&&/^data:image\/jpeg;base64,\/9j\/[a-zA-Z0-9+/]+=*$/.test(data.avatar)?data.avatar:'';
   const p={id,name,avatar,socket:s,look:Number.isInteger(data.look)?clamp(data.look,0,251):0,team:r.players.length%2,shots:0,hits:0,kills:0};
   r.players.push(p);s.data.room=r;s.data.p=p;s.join(r.code);
   io.to(r.code).emit('lobby',describe(r));
   if(quick&&r.players.length===2)begin(r);
  });
  s.on('start',()=>{
   const r=s.data.room;
   if(!r||r.phase!=='lobby'||r.quick||r.players[0].id!==id)return;
   if(r.players.length<2||r.players.length%2)return error('Для равных команд нужно чётное число игроков.');
   begin(r);
  });
  s.on('vote',v=>{
   const {room:r,p}=s.data;
   if(r?.phase!=='draft'||p.vote||!Array.isArray(v)||v.length!==2||![0,1,2,3].includes(v[0])||!Number.isInteger(v[1])||!items[v[1]])return;
   p.vote=v;if(r.players.every(x=>x.vote))beginKit(r);
  });
  s.on('ready',d=>{
   const {room:r,p}=s.data;
   if(r?.phase!=='kit'||!legalKit(d?.kit,r.bans)||p.kit)return;
   p.kit=d.kit;
   p.wear=items.map((_,g)=>validSkin(g,d.wear?.[g]));
   if(r.players.every(x=>x.kit))round(r);
  });
  s.on('input',d=>{
   const {room:r,p}=s.data;
   if(!r||r.phase!=='fight'||!d||d.round!==r.round||!p.hp)return;
   const num=(v,n)=>Number.isFinite(v)?clamp(v,-n,n):0;
   p.seen=Date.now();
   p.input={yaw:num(d.yaw,1e5),pitch:num(d.pitch,1.42),jx:num(d.jx,1),jz:num(d.jz,1),slot:Number.isInteger(d.slot)?clamp(d.slot,0,3):p.slot};
   for(const k of ['KeyW','KeyS','KeyA','KeyD','fire','aim'])p.input[k]=d[k]===true;
   for(const k of ['tap','jump','reload','ice'])if(d[k]===true)p.actions[k]=true;
  });
  s.on('leave',()=>leave(s));s.on('disconnect',()=>leave(s));
 });
 let tick=0;
 const timer=setInterval(()=>{
  tick++;
  for(const r of rooms.values()){
   if(['lobby','kit','draft'].includes(r.phase)){
    if(--r.left<=0){
     if(r.phase==='draft')beginKit(r);else close(r,'Время ожидания истекло');
    }
    continue;
   }
   step(r);
   if(r.phase==='end'){close(r);continue}
   const players=r.players.map(p=>{
    const {id,x,y,z,yaw,pitch,hp,slot,ammo,shots,kills,hits,reload,freeze,ice,blind,deadBy,lastGun,cd}=p;
    return {id,x,y,z,yaw,pitch,hp,slot,ammo,shots,kills,hits,reload,freeze,ice,blind,deadBy,lastGun,cd,gun:p.kit[slot]};
   });
   io.to(r.code).emit('state',{tick,code:r.code,round:r.round,phase:r.phase,left:r.left,players,score:r.score,winner:r.winner,
    bombs:r.bombs.map(b=>b.o),effects:r.effects});
  }
 },1000/20);
 timer.unref();
 return {server,stop(){clearInterval(timer);io.close()}};
}
if(require.main===module && process.argv.includes('--test')){
const test=require('node:test');
const assert=require('node:assert/strict');
const {once}=require('node:events');
const {io}=require('socket.io-client');


const wait=t=>new Promise(r=>setTimeout(r,t));
async function game(t,n){
 const {server,stop}=createGame();
 server.listen(0,'127.0.0.1');await once(server,'listening');
 const clients=Array.from({length:n},()=>io('http://127.0.0.1:'+server.address().port,{transports:['websocket']}));
 t.after(()=>{clients.forEach(s=>s.close());stop()});
 const ids=await Promise.all(clients.map(s=>once(s,'identity').then(([id])=>id)));
 assert.equal(new Set(ids).size,n);return clients;
}
const ready={kit:[0,1,2,9],wear:[]};
test('Rooms isolate players, reject fake coordinates and broadcast every 50 ms',{timeout:12000},async t=>{
 const [a,b,c]=await game(t,3);
 a.emit('enter',{mode:'create',name:'Альфа'});
 const [room]=await once(a,'lobby');
 c.emit('enter',{mode:'create',name:'Gamma'});
 let leaked=0;c.on('state',()=>leaked++);
 b.emit('enter',{mode:'join',name:'Beta',code:room.code});
 await once(a,'lobby');
 a.emit('start');await once(b,'kit');
 a.emit('ready',ready);b.emit('ready',ready);
 const frames=[];b.on('state',d=>frames.push(d));
 await once(b,'state');await wait(1080);
 assert.ok(frames.length>=18&&frames.length<=25,'Frequency: '+frames.length);
 for(let i=1;i<frames.length;i++)assert.equal(frames[i].tick,frames[i-1].tick+1);
 while(frames.at(-1).phase!=='fight')await once(b,'state');
 a.emit('input',{round:1,yaw:0,pitch:0,KeyW:true,x:80,z:-8,hp:500,fire:true});
 await wait(340);
 const [p,q]=frames.at(-1).players;
 assert.equal(p.x,-2);assert.ok(p.z<18&&p.z>=16);assert.equal(p.hp,100);
 assert.ok(p.shots>0&&p.ammo[0]<20);assert.equal(q.hp,100);
 assert.equal(leaked,0);
 a.disconnect();const [end]=await once(b,'ended');assert.ok(end.reason);
});
test('Ranked queue and votes produce the same map and bans',{timeout:7000},async t=>{
 const [a,b]=await game(t,2);
 const start=once(a,'draft');
 for(const s of [a,b])s.emit('enter',{mode:'quick',name:'Игрок'});
 await start;
 const kits=[once(a,'kit'),once(b,'kit')];
 a.emit('vote',[0,0]);b.emit('vote',[1,4]);
 const [[u],[v]]=await Promise.all(kits);
 assert.deepEqual(u,v);assert.ok(u.map>=2);assert.equal(u.bans.length,3);assert.ok(!legalKit(ready.kit,u.bans));
});
test('Server controls headshots, freeze, obstacle collision, HP and rounds',()=>{
 const r={phase:'kit',round:0,score:[0,0],map:0,players:[0,1].map(team=>({team,kit:[8,1,2,9],wear:Array(14).fill(0),seen:Date.now(),hits:0,kills:0,shots:0}))};
 round(r);r.phase='fight';
 let [a,b]=r.players;
 b.x=a.x;b.z=a.z-2;
 a.actions.ice=true;step(r);
 assert.ok(b.freeze>=159);
 b.freeze=0;a.slot=1;a.cd=0;a.input={slot:1,yaw:0,pitch:.1,fire:true};
 step(r);assert.equal(b.hp,70);
 a.x=b.x=0;a.z=4;b.z=-4;a.cd=0;a.input.pitch=0;
 step(r);assert.equal(b.hp,70);
 a.x=b.x=-2;a.z=18;b.z=16;b.hp=20;a.cd=0;
 step(r);assert.equal(r.phase,'break');assert.equal(a.kills,1);assert.deepEqual(r.score,[1,0]);
 for(let j=0;j<80;j++)step(r);
 assert.equal(b.hp,100);assert.equal(r.round,2);
});

}else if(require.main===module){
 const port=process.env.PORT || 3000;
 createGame().server.listen(port,()=>console.log('Dustshift · port '+port));
}
module.exports={createGame};


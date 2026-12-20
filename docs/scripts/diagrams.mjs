import fs from 'node:fs';
import path from 'node:path';
const e=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const dark='#183C3D', accent='#14665F', gold='#FFD6B6', ink='#183C3D';
const txt=(x,y,t,size=26,color=ink,weight=500,anchor='start')=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${color}">${e(t)}</text>`;
const box=(x,y,w,h,color,r=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}"/>`;
export function draw(root,c,n){
 const number=String(n).padStart(2,'0');
 let out=`<svg xmlns="http://www.w3.org/2000/svg" width="760" height="396" viewBox="0 0 760 396" role="img" aria-labelledby="t d"><title id="t">${e(c.fig)}</title><desc id="d">${e(c.rows.map(r=>r.join(' ')).join('。'))}</desc><g font-family="PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif">`;
 out+=box(0,0,760,396,'#EAF3EE',22)+txt(36,60,c.fig,34,dark,700)+box(639,24,88,46,dark,23)+txt(683,56,number,26,'#fff',600,'middle');
 if(n===8){
  const rel='assets/guide-08.svg';
  fs.copyFileSync(path.join(root,'assets/proof.svg'),path.join(root,rel));
  return '!['+c.fig+']('+rel+')';
 }
 if(n===7){
  out+=box(25,94,710,276,'#fff')+txt(53,140,'展区',23,dark,650)+txt(260,140,'展签数',23,dark,650)+txt(405,140,'用纸与空格',23,dark,650);
  for(const [i,[zone,tags]] of [['旧时书桌',9],['街边声响',11],['巷口小店',5]].entries()){
   const y=207+i*65,papers=Math.ceil(tags/4);
   out+=txt(53,y,zone,25)+txt(260,y,tags+' 张',25);
   for(let j=0;j<papers;j++){
    const x=405+j*55;
    out+=box(x,y-32,46,44,'#e0ebe5',4);
    for(let k=0;k<4;k++)out+=box(x+4+(k%2)*20,y-28+Math.floor(k/2)*19,17,16,j*4+k<tags?accent:'#fff',2);
   }
   out+=txt(584,y,papers+' 张 · 余 '+(papers*4-tags)+' 格',21,dark,600);
  }
 }else if([1,4,5,6,9,10,12,14,15,16,19,20].includes(n)){
  for(const [i,[label,note]] of c.rows.entries()){
   const y=94+i*94;
   out+=box(25,y,710,82,'#fff')+box(25,y,210,82,i===2?'#FFD6B6':'#D2E5DB')+txt(130,y+51,label,label.length>7?24:27,ink,650,'middle')+txt(255,y+51,note,note.length>17?23:27,ink,500);
  }
 }else{
  out+=box(62,133,4,190,'#BCD0C8',2);
  for(const [i,[label,note]] of c.rows.entries()){
   const y=94+i*94;
   out+=box(106,y,628,82,'#fff')+box(36,y+13,56,56,i===2?gold:accent,28)+txt(64,y+51,i+1,26,i===2?ink:'#fff',600,'middle')+txt(132,y+51,label,label.length>6?24:27,accent,650)+txt(335,y+51,note,note.length>14?23:26);
  }
 }
 out+='</g></svg>';
 const rel='assets/guide-'+number+'.svg';fs.writeFileSync(path.join(root,rel),out);
 return '!['+c.fig+']('+rel+')';
}

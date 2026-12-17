import { deflateSync } from "node:zlib";
import { mkdirSync, writeFileSync } from "node:fs";
const W=1024,H=1024,px=new Uint8Array(W*H*3);
type C=[number,number,number];
const INK:C=[38,34,54],CREAM:C=[255,243,214],ORANGE:C=[244,140,60],DARKOR:C=[214,102,38],PINK:C=[255,170,180],TEAL:C=[38,166,154],NAVY:C=[35,48,92],WHITE:C=[255,255,255],GREY:C=[120,128,150],LGREY:C=[205,212,228],RED:C=[226,62,72],YEL:C=[255,205,66];
function set(x:number,y:number,c:C){x|=0;y|=0;if(x<0||y<0||x>=W||y>=H)return;const i=(y*W+x)*3;px[i]=c[0];px[i+1]=c[1];px[i+2]=c[2];}
function rect(x:number,y:number,w:number,h:number,c:C){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)set(i,j,c);}
function ell(cx:number,cy:number,rx:number,ry:number,c:C){for(let y=cy-ry;y<cy+ry;y++)for(let x=cx-rx;x<cx+rx;x++){const dx=(x-cx)/rx,dy=(y-cy)/ry;if(dx*dx+dy*dy<=1)set(x,y,c);}}
function ring(cx:number,cy:number,rx:number,ry:number,t:number,c:C){for(let y=cy-ry-t;y<cy+ry+t;y++)for(let x=cx-rx-t;x<cx+rx+t;x++){const dx=(x-cx)/rx,dy=(y-cy)/ry,d=dx*dx+dy*dy;if(d<=1&&d>Math.pow(1-t/Math.max(rx,ry),2))set(x,y,c);}}
function tri(x1:number,y1:number,x2:number,y2:number,x3:number,y3:number,c:C){const minx=Math.min(x1,x2,x3),maxx=Math.max(x1,x2,x3),miny=Math.min(y1,y2,y3),maxy=Math.max(y1,y2,y3);const d=(y2-y3)*(x1-x3)+(x3-x2)*(y1-y3);for(let y=miny;y<=maxy;y++)for(let x=minx;x<=maxx;x++){const a=((y2-y3)*(x-x3)+(x3-x2)*(y-y3))/d,b=((y3-y1)*(x-x3)+(x1-x3)*(y-y3))/d;if(a>=0&&b>=0&&a+b<=1)set(x,y,c);}}
function line(x1:number,y1:number,x2:number,y2:number,t:number,c:C){const n=Math.max(Math.abs(x2-x1),Math.abs(y2-y1),1);for(let i=0;i<=n;i++)ell(x1+(x2-x1)*i/n,y1+(y2-y1)*i/n,t,t,c);}
function rrect(x:number,y:number,w:number,h:number,r:number,c:C){rect(x+r,y,w-2*r,h,c);rect(x,y+r,w,h-2*r,c);ell(x+r,y+r,r,r,c);ell(x+w-r,y+r,r,r,c);ell(x+r,y+h-r,r,r,c);ell(x+w-r,y+h-r,r,r,c);}
// background wall + floor
rect(0,0,W,H,CREAM);rect(0,760,W,264,TEAL);
for(let i=0;i<14;i++)ell(60+i*74,90+(i%3)*46,16,16,i%2?YEL:PINK);
// poster
rrect(64,64,300,210,18,WHITE);rrect(64,64,300,210,18,WHITE);ring(214,169,146,101,6,INK);
ell(150,150,44,44,YEL);tri(118,128,132,84,164,116,ORANGE);tri(150,116,186,84,196,132,ORANGE);ell(150,158,40,34,ORANGE);
ell(136,150,6,9,INK);ell(166,150,6,9,INK);line(140,172,160,172,4,INK);
rect(224,120,110,16,INK);rect(224,152,84,16,GREY);rect(224,184,98,16,GREY);
// laptop screen
rrect(262,238,560,392,26,NAVY);rrect(286,262,512,344,16,[190,232,255]);
rect(286,262,512,54,INK);ell(318,289,11,11,RED);ell(352,289,11,11,YEL);ell(386,289,11,11,TEAL);
// code gibberish on screen (cat typed it)
for(let r=0;r<5;r++)for(let k=0;k<16;k++)if((r*7+k)%3)rect(312+k*28,348+r*48,18,10,NAVY);
// keyboard base
tri(212,630,872,630,964,920,NAVY);tri(212,630,964,920,60,920,NAVY);
tri(238,652,846,652,922,896,[52,66,118]);tri(238,652,922,896,162,896,[52,66,118]);
for(let r=0;r<4;r++)for(let k=0;k<11;k++){const x=210+k*58-r*8,y=676+r*54;rrect(x,y,48,40,8,(r+k)%7==0?YEL:LGREY);}
rrect(360,884,330,30,10,LGREY);
// cat body sitting on keyboard
ell(545,700,215,170,ORANGE);ell(545,735,140,118,[255,214,170]);
for(let i=-2;i<=2;i++)line(545+i*64,566,545+i*74,618,9,DARKOR);
// tail curling right with stripes
for(let a=0;a<40;a++){const t=a/40,x=730+Math.sin(t*2.6)*120,y=790-Math.cos(t*2.2)*95;ell(x,y,34,30,a%8<4?ORANGE:DARKOR);}
// head
tri(408,392,438,262,540,352,ORANGE);tri(682,392,652,262,550,352,ORANGE);
tri(430,374,448,300,512,350,PINK);tri(660,374,642,300,578,350,PINK);
ell(545,452,185,158,ORANGE);
for(let i=-1;i<=1;i++)line(545+i*58,312,545+i*58,352,9,DARKOR);
// guilty wide eyes looking sideways
ell(478,438,42,48,WHITE);ell(612,438,42,48,WHITE);
ell(458,446,17,24,INK);ell(592,446,17,24,INK);ell(452,436,6,8,WHITE);ell(586,436,6,8,WHITE);
line(430,378,512,398,10,INK);line(660,378,578,398,10,INK);
// nose + flat denial mouth
tri(530,492,560,492,545,512,PINK);line(545,512,545,526,5,INK);line(505,538,585,538,7,INK);
// whiskers
for(const s of[-1,1])for(let i=0;i<3;i++)line(545+s*70,500+i*16,545+s*205,478+i*30,4,INK);
// raised paw swearing innocence
line(712,660,806,520,42,ORANGE);ell(818,492,58,66,ORANGE);
for(let i=0;i<4;i++)ell(782+i*26,438,17,30,ORANGE);
ell(818,500,30,34,PINK);
for(let i=0;i<4;i++)ell(782+i*26,452,9,12,PINK);
// other paw ON the keys
line(382,680,330,796,40,ORANGE);ell(322,812,62,40,ORANGE);
for(let i=0;i<4;i++)ell(282+i*28,842,15,18,ORANGE);
// speech bubble
rrect(596,52,392,178,34,WHITE);ring(792,141,192,85,7,INK);
tri(700,222,760,222,716,300,WHITE);line(700,222,716,300,6,INK);line(760,222,716,300,6,INK);
// bitmap font 5x7
const F:Record<string,string[]>={A:["01110","10001","10001","11111","10001","10001","10001"],B:["11110","10001","10001","11110","10001","10001","11110"],C:["01110","10001","10000","10000","10000","10001","01110"],D:["11100","10010","10001","10001","10001","10010","11100"],E:["11111","10000","10000","11110","10000","10000","11111"],G:["01110","10001","10000","10111","10001","10001","01111"],H:["10001","10001","10001","11111","10001","10001","10001"],I:["01110","00100","00100","00100","00100","00100","01110"],K:["10001","10010","10100","11000","10100","10010","10001"],L:["10000","10000","10000","10000","10000","10000","11111"],M:["10001","11011","10101","10101","10001","10001","10001"],N:["10001","11001","10101","10011","10001","10001","10001"],O:["01110","10001","10001","10001","10001","10001","01110"],P:["11110","10001","10001","11110","10000","10000","10000"],Q:["01110","10001","10001","10001","10101","10010","01101"],R:["11110","10001","10001","11110","10100","10010","10001"],S:["01111","10000","10000","01110","00001","00001","11110"],T:["11111","00100","00100","00100","00100","00100","00100"],U:["10001","10001","10001","10001","10001","10001","01110"],V:["10001","10001","10001","10001","10001","01010","00100"],W:["10001","10001","10001","10101","10101","10101","01010"],Y:["10001","10001","01010","00100","00100","00100","00100"]," ":["00000","00000","00000","00000","00000","00000","00000"],"'":["00100","00100","01000","00000","00000","00000","00000"],"!":["00100","00100","00100","00100","00100","00000","00100"]};
function text(s:string,x:number,y:number,sc:number,c:C){let cx=x;for(const ch of s.toUpperCase()){const g=F[ch]||F[" "];for(let r=0;r<7;r++)for(let k=0;k<5;k++)if(g[r][k]=="1")rect(cx+k*sc,y+r*sc,sc,sc,c);cx+=6*sc;}}
function textW(s:string,sc:number){return s.length*6*sc-sc;}
text("DENY",792-textW("DENY",8)/2,72,8,RED);
text("EVERYTHING!",792-textW("EVERYTHING!",5)/2,150,5,INK);
// caption banner
rrect(92,934,840,64,18,INK);
text("THE KEYBOARD DID IT",512-textW("THE KEYBOARD DID IT",6)/2,950,6,YEL);
// PNG encode
const crcT=new Int32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;crcT[n]=c;}
function crc(buf:Uint8Array){let c=-1;for(const b of buf)c=crcT[(c^b)&255]^(c>>>8);return (c^-1)>>>0;}
function chunk(type:string,data:Uint8Array){const out=new Uint8Array(12+data.length);const dv=new DataView(out.buffer);dv.setUint32(0,data.length);for(let i=0;i<4;i++)out[4+i]=type.charCodeAt(i);out.set(data,8);dv.setUint32(8+data.length,crc(out.subarray(4,8+data.length)));return out;}
const raw=new Uint8Array(H*(1+W*3));for(let y=0;y<H;y++){raw[y*(1+W*3)]=0;raw.set(px.subarray(y*W*3,(y+1)*W*3),y*(1+W*3)+1);}
const ihdr=new Uint8Array(13);const dv=new DataView(ihdr.buffer);dv.setUint32(0,W);dv.setUint32(4,H);ihdr[8]=8;ihdr[9]=2;
const png=Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk("IHDR",ihdr),chunk("IDAT",deflateSync(raw,{level:9})),chunk("IEND",new Uint8Array(0))]);
mkdirSync(process.env.MAKEFUN_OUTPUT_DIR||"/output",{recursive:true});
writeFileSync((process.env.MAKEFUN_OUTPUT_DIR||"/output")+"/entry.png",png);
console.log("entry.png",png.length,"bytes");

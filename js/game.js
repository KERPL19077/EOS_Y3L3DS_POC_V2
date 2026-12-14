/* V3: The Schema Builder. The question is at the top of a spreadsheet and the answers are rows of the sheet.
   The learner ticks a row and presses Save. Steps to put in order are rows that slide up and down.
   Progress is a database diagram: six tables, one per ILM, with three rows each. Every saved answer fills one row,
   right or wrong. When both tables of a stage are full they are linked by a key (Foundations, Queries, Tables);
   after question 18 every table is linked. */
const STAGES=["Foundations","Queries","Tables"];
const TABLES=["Basics","Commands","Filters","Sorting","Groups","Changes"];
const INK="#12291f",HUE=["#1f9d55","#2f7de1","#e08a0b"];
// One table: a header and three rows. n = rows filled; the newest one grows in.
function table(x,y,t,n,fresh,w=124){
 const g=Math.floor(t/2),rows=[0,1,2].map(j=>{const on=j<n,ry=y+40+j*26;
  return on?`<rect class="cell ${fresh&&j===n-1?"new":""}" x="${x+8}" y="${ry}" width="${w-16}" height="20" rx="4" fill="${HUE[g]}" opacity="${.55+j*.15}"/>${j===0?`<circle cx="${x+20}" cy="${ry+10}" r="5" fill="#fff"/>`:""}`
   :`<rect x="${x+8}" y="${ry}" width="${w-16}" height="20" rx="4" fill="#f1f6f3" stroke="#c9d8cf" stroke-width="2" stroke-dasharray="5 4"/>`;}).join("");
 return `<g><rect x="${x}" y="${y}" width="${w}" height="124" rx="10" fill="#fff" stroke="${n?INK:"#b7c9bf"}" stroke-width="4"/>
  <path d="M${x} ${y+10}a10 10 0 0 1 10-10h${w-20}a10 10 0 0 1 10 10v20h-${w}z" fill="${n?HUE[g]:"#c9d8cf"}"/>
  <text x="${x+w/2}" y="${y+23}" text-anchor="middle" class="tname">${TABLES[t]}</text>${rows}</g>`;
}
// A link between two tables, with a key in the middle.
const link=(x1,y1,x2,y2,fresh)=>`<g class="link ${fresh?"new":""}"><path d="M${x1} ${y1}L${x2} ${y2}" stroke="${INK}" stroke-width="5" stroke-dasharray="2 0"/>
 <circle cx="${(x1+x2)/2}" cy="${(y1+y2)/2}" r="13" fill="#ffd24d" stroke="${INK}" stroke-width="4"/><path d="M${(x1+x2)/2-4} ${(y1+y2)/2}h10" stroke="${INK}" stroke-width="4"/></g>`;
// The database diagram. Tall (2 columns x 3 rows) for landscape, wide (3 columns x 2 rows) for portrait.
function schema(done,fresh,count,wide){
 const filled=t=>Math.max(0,Math.min(3,done-t*3)),stage=g=>done>=(g+1)*6,isNew=g=>fresh&&done===(g+1)*6;
 const pos=wide?t=>[16+Math.floor(t/2)*162,16+(t%2)*164]:t=>[16+(t%2)*150,16+Math.floor(t/2)*170];
 let links="";
 [0,1,2].forEach(g=>{if(!stage(g))return;const [a,b]=[pos(2*g),pos(2*g+1)];
  links+=wide?link(a[0]+62,a[1]+124,b[0]+62,b[1],isNew(g)):link(a[0]+124,a[1]+62,b[0],b[1]+62,isNew(g));});
 if(done>=18)[0,1].forEach(g=>{const [a,b]=[pos(2*g+(wide?0:1)),pos(2*g+2+(wide?0:1))];
  links+=wide?link(a[0]+124,a[1]+62,b[0],b[1]+62,fresh):link(a[0]+62,a[1]+124,b[0]+62,b[1],fresh);});
 const W=wide?496:290,H=wide?304:524;
 const ready=done>=18?`<g class="ready ${fresh?"new":""}"><rect x="${W/2-84}" y="${H-2}" width="168" height="34" rx="17" fill="${INK}"/><text x="${W/2}" y="${H+21}" text-anchor="middle" class="rtext">Database ready</text></g>`:"";
 return `<svg class="${wide?"sv-wide":"sv-tall"}" viewBox="0 0 ${W} ${H+(count||done>=18?40:0)}" aria-hidden="true">${links}${range(6).map(t=>table(...pos(t),t,filled(t),fresh&&done>t*3&&done<=t*3+3)).join("")}
  ${count&&done<18?`<text x="${W/2}" y="${H+28}" text-anchor="middle">${done} of 18 rows saved</text>`:ready}</svg>`;
}
const GAME={
 key:"Y3_L3_DS_EOS_V3",title:"The Schema Builder",
 lead:"Tick the row with your answer and save it. Every saved row fills a table in your database.",
 how:{pick:"Tick the row with your answer.",order:"Drag the rows into order, or use the arrows."},
 start:"Open the sheet",lock:"Save",boxLabel:"",
 stages:STAGES,
 rests:[{title:"Foundations are linked",line:"Next is Queries: filtering, sorting and limiting.",go:"Start Queries"},{title:"Queries are linked",line:"Last is Tables: grouping and changing tables.",go:"Start Tables"}],
 done:"Your database is complete!",
 practice:["Name","Age","City"],practiceAsk:"Try it first. Tick any column name.",
 help:["Tick the row with your answer.","Changed your mind? Tick another row.","Press Save to lock your answer."],
 helpNote:"You can change your answer until you press Save. For steps, drag the rows into order or use the arrows.",
 size:{q:[44,54],opt:[34,40],row:[30,36],box:[30,36]},
 walkTitle:"How it works",
 walkOrder:{ask:"Example: put the steps of a data project in order.",steps:["Clean the data","Collect the data","Share the results","Analyse the data"],drag:[1,0],up:[3]},
 // The intro walkthrough: one part per entry. "show" picks the picture, "audio" is the recorded voice and "say" is the caption.
 // Replace an audio file to change the voice; keep "say" the same as what is spoken. Without the file, the browser reads "say" aloud.
 walk:[
  {title:"Intro",show:"title",audio:"audio/walk-1.wav",say:"Welcome to The Schema Builder, your final Data Science challenge. There are 18 questions, and it takes about 20 minutes. First, you get one practice question. It is not marked."},
  {title:"Read",show:"read",audio:"audio/walk-2.wav",say:"Each question is at the top of the sheet. Read it first. The answer rows come out after a few seconds, or press I've read it."},
  {title:"Tick",show:"pick",audio:"audio/walk-3.wav",say:"Some questions are true or false, and some have three answers. Tick the row you think is right."},
  {title:"Save",show:"lock",audio:"audio/walk-4.wav",say:"Changed your mind? Tick another row. When you are sure, press Save. After that, your answer is locked."},
  {title:"Order",show:"order",audio:"audio/walk-5.wav",say:"Some questions ask you to put steps in order. Drag a row up or down, or use the arrows. When the order looks right, press Save."},
  {title:"Tables",show:"grow",audio:"audio/walk-6.wav",say:"Every saved answer fills one row of a table in your database. Six rows link a stage: Foundations, Queries and Tables. You get a short break after each stage."},
  {title:"Badge",show:"badge",audio:"audio/walk-7.wav",say:"At the end, you see your points and your badge. Harder questions earn more points. Read carefully, think like a data analyst, and press Open the sheet when you are ready."}
 ],
 layout(P,H,{n=3,kind="pick"}={}){
  const e=P?H-1710:H-1002,a=Math.round(e*(P?.4:.6));
  let L;
  if(P){const y=1240+Math.round(e*.5),h=420+Math.round(e*.3);
   L={sheet:[36,30,1008,520+a/2],ask:[100,150,924,364+a/2],how:[40,566+a*.75,1000,70],tray:[20,650+a,1040,554],
    progress:[40,y,620,h],lock:[690,y+(h-250)/2,350,250]};
   L.tiles=range(n).map(i=>kind==="order"?[36,664+a+i*134,1008,122]:n===2?[36,706+a+i*230,1008,190]:[36,666+a+i*178,1008,164]);}
  else{L={sheet:[40,30,1000,400+a/2],ask:[100,132,920,282+a/2],how:[48,452+a*.75,960,50],tray:[40,506+a,1000,456],
    progress:[1070,24,340,640+a],lock:[1070,700+a,340,262]};
   L.tiles=range(n).map(i=>kind==="order"?[56,520+a+i*108,968,96]:n===2?[56,559+a+i*190,968,160]:[56,522+a+i*146,968,132]);}
  return L;
 },
 hot:([x,y,w,h])=>[x+150,y+h/2],
 back:(L,stage)=>`<div class="sheet" style="${at(L.sheet)}"><p class="fx"><b>fx</b><span>${STAGES[stage]}</span></p><p class="cols">${"ABCDEFGHIJKL".split("").map(c=>`<i>${c}</i>`).join("")}</p><p class="rnums">${range(8).map(n=>`<i>${n+1}</i>`).join("")}</p></div>
  <div class="tray" style="${at(L.tray)}"></div>`,
 tile:'<i class="cellbg"></i><i class="rnum"></i><i class="check"></i>',
 row:'<i class="line"></i><i class="grip"></i>',
 arrow:'<svg viewBox="0 0 20 20"><path d="M10 4l6 7h-4v5H8v-5H4z" fill="currentColor"/></svg>',
 progress:(done,fresh)=>schema(done,fresh,true,false)+schema(done,fresh,true,true),
 art:n=>schema((n+1)*6,false,false,false),
 pickSound(){noise(0,.04,2400,.3);tone(990,.02,.08,"triangle",.08);},
 moveSound(){noise(0,.05,1200,.25);},
 lockSound(){tone(523,0,.12,"sine",.12);tone(784,.1,.14,"sine",.12);tone(1047,.22,.4,"sine",.12);}
};

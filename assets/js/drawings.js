/* ═══ SHEET DRAWINGS — hand-built SVG system diagrams, one per case study ═══
   window.DRAWINGS[id]() → SVG string (viewBox 1000×480).
   Hover targets: <g class="hot" data-t data-b>. Lines with .draw animate in. */
(function(){
  const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
  let D=0; const d=()=>(D++);
  const hot=(t,b,inner)=>`<g class="hot" data-t="${esc(t)}" data-b="${esc(b)}">${inner}</g>`;
  const rect=(x,y,w,h,cls='bx',rx=6)=>`<rect class="${cls} draw" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="--d:${d()}"/>`;
  const frect=(x,y,w,h,cls='fill',rx=2,op)=>`<rect class="${cls} fadein" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="--d:${d()}${op!=null?`;fill-opacity:${op}`:''}"/>`;
  const path=(p,cls='ln')=>`<path class="${cls} draw" d="${p}" style="--d:${d()}"/>`;
  const line=(x1,y1,x2,y2,cls='ln')=>path(`M${x1} ${y1}L${x2} ${y2}`,cls);
  const circ=(cx,cy,r,cls='ln')=>`<circle class="${cls} draw" cx="${cx}" cy="${cy}" r="${r}" style="--d:${d()}"/>`;
  const ell=(cx,cy,rx,ry,cls='ln')=>`<ellipse class="${cls} draw" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" style="--d:${d()}"/>`;
  const txt=(x,y,s,cls='',a='start',rot)=>`<text class="fadein ${cls}" x="${x}" y="${y}" text-anchor="${a}" style="--d:${d()}"${rot?` transform="rotate(${rot} ${x} ${y})"`:''}>${s}</text>`;
  const head=(x2,y2,ang,h=7)=>`M${(x2-h*Math.cos(ang-.45)).toFixed(1)} ${(y2-h*Math.sin(ang-.45)).toFixed(1)}L${x2} ${y2}L${(x2-h*Math.cos(ang+.45)).toFixed(1)} ${(y2-h*Math.sin(ang+.45)).toFixed(1)}`;
  const arrow=(x1,y1,x2,y2,cls='ln ink')=>path(`M${x1} ${y1}L${x2} ${y2}${head(x2,y2,Math.atan2(y2-y1,x2-x1))}`,cls);
  /* polyline arrow through points [[x,y],...] */
  const parrow=(pts,cls='ln ink')=>{const n=pts.length,[a,b]=[pts[n-2],pts[n-1]];return path('M'+pts.map(p=>p.join(' ')).join('L')+head(b[0],b[1],Math.atan2(b[1]-a[1],b[0]-a[0])),cls)};
  const flow=p=>`<path class="flow" d="${p}"/>`;
  const pin=(x,y,n)=>`<g class="pin fadein" style="--d:${d()}"><circle cx="${x}" cy="${y}" r="9"/><text x="${x}" y="${y+.5}">${n}</text></g>`;
  const doc=(x,y,w,h)=>path(`M${x} ${y}H${x+w-14}L${x+w} ${y+14}V${y+h}H${x}Z M${x+w-14} ${y}V${y+14}H${x+w}`,'ln ink');
  const cyl=(cx,top,bot,rx,ry=11)=>path(`M${cx-rx} ${top}A${rx} ${ry} 0 0 1 ${cx+rx} ${top}A${rx} ${ry} 0 0 1 ${cx-rx} ${top}Z`,'ln ink')+path(`M${cx-rx} ${top}V${bot}A${rx} ${ry} 0 0 0 ${cx+rx} ${bot}V${top}`,'ln ink')+path(`M${cx-rx} ${(top+bot)/2}A${rx} ${ry} 0 0 0 ${cx+rx} ${(top+bot)/2}`,'ln');
  const wrap=inner=>`<svg class="dw" viewBox="0 0 1000 480" preserveAspectRatio="xMidYMid meet" role="img">${inner}</svg>`;

  const DRAWINGS={};

  /* A-01 · Brain tumor: MRI → DenseNet121 → 4-qubit circuit → 4 classes, + Grad-CAM branch */
  DRAWINGS['brain-tumor']=()=>{D=0;let s='';
    // 1 · MRI
    let m=rect(30,140,130,150,'bx ink',8)+ell(95,212,44,54)+path('M70 190c8-10 18-6 22 2s14 10 20 0','ln')+path('M64 214c10-6 16 4 26 0s16-8 28 2','ln')+path('M70 238c8 6 18 0 26 4s14 2 22-6','ln')+line(95,160,95,266,'ln dot');
    m+=txt(30,126,'MRI scan','ink big')+txt(30,312,'6,000 scans')+txt(30,326,'BRISC 2025');
    s+=hot('Input · MRI scan','6,000 brain MRI scans from BRISC 2025, in four classes: glioma, meningioma, pituitary and no tumor.',m)+pin(30,140,1);
    s+=arrow(166,215,204,215);
    // 2 · DenseNet121 (feature maps)
    let n='';[150,130,112,96,82,70].forEach((h,i)=>{const x=212+i*28,y=215-h/2;n+=rect(x,y,16,h,'bx',3)+path(`M${x} ${y}l9 -8h16l-9 8M${x+16} ${y}l9 -8v${h}l-9 8`,'ln');});
    n+=txt(210,126,'DenseNet121','ink big')+txt(210,312,'pretrained backbone')+txt(210,326,'image → features');
    s+=hot('Classical backbone','DenseNet121, pretrained, turns the scan into the features the quantum layer works on.',n)+pin(210,140,2);
    s+=arrow(392,215,430,215);
    [0,1,2,3].forEach(i=>{s+=rect(436,184+i*16,12,12,'bx',2)});s+=txt(442,258,'4-d','','middle');
    s+=arrow(452,215,468,215);
    // 3 · quantum circuit
    let q=rect(474,120,250,190,'bx soft',8);const W=[160,195,230,265];
    W.forEach((y,i)=>{q+=line(500,y,706,y,'ln ink')+txt(486,y+3.5,'q'+i,'','middle')+rect(512,y-10,26,20,'bx',3)+txt(525,y+3.5,'rx','ink','middle')+rect(556,y-10,26,20,'bx',3)+txt(569,y+3.5,'r','ink','middle')+rect(684,y-10,22,20,'bx ink',3)+path(`M${688} ${y+5}a7 7 0 0 1 14 0M695 ${y+5}l4 -7`,'ln ink');});
    [[600,0,1],[622,1,2],[644,2,3]].forEach(([x,a,b])=>{q+=line(x,W[a],x,W[b]+7,'ln ink')+`<circle class="inkf fadein" cx="${x}" cy="${W[a]}" r="3.5" style="--d:${d()}"/>`+circ(x,W[b],7,'ln ink')});
    q+=line(666,W[3],666,W[0]-7,'ln ink')+`<circle class="inkf fadein" cx="666" cy="${W[3]}" r="3.5"/>`+circ(666,W[0],7,'ln ink');
    q+=txt(474,106,'4-qubit variational circuit','ink big')+txt(474,330,'PennyLane · angle embedding')+txt(474,344,'+ entangling layers · ⟨Z⟩ readout');
    s+=hot('Quantum layer','A 4-qubit variational circuit in PennyLane: angle embedding, entangling layers, then a Pauli-Z readout on each qubit.',q)+pin(474,120,3);
    s+=arrow(730,215,766,215);
    // 4 · classes
    let c='';[['glioma',.72],['meningioma',.14],['pituitary',.09],['no tumor',.05]].forEach(([l,p],i)=>{const y=160+i*35;c+=txt(772,y+4,l)+rect(866,y-7,100,14,'bx',2)+frect(866,y-7,100*p,14,'inkf',2,.85)});
    c+=txt(772,126,'4 classes','ink big')+txt(772,312,'linear 4 → 4 · softmax')+txt(772,326,'(example output)');
    s+=hot('Output','A linear layer maps the 4 qubit readouts to 4 tumor classes. 88.3% test accuracy, +6% over the classical baseline.',c)+pin(772,140,4);
    s+=txt(872,398,'88.3%, +6%','sc','start',-4)+path('M914 380c4-10 4-22 -2-32M912 348l-5 6M912 348l5 5','ln ink');
    // 5 · Grad-CAM → report
    s+=parrow([[300,336],[300,410],[392,410]]);
    let g=rect(398,378,66,64,'bx ink',4)+circ(431,410,24,'ln')+circ(431,410,15,'ln')+`<circle class="inkf fadein" cx="431" cy="410" r="7" style="fill-opacity:.8;--d:${d()}"/>`;
    g+=txt(476,402,'Grad-CAM heatmap','ink')+txt(476,416,'where it looked');
    s+=hot('Explainability','Grad-CAM heatmaps show which part of the scan drove the prediction. They feed an auto-generated clinical report.',g)+pin(398,378,5);
    s+=arrow(604,410,646,410);
    s+=doc(652,378,50,64)+line(662,400,690,400)+line(662,410,692,410)+line(662,420,680,420)+txt(714,402,'clinical report','ink')+txt(714,416,'auto-generated');
    // deploy
    s+=hot('Deployment','React + Vite front end on Vercel, FastAPI inference service on Render.',rect(30,436,150,28,'bx',14)+txt(105,454,'react · vercel','','middle')+line(180,450,214,450,'ln dash')+rect(214,436,150,28,'bx',14)+txt(289,454,'fastapi · render','','middle'));
    return wrap(s);
  };

  /* A-02 · Misinformation: browser + extension popup ⇄ Flask API ⇄ fine-tuned BERT */
  DRAWINGS['misinformation']=()=>{D=0;let s='';
    s+=rect(30,40,560,404,'bx ink',10)+line(30,70,590,70);
    [48,62,76].forEach(x=>{s+=circ(x,55,4)});s+=rect(200,47,240,16,'bx',8)+txt(320,58.5,'news-site.com/article','','middle');
    s+=frect(60,96,330,16,'fill2',3)+frect(60,120,240,16,'fill2',3)+frect(60,148,120,6,'fill',3);
    s+=rect(60,166,330,150,'bx',4)+path('M60 166L390 316M390 166L60 316','ln dash');
    [336,350,364,378,392,406].forEach((y,i)=>{s+=frect(60,y,[500,470,490,430,480,300][i],6,'fill',3)});
    // 5 · flagged sentence
    s+=hot('Inline flag','The verdict shows up where you are already reading, in under a second. No copy-paste, no extra tab.',frect(56,359,438,16,'warn',3)+path('M500 357v22M500 358h16l-5 5 5 5h-16','ln ink')+txt(522,372,'flagged','ink'))+pin(56,367,5);
    // 1 · popup
    let p=rect(404,84,170,132,'bx ink',8)+txt(418,106,'fake news detector','ink')+line(404,116,574,116)+rect(418,128,96,22,'bx',11)+txt(466,143,'check article','','middle')+txt(418,176,'prediction')+txt(418,192,'label + confidence','ink');
    s+=hot('Browser extension','A small JavaScript extension. One click and the article you are reading gets checked in place.',p)+pin(404,84,1);
    // 2 · API
    let a=rect(650,60,180,48,'bx',6)+txt(664,80,'post /predict','ink')+txt(664,96,'article text → json')+rect(650,158,180,48,'bx',6)+txt(664,178,'flask rest api','ink')+txt(664,194,'python');
    s+=hot('Flask REST API','The extension posts the article text to /predict and gets back a label and a confidence score.',a)+pin(650,60,2)+arrow(740,108,740,156);
    s+=arrow(740,206,740,252);
    // 3 · BERT
    let b=rect(650,258,180,150,'bx ink',8)+txt(664,280,'bert-base-uncased','ink')+txt(664,296,'fine-tuned · 2 labels');[0,1,2,3,4,5].forEach(i=>{b+=rect(666,310+i*14,148,9,'bx',2)});
    s+=hot('Model','bert-base-uncased, fine-tuned for two labels: real or fake. 96% accuracy across politically diverse sources.',b)+pin(650,258,3);
    // 4 · data
    let t=cyl(918,296,360,44)+txt(918,384,'50k+ articles','ink','middle')+txt(918,398,'training data','','middle');
    s+=hot('Training data','50,000+ news articles from many sources, so the model generalises beyond one outlet’s style.',t)+pin(874,296,4)+arrow(872,330,834,330);
    // flows
    s+=flow('M574 140H612V84H650')+flow('M650 392H612V184H576');
    s+=txt(606,430,'{ label, confidence } · < 1 s','','middle');
    s+=txt(214,470,'96%, without leaving the tab','sc','start',-2);
    return wrap(s);
  };

  /* A-03 · PaperMind: ingest row + query row meeting at Pinecone */
  DRAWINGS['papermind']=()=>{D=0;let s='';
    // query row
    let qq=rect(30,92,160,52,'bx ink',8)+txt(44,112,'question','ink')+txt(44,128,'“what is the main result?”');
    s+=hot('Ask','Ask anything about the paper you uploaded.',qq);
    s+=arrow(190,118,236,118);
    s+=hot('Embed the question','The question is embedded with the same Gemini model as the chunks, so they can be compared.',rect(242,98,120,40,'bx',6)+txt(302,122,'embed query','ink','middle'));
    s+=parrow([[362,118],[500,118],[500,160]]);
    // ingest row
    let pdf=rect(44,268,70,90,'bx',3)+rect(37,275,70,90,'bx',3)+doc(30,282,70,90)+[300,312,324,336].map(y=>line(40,y,88,y)).join('');
    pdf+=txt(30,258,'paper','ink big')+txt(30,392,'pdf · pymupdf');
    s+=hot('Ingest','Upload a PDF. PyMuPDF pulls out the text and the figures.',pdf)+pin(30,282,1);
    s+=arrow(112,327,150,327);
    let ch='';[0,1,2,3,4,5].forEach(i=>{ch+=rect(160,270+i*20,90,14,'bx',2)});ch+=path('M256 274h6v32h-6M256 294h10v32h-10','ln')+txt(160,258,'chunks','ink big')+txt(160,402,'500 words')+txt(160,416,'100 overlap');
    s+=hot('Chunking','The text is split into 500-word chunks with 100 words of overlap, so no idea gets cut in half.',ch)+pin(160,270,2);
    s+=arrow(270,327,300,327);
    let em=rect(306,302,140,50,'bx',6)+txt(376,331,'[ .12  −.41  .07 … ]','num','middle')+txt(306,290,'gemini embeddings','ink big')+txt(306,372,'384-d per chunk');
    s+=hot('Embeddings','Each chunk becomes a 384-dimensional Gemini embedding.',em)+pin(306,302,3);
    s+=parrow([[446,327],[500,327],[500,292]]);
    // pinecone
    let pc=cyl(500,170,280,52)+txt(500,232,'pinecone','ink big','middle')+txt(500,248,'index','','middle');
    s+=hot('Vector store','Embeddings live in a Pinecone index. A question is embedded the same way and matched against it.',pc)+pin(448,170,4);
    s+=arrow(552,225,600,225);
    // top-5
    let tk='';[160,128,108,92,80].forEach((w,i)=>{const y=168+i*24;tk+=txt(608,y+11,'#'+(i+1))+rect(632,y,w,14,'bx',2)+frect(632,y,w,14,'fill',2)});
    tk+=txt(606,152,'top-5 chunks','ink big')+txt(606,300,'scores shown on screen');
    s+=hot('Retrieval','The 5 closest chunks come back with their similarity scores, and the scores stay visible next to the answer.',tk)+pin(606,168,5);
    s+=arrow(800,225,830,225);
    let llm=rect(836,180,140,90,'bx ink',8)+txt(850,204,'gemini 3.5','ink')+txt(850,220,'flash-lite','ink')+txt(850,244,'answers from')+txt(850,258,'those 5 only');
    s+=hot('Generation','Gemini 3.5 Flash-Lite answers using only those 5 chunks as context.',llm)+pin(836,180,6);
    s+=arrow(906,270,906,316);
    let ans=rect(836,322,140,96,'bx',8)+txt(850,344,'answer','ink')+[356,368,380].map((y,i)=>frect(850,y,[110,96,70][i],6,'fill',3)).join('')+[0,1,2].map(i=>rect(850+i*40,396,34,12,'bx',6)).join('');
    s+=hot('Answer','A grounded answer, plus the chunks it came from. Figures and semantic search sit next to it.',ans);
    s+=flow('M362 118H500V160')+flow('M552 225H598');
    s+=txt(560,452,'grounded, and it shows its work','sc','start',-2);
    return wrap(s);
  };

  /* A-04 · Grant evaluation: proposal → TF-IDF → RandomForest → transparent boosts → verdict → Turso tracking */
  DRAWINGS['grant-eval']=()=>{D=0;let s='';
    let pr=doc(30,124,100,130)+frect(42,140,60,8,'fill2',2)+[160,172,184,196,208,220,232].map((y,i)=>line(42,y,[112,104,116,98,110,90,70][i],y)).join('');
    pr+=txt(30,112,'proposal','ink big')+txt(30,276,'title + abstract')+txt(30,290,'+ a few facts');
    s+=hot('Input','A proposal’s title and abstract, plus prior publications, past grants and the requested funding.',pr)+pin(30,124,1);
    s+=arrow(136,190,166,190);
    let tf='';const F=[.9,.1,.3,0,.6,.1,0,.2,.0,.5,.1,.8,0,.3,.1,0,.4,.2,0,.7,.1,.0,.3,.6,.1,.2,.0,.5,.9,0,.1,.3,.2,0,.6,.1,.4,0,.2,.8,.1,0,.3,.5,0,.1,.7,.2,.0,.4,.1,.6,0,.3,.2,.1];
    for(let r=0;r<7;r++)for(let c=0;c<8;c++){const v=F[(r*8+c)%F.length];tf+=rect(172+c*15,140+r*15,12,12,'bx',2)+(v?frect(172+c*15,140+r*15,12,12,'inkf',2,v*.85):'')}
    tf+=txt(172,126,'tf-idf','ink big')+txt(172,276,'1,000 features');
    s+=hot('Features','A TF-IDF vectorizer turns the text into 1,000 features.',tf)+pin(172,140,2);
    s+=arrow(296,190,326,190);
    let rf='';[340,394,448].forEach(x=>{rf+=circ(x+20,150,6,'ln ink')+line(x+20,156,x+8,176)+line(x+20,156,x+32,176)+circ(x+8,182,5)+circ(x+32,182,5)+line(x+8,187,x+2,206)+line(x+8,187,x+14,206)+line(x+32,187,x+26,206)+line(x+32,187,x+38,206)+[2,14,26,38].map(dx=>circ(x+dx,210,3.5)).join('')});
    rf+=txt(334,126,'randomforest','ink big')+txt(334,240,'base probability');
    s+=hot('Model','A scikit-learn RandomForest reads the features and gives the base acceptance probability.',rf)+pin(334,140,3);
    s+=arrow(500,190,536,190);
    // waterfall
    let wf=line(552,300,812,300,'ln ink')+line(552,86,552,300,'ln');const base=300;
    const bars=[['base',0,96],['+pub',96,30],['+grt',126,16],['+abs',142,36],['+fit',178,18],['final',0,196]];
    bars.forEach(([l,o,h],i)=>{const x=562+i*42,y=base-o-h;wf+=rect(x,y,30,h,i===5?'bx ink':'bx',2)+frect(x,y,30,h,i===5?'inkf':'fill',2,i===5?.85:null)+txt(x+15,318,l,'','middle');if(i>0&&i<5)wf+=line(x-12,base-o,x,base-o,'ln dash')});
    wf+=txt(552,72,'score breakdown','ink big')+txt(700,72,'base + 4 boosts','','start');
    s+=hot('Explanation','Rule-based boosts for publications, past grants, abstract quality and funding fit are added to the base score. Each one is shown, so the verdict can be defended.',wf)+pin(552,86,4);
    // verdict band
    let vb='';['low','moderate','high','very high'].forEach((l,i)=>{vb+=rect(552+i*65,356,65,20,'bx',0)+txt(584+i*65,394,l,'','middle')});vb+=path('M764 350l-6 -9h12z','inkf')+txt(552,346,'verdict band','ink');
    s+=hot('Verdict','The final probability is clamped to 0–1 and mapped to a band: very high, high, moderate or low.',vb)+pin(552,356,5);
    s+=parrow([[818,196],[850,196],[850,130],[868,130]]);
    // turso + tracking
    let tu=cyl(920,108,180,48)+txt(920,150,'turso','ink big','middle')+txt(920,204,'hosted db','','middle');
    ['setup · phases','progress · budget','reports'].forEach((l,i)=>{tu+=rect(864,236+i*38,112,28,'bx',6)+txt(920,254+i*38,l,'','middle')});tu+=arrow(920,212,920,234);
    s+=hot('Tracking','Funded projects live in a hosted Turso database: phases, progress, budget flags and reports.',tu)+pin(872,108,6);
    s+=txt(30,452,'next.js · vercel · turso')+txt(600,452,'defensible, not just accurate','sc','start',-2);
    return wrap(s);
  };

  window.DRAWINGS=DRAWINGS;

  /* measure path lengths so .draw lines animate in; wire hover tips */
  window.prepDrawing=function(root,tipEl){
    root.querySelectorAll('.draw').forEach(el=>{try{el.style.setProperty('--len',Math.ceil(el.getTotalLength()+2))}catch(e){}});
    root.querySelectorAll('.hot').forEach(g=>{try{const b=g.getBBox();const r=document.createElementNS('http://www.w3.org/2000/svg','rect');r.setAttribute('x',b.x-6);r.setAttribute('y',b.y-6);r.setAttribute('width',b.width+12);r.setAttribute('height',b.height+12);r.setAttribute('fill','transparent');g.insertBefore(r,g.firstChild)}catch(e){}});
    if(!tipEl)return;
    const host=tipEl.parentElement;
    root.querySelectorAll('.hot').forEach(g=>{
      g.addEventListener('mousemove',e=>{const r=host.getBoundingClientRect();tipEl.innerHTML=`<b>${g.dataset.t}</b>${g.dataset.b}`;tipEl.style.left=(e.clientX-r.left)+'px';tipEl.style.top=(e.clientY-r.top)+'px';tipEl.style.opacity=1});
      g.addEventListener('mouseleave',()=>{tipEl.style.opacity=0});
    });
  };
})();

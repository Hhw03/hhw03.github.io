// Example data and fixed drawing coordinates from Hhw03/NetworkFigureAtlas
// examples/community/{karate.csv,figure.svg}, percolation/components.csv and
// framework/links/framework.json. The data are examples, never prompt inputs.
(() => {
  'use strict';
  const card = document.getElementById('network-figure-atlas');
  const $ = q => card.querySelector(q);
  const all = q => [...card.querySelectorAll(q)];
  const tabs = $('.nfa-tabs'), stage = $('#nfa-stage'), copy = $('#nfa-copy');
  const manual = $('#nfa-manual'), status = $('#nfa-status');
  const project = 'https://github.com/Hhw03/NetworkFigureAtlas';
  const gallery = new URL($('.bp-actions a').href);
  const BLUE = '#146bb0', RED = '#cb422e', INK = '#000', TEAL = '#008474';
  const updates = new URL('skills/network-figure-atlas/references/catalog.json', gallery);
  fetch(updates, {cache:'no-cache'}).then(r => r.ok ? r.json() : null).then(c => {
    if (Number.isSafeInteger(c?.previews) && c.previews > 0)
      $('#nfa-count').textContent = c.previews.toLocaleString('en-US');
  }).catch(() => {}); // Leave the last verified count visible when offline.

  const rows = [[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[1,8],[1,9],[1,11],[1,12],[1,13],[1,14],[1,18],[1,20],[1,22],[1,32],[2,3],[2,4],[2,8],[2,14],[2,18],[2,20],[2,22],[2,31],[3,4],[3,8],[3,9],[3,10],[3,14],[3,28],[3,29],[3,33],[4,8],[4,13],[4,14],[5,7],[5,11],[6,7],[6,11],[6,17],[7,17],[9,31],[9,33],[9,34],[10,34],[14,34],[15,33],[15,34],[16,33],[16,34],[19,33],[19,34],[20,34],[21,33],[21,34],[23,33],[23,34],[24,26],[24,28],[24,30],[24,33],[24,34],[25,26],[25,28],[25,32],[26,32],[27,30],[27,34],[28,34],[29,32],[29,34],[30,33],[30,34],[31,33],[31,34],[32,33],[32,34],[33,34]];
  const pos = [[0.38791,0.60075],[0.4861,0.84168],[0.621,0.606],[0.4518,0.4976],[0.2159,0.54093],[0.14887,0.43001],[0.14007,0.57628],[0.44979,0.69119],[0.63633,0.72306],[0.73182,0.92834],[0.22478,0.35998],[0.21158,0.8632],[0.35134,0.29394],[0.53435,0.70983],[0.97386,0.80175],[0.90417,0.93012],[0,0.4536],[0.37627,1],[0.84643,0.98491],[0.55158,0.51786],[0.92875,0.71212],[0.33127,0.88908],[0.96624,0.60793],[0.84241,0.30156],[0.79339,0.00887],[0.72973,0],[1,0.41337],[0.7523,0.29601],[0.70287,0.4797],[0.91904,0.43496],[0.67802,0.84915],[0.68026,0.33181],[0.83565,0.70961],[0.7707,0.61296]];
  const group = "AAAAAAAAABAAAABBAABABABBBBBBBBBBBB";
  const degree = [0,0.1,0.2,0.3,0.4,0.5,0.6,0.7,0.75,0.8,0.85,0.9,0.95,1,1.05,1.1,1.15,1.2,1.25,1.3,1.35,1.4,1.5,1.6,1.7,1.8,1.9,2,2.1,2.2,2.3,2.4];
  const curves = {"128":[[0.007813,0.007813,0,0],[0.019379,0.016113,0.000315,0.000159],[0.025665,0.020355,0.000443,0.000319],[0.03241,0.024963,0.000634,0.000357],[0.040283,0.029694,0.000816,0.000461],[0.04895,0.035217,0.001066,0.000615],[0.062286,0.042664,0.001555,0.000827],[0.079651,0.050507,0.002073,0.001031],[0.089844,0.055725,0.002467,0.001194],[0.102203,0.061188,0.002888,0.001321],[0.116974,0.065552,0.003627,0.001457],[0.136871,0.069214,0.004289,0.00163],[0.154602,0.074677,0.005017,0.001746],[0.175293,0.078247,0.005613,0.001858],[0.201691,0.082336,0.006317,0.002068],[0.233124,0.082245,0.007221,0.002153],[0.262787,0.086243,0.007913,0.002403],[0.297241,0.087067,0.008456,0.002642],[0.333496,0.084442,0.009111,0.002738],[0.37796,0.08252,0.00917,0.003003],[0.413635,0.081757,0.009375,0.0033],[0.457916,0.076233,0.009488,0.00322],[0.532379,0.067657,0.008978,0.003339],[0.608765,0.05545,0.007955,0.002549],[0.668243,0.046051,0.00677,0.002147],[0.713806,0.039734,0.005431,0.001846],[0.754944,0.031677,0.004797,0.001136],[0.787354,0.028564,0.004183,0.001044],[0.815582,0.025452,0.003562,0.000942],[0.840332,0.022858,0.003018,0.000845],[0.858521,0.020264,0.002739,0.000617],[0.875641,0.018829,0.002493,0.000567]],"512":[[0.001953,0.001953,0,0],[0.00605,0.005203,0.000085,0.000067],[0.008499,0.006996,0.000119,0.000083],[0.011093,0.00901,0.000176,0.000103],[0.014252,0.011391,0.000228,0.000157],[0.018326,0.014114,0.000339,0.00021],[0.024261,0.017998,0.000555,0.000277],[0.033981,0.023209,0.000901,0.000366],[0.040932,0.026497,0.001132,0.000474],[0.049492,0.030258,0.001486,0.00054],[0.060608,0.035553,0.001933,0.000706],[0.074341,0.041351,0.002346,0.00086],[0.09436,0.046288,0.003182,0.000964],[0.120232,0.051613,0.003992,0.001233],[0.147987,0.058235,0.004718,0.001595],[0.187492,0.061104,0.005815,0.001902],[0.239693,0.058907,0.006456,0.002003],[0.295021,0.055992,0.006585,0.00219],[0.353081,0.049973,0.006486,0.002352],[0.411362,0.040062,0.005836,0.002012],[0.461502,0.031166,0.005326,0.001533],[0.505493,0.027763,0.0049,0.001349],[0.578835,0.020905,0.003885,0.000727],[0.638695,0.017868,0.00329,0.000556],[0.689476,0.014954,0.00273,0.000381],[0.731201,0.01281,0.0024,0.000337],[0.765648,0.011482,0.002104,0.000336],[0.795601,0.010597,0.001776,0.000286],[0.821449,0.009308,0.001636,0.000249],[0.843941,0.008247,0.001472,0.000188],[0.862724,0.007454,0.001367,0.000169],[0.879059,0.006737,0.001208,0.000152]],"2048":[[0.000488,0.000488,0,0],[0.00189,0.001614,0.000022,0.000015],[0.002632,0.002279,0.000029,0.000021],[0.003527,0.002966,0.000049,0.00003],[0.004795,0.003904,0.000085,0.000047],[0.006569,0.005123,0.000113,0.000068],[0.009146,0.007088,0.000168,0.000103],[0.013327,0.00985,0.000275,0.000154],[0.016628,0.011578,0.000394,0.000188],[0.02142,0.013947,0.000614,0.000256],[0.027115,0.016876,0.000849,0.000342],[0.036182,0.020576,0.001115,0.000414],[0.05022,0.025293,0.001667,0.000588],[0.071901,0.030643,0.002414,0.000788],[0.105736,0.036369,0.003241,0.001093],[0.156643,0.036829,0.004168,0.001314],[0.22467,0.032133,0.004636,0.001305],[0.294258,0.025955,0.00423,0.001296],[0.356945,0.021107,0.00366,0.001071],[0.411247,0.016199,0.002853,0.000575],[0.460316,0.013769,0.002637,0.000503],[0.505772,0.010973,0.002161,0.000325],[0.581337,0.007801,0.001725,0.000172],[0.640196,0.006523,0.00148,0.000153],[0.689161,0.005491,0.001335,0.00012],[0.730633,0.004728,0.001158,0.00011],[0.76626,0.003942,0.00099,0.000088],[0.795994,0.003521,0.000867,0.000074],[0.821947,0.003023,0.000812,0.000055],[0.843342,0.002798,0.000751,0.000053],[0.862221,0.002512,0.000678,0.000048],[0.87816,0.002352,0.000617,0.000043]]};
  const links = {"title":"Which collaborations form next?","kind":"links","stages":[["graph","Past collaborations","9 authors, 15 links"],["neighbors","Shared collaborators","Contributions to A–B"],["ranking","Rank unseen pairs","Top 5 of 21 candidates"],["future","Check future links","Holdout only"]],"positions":{"A":[-11,0],"B":[11,0],"C":[0,8],"D":[0,0],"E":[0,-8],"F":[-11,-13],"G":[11,-13],"H":[-11,13],"I":[11,13]},"train":["AC","AD","AE","BC","BD","BE","EF","EG","AF","BG","AH","BI","FG","HI","CH"],"test":["AB","AG","CI","DI"],"pair":"AB"};

  let mode = 'structure', cross = false, size = 'all', pair = links.pair, picked = '';
  const mobile = () => stage.clientWidth < 385;
  const segment = (state, choices, label) => '<div class="nfa-choice" role="group" aria-label="'+label+'">' +
    choices.map(([key, name]) => '<button type="button" data-option="'+key+'" aria-pressed="'+(key===state)+'">'+name+'</button>').join('')+'</div>';
  const txt = (x,y,value,px=13,anchor='middle',color=INK,font='Arial') =>
    '<text x="'+x+'" y="'+y+'" font-size="'+px+'" text-anchor="'+anchor+'" fill="'+color+'" font-family="'+font+'">'+value+'</text>';
  const line = (a,b,color=INK,w=1,attr='') =>
    '<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+color+'" stroke-width="'+w+'" '+attr+'/>';
  const circle = (x,y,r,fill,more='') =>
    '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" '+more+'/>';
  const rect = (x,y,w,h,fill,attr='') =>
    '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" '+attr+'/>';
  const svg = (h,body,label,interactive=false) =>
    '<svg viewBox="0 0 540 '+h+'" role="'+(interactive?'group':'img')+'" aria-label="'+label+'" '+
    (interactive?'tabindex="0" aria-describedby="nfa-hint"':'')+'>'+body+'</svg>';
  function panel(head, tools) {
    stage.innerHTML='<div class="nfa-setting"><strong>'+head+'</strong>'+tools+'</div>'+
      '<div class="nfa-canvas"></div><p class="nfa-caption" aria-live="polite"></p><span class="nfa-hint" id="nfa-hint"></span>';
  }
  const caption = (a,b) => {
    $('.nfa-caption').textContent=a;
    $('#nfa-hint').textContent=b;
  };

  // Matrix order is the one used in the Python figure. A tie occupies two cells.
  const same = (u,v) => group[u-1]===group[v-1];
  const colorOf = u => group[u-1]==='A' ? BLUE : RED;
  const nLinks = u => rows.filter(edge => edge.includes(u)).length;
  const members = pos.map((_,i)=>i+1);
  const order = members.slice().sort((a,b) =>
    group[a-1].localeCompare(group[b-1]) || nLinks(b)-nLinks(a) || a-b);
  const among = rows.filter(([u,v])=>!same(u,v));
  const point = i => [12+288*pos[i-1][0], 34+149*pos[i-1][1]];
  function structure() {
    panel('Zachary’s karate club', segment(cross?'between':'all',
      [['all','All links'],['between','Between groups']], 'Visible friendships'));
    const shown = cross ? among : rows;
    const origin=335, top=12, side=192, step=side/members.length;
    const cell = (i,j) => [origin+order.indexOf(j)*step,top+order.indexOf(i)*step];
    let graph='', mat='', dots='', regions='';
    const nodePositions = {};
    shown.forEach(([u,v]) => {
      graph+=line(point(u),point(v),INK,cross?1.6:.8,'data-edge="'+u+'-'+v+'"');
      for(const [i,j] of [[u,v],[v,u]]) {
        const [x,y]=cell(i,j);
        mat+=rect(x+.34,y+.34,step-.68,step-.68,same(i,j)?colorOf(i):INK);
        regions+=rect(x,y,step,step,'transparent','data-link="'+u+'-'+v+'"');
      }
    });
    members.forEach(i=>{
      const [x,y]=point(i);
      nodePositions[i]=[x,y];
      const on=!cross || shown.some(e=>e.includes(i));
      dots+=circle(x,y,4.45,on?colorOf(i):'white','stroke="'+(on?'white':colorOf(i))+'" stroke-width=".8"');
      regions+=circle(x,y,9.2,'transparent','data-member="'+i+'"');
    });
    const square=rect(origin,top,side,side,'none','stroke="#222" stroke-width=".85"')+
      line([origin+side/2,top],[origin+side/2,top+side],INK,.57)+
      line([origin,top+side/2],[origin+side,top+side/2],INK,.57);
    $('.nfa-canvas').innerHTML=svg(216,graph+dots+mat+square+'<g data-marker pointer-events="none"></g>'+regions,
      'Friendship network and adjacency matrix. Arrow keys select a member. Escape clears the selection.',true);
    const view=$('.nfa-canvas svg'), overlay=$('[data-marker]');
    function paint(item) {
      let mark='';
      if(item) {
        const ids=item.split('-').map(Number);
        if(ids.length===1) {
          const i=ids[0], [x,y]=cell(i,i), edges=shown.filter(e=>e.includes(i));
          mark+=rect(origin,y,side,step,'#0b57d0','fill-opacity=".17"')+rect(x,top,step,side,'#0b57d0','fill-opacity=".17"');
          edges.forEach(([u,v])=>{
            mark+=line(point(u),point(v),INK,1.85);
            for(const [s,t] of [[u,v],[v,u]])mark+=rect(...cell(s,t),step,step,'#0b57d0');
          });
          caption('Member '+i+' · Group '+group[i-1]+' · '+edges.length+(cross?' cross-group':'')+(edges.length===1?' tie':' ties'),
            'The highlighted row and column belong to the same member.');
        } else {
          const [u,v]=ids;
          mark+=line(point(u),point(v),'white',5)+line(point(u),point(v),INK,2.8);
          for(const [s,t] of [[u,v],[v,u]])mark+=rect(...cell(s,t),step,step,'#0b57d0','stroke="#0842a0" stroke-width="1.6"');
          caption('Members '+u+' and '+v+' · '+(same(u,v)?'Within group '+group[u-1]:'Between groups'),
            'One friendship appears twice in the symmetric matrix.');
        }
        for (const i of ids) mark+=circle(...nodePositions[i],7.25,colorOf(i),'stroke="white" stroke-width="1.4"')+
          circle(...nodePositions[i],8.4,'none','stroke="#111" stroke-width="1.15"');
      } else {
        caption(cross?'11 of 78 friendships cross the two groups.':'34 members · 78 friendships · 11 between groups',
          'Select a node or a filled square to see the connection.');
      }
      overlay.innerHTML=mark;
    }
    const hit = e => {
      const direct=e.target.dataset.member || e.target.dataset.link || '';
      if(direct || e.pointerType!=='touch')return direct;
      // Sparse 34-by-34 cells are small on a phone. Use the nearest visible mark.
      const bounds=view.getBoundingClientRect(), k=bounds.width/540;
      const x=(e.clientX-bounds.left)/k, y=(e.clientY-bounds.top)/k;
      let best=12/k, found='';
      function check([a,b],key){
        const d=Math.hypot(a-x,b-y);
        if(d<best){best=d;found=key}
      }
      if(x<origin-14)members.forEach(i=>check(point(i),String(i)));
      else shown.forEach(([u,v])=>{
        for(const [i,j] of [[u,v],[v,u]])check(cell(i,j).map(t=>t+step/2),u+'-'+v);
      });
      return found;
    };
    view.onpointerover=e=>{if(e.pointerType==='mouse')paint(hit(e)||picked)};
    view.onpointerleave=()=>paint(picked);
    view.onclick=e=>{const value=hit(e);picked=picked===value?'':value;paint(picked)};
    view.onkeydown=e=>{
      if(e.key==='Escape'){picked='';paint('');return}
      if(!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.key))return;
      e.preventDefault();
      const d=['ArrowRight','ArrowDown'].includes(e.key)?1:-1;
      const current=order.indexOf(Number(picked));
      picked=String(order[current<0?0:(current+d+order.length)%order.length]);
      paint(picked);
    };
    paint(picked);
  }

  function dynamics(){
    panel('Random graphs',segment(size,[['all','All'],['128','128'],['512','512'],['2048','2,048']],'Network size N'));
    const sizes=['128','512','2048'], shades=[BLUE,TEAL,RED];
    const small=mobile();
    const marker=(x,y,c,k) => {
      const attr='stroke="'+c+'" stroke-width="1.2"';
      if(k===2)return rect(x-2.6,y-2.6,5.2,5.2,'white',attr);
      if(k===1)return '<path d="M'+x+' '+(y-3.1)+'l3.1 5.6h-6.2Z" fill="white" '+attr+'/>';
      return circle(x,y,2.75,'white',attr);
    };
    let out='';
    for (const j of [0,1]){
      const x0=44+268*j, y0=180, width=216, height=136;
      const X=n=>x0+width*n/2.4, Y=n=>y0-height*n/(j===0?1:.1);
      out+=txt(x0+width/2,24,j?'Second largest':'Largest component',small?19:15);
      out+=line([x0,Y(j?.1:1)],[x0,y0])+line([x0,y0],[X(2.4),y0]);
      out+=line([X(1),y0],[X(1),y0-height],INK,.85,'stroke-dasharray="3 3"');
      for(const n of [0,.6,1.2,1.8,2.4]){
        out+=line([X(n),y0],[X(n),y0+4])+txt(X(n),y0+21,n,small?17:14,'middle',INK,'Times New Roman,serif');
      }
      for(const n of (j?[0,.05,.1]:[0,.5,1])){
        out+=line([x0-4,Y(n)],[x0,Y(n)])+txt(x0-8,Y(n)+5,n,small?17:14,'end',INK,'Times New Roman,serif');
      }
      sizes.forEach((s,k)=>{
        if(size!=='all'&&size!==s)return;
        const color=shades[k], points=curves[s].map((r,i)=>[X(degree[i]),Y(r[j])]);
        out+='<polyline fill="none" stroke="'+color+'" stroke-width="1.25" points="'+points.map(p=>p.join(',')).join(' ')+'"/>';
        points.forEach(([x,y],i)=>{
          const se=curves[s][i][2+j]*height*(j?10:1);
          out+=line([x,y-se],[x,y+se],color)+marker(x,y,color,k);
        });
      });
    }
    $('.nfa-canvas').innerHTML=svg(213,out,'Node fractions in the two largest components as expected degree increases from 0 to 2.4. A dashed line marks 1.');
    const legend=sizes.map((n,k)=>size==='all'||size===n?
      '<span style="color:'+shades[k]+'">'+['○','△','□'][k]+' '+Number(n).toLocaleString('en-US')+'</span>':'').filter(Boolean);
    $('.nfa-caption').innerHTML='Node fraction vs. expected degree &nbsp;·&nbsp; N = '+legend.join(' &nbsp;');
    $('#nfa-hint').textContent='Erdős–Rényi model · 256 runs per size · mean ± 1 SE';
  }

  // Only past edges contribute to the score. Use future edges after ranking.
  const names=Object.keys(links.positions).sort();
  const neighbors=id=>links.train.filter(e=>e.includes(id)).map(e=>e.replace(id,''));
  const rank=[];
  names.forEach((u,i)=>names.slice(i+1).forEach(v=>{
    if(links.train.includes(u+v))return;
    const common=neighbors(u).filter(t=>neighbors(v).includes(t)).sort();
    const score=common.reduce((s,t)=>s+1/neighbors(t).length,0);
    rank.push({key:u+v,u,v,common,score});
  }));
  rank.sort((a,b)=>b.score-a.score||a.key.localeCompare(b.key));
  function prediction(){
    const selected=rank.find(r=>r.key===pair);
    const {u,v,score,common}=selected;
    const placed=rank.indexOf(selected)+1;
    const options=rank.map((r,i)=>'<option value="'+r.key+'"'+(r.key===pair?' selected':'')+'>'+r.u+'–'+r.v+'  (#'+(i+1)+')</option>');
    panel('Link prediction','<label>Pair<select id="nfa-pair">'+options.join('')+'</select></label>');
    const at=id=>[108+links.positions[id][0]*7,109-links.positions[id][1]*6.9];
    let out='';
    for(const e of links.train) {
      const active=[u,v].some(id=>e.includes(id)) && common.some(id=>e.includes(id));
      out+=line(at(e[0]),at(e[1]),INK,active?2.8:.95);
    }
    for(const id of names){
      const [x,y]=at(id),isPair=u===id||v===id;
      out+=circle(x,y,13,isPair?INK:'white','stroke="'+(common.includes(id)?RED:INK)+'" stroke-width="'+(common.includes(id)?2.7:1.5)+'"');
      out+=txt(x,y+5.6,id,16,'middle',isPair?'white':INK);
    }
    out+=txt(372,23,'Common neighbors',mobile()?20:16);
    if(common.length){
      common.forEach((id,k)=>{
        const x=372+78*(k-(common.length-1)/2);
        out+=circle(x,65,14,'white','stroke="'+RED+'" stroke-width="2"')+txt(x,71,id,17)+
          txt(x,107,'1/'+neighbors(id).length,20,'middle',INK,'Times New Roman,serif');
        if(k>0)out+=txt(x-39,106,'+',18);
      });
    }else out+=txt(372,79,'None',20);
    out+=line([250,126],[494,126],'#acb6c4',.8);
    out+=txt(372,159,'Score   '+score.toFixed(2),mobile()?24:21);
    out+=txt(372,193,'Rank   '+placed+' of '+rank.length,mobile()?21:17,'middle','#424846');
    $('.nfa-canvas').innerHTML=svg(216,out,'Past connections and contributions to the resource allocation score of pair '+u+' and '+v);
    caption('Synthetic network · '+u+'–'+v+(links.test.includes(pair)?' formed a new link.':' did not form a new link.'),
      'Shared neighbors contribute 1 / degree. Ties are ordered alphabetically.');
    $('#nfa-pair').onchange=e=>{pair=e.target.value;render();$('#nfa-pair').focus({preventScroll:true})};
  }

  const views={structure,dynamics,prediction};
  function render(){
    all('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(mode===b.dataset.mode)));
    views[mode]();
    status.textContent='';
    manual.hidden=true;
    manual.value='';
  }
  tabs.onclick=e=>{
    if(!e.target.dataset.mode)return;
    mode=e.target.dataset.mode;
    render();
  };
  stage.onclick=e=>{
    const key=e.target.dataset.option;
    if(!key)return;
    if(mode==='structure'){cross=key==='between';picked=''}
    if(mode==='dynamics')size=key;
    render();
    $('[data-option="'+key+'"]').focus({preventScroll:true});
  };
  function prompt(){
    const instructions={
      structure:'Draw my network and its adjacency matrix side by side, using the Structure example in examples/community as a reference. Compute a layout from edges alone. If I provide group labels, use the same colors in both panels, order the matrix by group and mark cross-group entries in black. '+(cross?'Emphasize the links between groups in the network as well. ':'Use thin, solid black edges. ')+'Distinguish observed and inferred membership. Do not invent group labels.',
      dynamics:'Use the Dynamics example in examples/percolation as a reference. Plot the fractions of nodes in the largest and second-largest components against expected degree. '+(size==='all'?'Compare all measured network sizes.':'Focus on N = '+size+' if available.')+' Keep markers and colors consistent. Show means and standard errors only when supported by independent runs. Mark a threshold only if the model justifies it.',
      prediction:'Use examples/framework/links as a guide. For my data, draw the observed network, the common neighbors and their contributions to a resource allocation score, then rank unobserved pairs. I explored pair '+pair[0]+'–'+pair[1]+' in the synthetic example. Choose a valid pair from my data. Separate training and future links. Use held-out evidence only for validation and omit performance claims if unavailable.'
    };
    return 'Install and use the network-figure-atlas skill from '+project+' (skills/network-figure-atlas). Use my attached data and research question.\n\n'+instructions[mode]+'\n\nInspect relevant reference figures in the gallery. Match the layout to my data and cite the source, figure number and DOI. Treat example values as illustrations only. If any essential input is missing, ask for it. Deliver an editable SVG, PDF, a reproducible Python script and a concise caption.';
  }
  copy.onclick=async()=>{
    const content=prompt();
    try{
      await navigator.clipboard.writeText(content);
      if(content===prompt()){status.textContent='Copied. Paste into Codex and attach your data.';manual.hidden=true}
    }catch{
      if(content!==prompt())return;
      manual.hidden=false;
      manual.value=content;
      manual.focus();
      manual.select();
      status.textContent='Copy the selected text, then paste it into Codex.';
    }
  };
  render();
  tabs.hidden=copy.hidden=false;
  let narrow=mobile();
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>{
    if(narrow!==mobile()){narrow=mobile();render()}
  }).observe(stage);
})();

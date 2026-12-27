// Example data and fixed drawing coordinates from Hhw03/NetworkFigureAtlas
// examples/community/{karate.csv,figure.svg}. Use the visitor’s data for new plots.
(() => {
  'use strict';
  const card = document.getElementById('network-figure-atlas');
  const $ = q => card.querySelector(q);
  const stage = $('#nfa-stage'), copy = $('#nfa-copy');
  const manual = $('#nfa-manual'), status = $('#nfa-status');
  const project = 'https://github.com/Hhw03/NetworkFigureAtlas';
  const gallery = new URL($('.bp-actions a').href);
  const BLUE = '#146bb0', RED = '#cb422e', INK = '#000';
  const updates = new URL('skills/network-figure-atlas/references/catalog.json', gallery);
  fetch(updates, {cache:'no-cache'}).then(r => r.ok ? r.json() : null).then(c => {
    if (Number.isSafeInteger(c?.previews) && c.previews > 0)
      $('#nfa-count').textContent = c.previews.toLocaleString('en-US');
  }).catch(() => {}); // Leave the last verified count visible when offline.

  const rows = [[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[1,8],[1,9],[1,11],[1,12],[1,13],[1,14],[1,18],[1,20],[1,22],[1,32],[2,3],[2,4],[2,8],[2,14],[2,18],[2,20],[2,22],[2,31],[3,4],[3,8],[3,9],[3,10],[3,14],[3,28],[3,29],[3,33],[4,8],[4,13],[4,14],[5,7],[5,11],[6,7],[6,11],[6,17],[7,17],[9,31],[9,33],[9,34],[10,34],[14,34],[15,33],[15,34],[16,33],[16,34],[19,33],[19,34],[20,34],[21,33],[21,34],[23,33],[23,34],[24,26],[24,28],[24,30],[24,33],[24,34],[25,26],[25,28],[25,32],[26,32],[27,30],[27,34],[28,34],[29,32],[29,34],[30,33],[30,34],[31,33],[31,34],[32,33],[32,34],[33,34]];
  const pos = [[0.38791,0.60075],[0.4861,0.84168],[0.621,0.606],[0.4518,0.4976],[0.2159,0.54093],[0.14887,0.43001],[0.14007,0.57628],[0.44979,0.69119],[0.63633,0.72306],[0.73182,0.92834],[0.22478,0.35998],[0.21158,0.8632],[0.35134,0.29394],[0.53435,0.70983],[0.97386,0.80175],[0.90417,0.93012],[0,0.4536],[0.37627,1],[0.84643,0.98491],[0.55158,0.51786],[0.92875,0.71212],[0.33127,0.88908],[0.96624,0.60793],[0.84241,0.30156],[0.79339,0.00887],[0.72973,0],[1,0.41337],[0.7523,0.29601],[0.70287,0.4797],[0.91904,0.43496],[0.67802,0.84915],[0.68026,0.33181],[0.83565,0.70961],[0.7707,0.61296]];
  const group = "AAAAAAAAABAAAABBAABABABBBBBBBBBBBB";

  let cross = false, picked = '';
  const segment = (state, choices, label) => '<div class="nfa-choice" role="group" aria-label="'+label+'">' +
    choices.map(([key, name]) => '<button type="button" data-option="'+key+'" aria-pressed="'+(key===state)+'">'+name+'</button>').join('')+'</div>';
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

  function render(){
    structure();
    status.textContent='';
    manual.hidden=true;
    manual.value='';
  }
  stage.onclick=e=>{
    const key=e.target.dataset.option;
    if(!key)return;
    cross=key==='between';
    picked='';
    render();
    $('[data-option="'+key+'"]').focus({preventScroll:true});
  };
  function prompt(){
    const instructions = 'Draw my network and its adjacency matrix side by side, using the example in examples/community as a reference. Compute a layout from edges alone. If I provide group labels, use the same colors in both panels, order the matrix by group and mark cross-group entries in black. '+(cross?'Emphasize the links between groups in the network as well. ':'Use thin, solid black edges. ')+'Distinguish observed and inferred membership. Do not invent group labels.';
    return 'Install and use the network-figure-atlas skill from '+project+' (skills/network-figure-atlas). Use my attached data and research question.\n\n'+instructions+'\n\nInspect relevant reference figures in the gallery. Match the layout to my data and cite the source, figure number and DOI. Treat example values as illustrations only. If any essential input is missing, ask for it. Deliver an editable SVG, PDF, a reproducible Python script and a concise caption.';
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
  copy.hidden=false;
})();

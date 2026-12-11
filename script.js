/* 만약 그들이 동양인이었다면? — 게임 로직·데이터 */
/* ---------- 국기 (작은 SVG — Windows는 국기 이모지를 지원하지 않음) ---------- */
function star(cx,cy,r,rot=0){
  let pts=[];
  for(let i=0;i<10;i++){
    const a=Math.PI/5*i - Math.PI/2 + rot, rr = i%2? r*0.382 : r;
    pts.push((cx+rr*Math.cos(a)).toFixed(2)+','+(cy+rr*Math.sin(a)).toFixed(2));
  }
  return `<polygon points="${pts.join(' ')}" fill="#ffde00"/>`;
}
function trigram(cx,cy,rot,lines){
  return `<g transform="translate(${cx} ${cy}) rotate(${rot})" fill="#000">`+lines.map((solid,i)=>{
    const y=(i-1)*1.7-0.5;
    return solid?`<rect x="-3" y="${y}" width="6" height="1"/>`:`<rect x="-3" y="${y}" width="2.6" height="1"/><rect x="0.4" y="${y}" width="2.6" height="1"/>`;
  }).join("")+"</g>";
}
const FLAGS = {
  ko:`<svg viewBox="0 0 36 24"><rect width="36" height="24" fill="#fff"/>
      <path d="M12 12 A6 6 0 0 1 24 12 A3 3 0 0 1 18 12 A3 3 0 0 0 12 12Z" fill="#cd2e3a" transform="rotate(34 18 12)"/>
      <path d="M12 12 A6 6 0 0 0 24 12 A3 3 0 0 0 18 12 A3 3 0 0 1 12 12Z" fill="#0047a0" transform="rotate(34 18 12)"/>
      ${trigram(7.2,4.8,-56.3,[1,1,1])}${trigram(28.8,19.2,-56.3,[0,0,0])}${trigram(28.8,4.8,56.3,[0,1,0])}${trigram(7.2,19.2,56.3,[1,0,1])}</svg>`,
  en:`<svg viewBox="0 0 38 20"><rect width="38" height="20" fill="#fff"/>
      ${[0,2,4,6,8,10,12].map(i=>`<rect y="${i*20/13}" width="38" height="${20/13}" fill="#b22234"/>`).join('')}
      <rect width="15.2" height="10.77" fill="#3c3b6e"/>
      ${[2,5,8,11,14].flatMap(x=>[2,5,8].map(y=>`<circle cx="${x*15.2/16}" cy="${y*10.77/10}" r=".7" fill="#fff"/>`)).join('')}</svg>`,
  zh:`<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#de2910"/>
      ${star(5,5,3)}${star(10,2,1,0.3)}${star(12,4,1,0.6)}${star(12,7,1,0)}${star(10,9,1,0.3)}</svg>`
};

/* ---------- 일러스트 아바타 (실제 얼굴 아님) ---------- */
function avatar(o){
  const {skin, hair, style, outfit, bg, acc} = o;
  const hairShapes = {
    short:`<path d="M58 78 Q60 40 100 38 Q140 40 142 78 Q132 58 100 56 Q70 58 58 78Z" fill="${hair}"/>`,
    slick:`<path d="M56 82 Q54 38 102 36 Q146 40 144 80 Q138 54 112 52 Q84 50 66 66 Q60 72 56 82Z" fill="${hair}"/>`,
    long:`<path d="M52 150 Q40 70 70 46 Q100 26 132 46 Q162 70 148 150 L136 150 Q142 96 132 70 Q104 58 70 72 Q58 100 64 150Z" fill="${hair}"/>|<path d="M62 80 Q78 52 104 50 Q130 52 138 78 Q120 64 96 66 Q76 66 62 80Z" fill="${hair}"/>`,
    wavy:`<path d="M54 150 Q38 86 62 56 Q98 22 140 54 Q164 90 146 150 L134 150 Q140 104 130 76 Q102 62 72 74 Q60 104 66 150Z" fill="${hair}"/>|<path d="M60 82 Q72 50 102 48 Q134 50 140 82 Q124 70 112 68 Q100 76 84 68 Q70 72 60 82Z" fill="${hair}"/>`,
    gray:`<path d="M58 80 Q58 44 100 40 Q142 44 142 80 Q138 62 120 58 Q100 54 80 58 Q62 62 58 80Z" fill="${hair}"/>`,
    pomp:`<path d="M58 80 Q52 34 96 26 Q150 22 146 70 Q144 80 142 84 Q136 56 112 54 Q86 52 66 64 Q60 70 58 80Z" fill="${hair}"/>
          <path d="M58 82 L60 104 L66 104 L64 82Z" fill="${hair}"/><path d="M142 82 L140 104 L134 104 L136 82Z" fill="${hair}"/>`
  };
  const accs = {
    aviator:`<g><rect x="72" y="84" width="24" height="15" rx="7" fill="#222" opacity=".85"/><rect x="104" y="84" width="24" height="15" rx="7" fill="#222" opacity=".85"/><path d="M96 90 H104" stroke="#222" stroke-width="2"/></g>`,
    guitar:`<g transform="translate(118 150) rotate(-30)"><ellipse cx="0" cy="0" rx="18" ry="14" fill="#c98b4a"/><circle cx="0" cy="0" r="4" fill="#5a3a1a"/><rect x="14" y="-3" width="36" height="6" fill="#5a3a1a"/></g>`,
    tie:`<path d="M96 140 L104 140 L108 176 L100 186 L92 176Z" fill="#b0233a"/><circle cx="76" cy="160" r="3" fill="#2f6fdb"/>`,
    bowtie:`<path d="M86 140 L100 146 L114 140 L114 152 L100 146 L86 152Z" fill="#111"/>`,
    suit:`<path d="M80 136 L100 170 L120 136" stroke="#fff" stroke-width="5" fill="none"/>`,
    collar:`<path d="M72 128 L84 146 L100 134 L116 146 L128 128" fill="#f2f2f2"/>`
  };
  const layered = style==='long'||style==='wavy';
  const [back, front] = layered ? hairShapes[style].split('|') : ['', hairShapes[style]];
  return `<svg viewBox="0 0 200 200" class="avatar" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="illustration">
    <circle cx="100" cy="100" r="98" fill="${bg}"/>
    ${back}
    <path d="M40 200 Q42 146 100 136 Q158 146 160 200Z" fill="${outfit}"/>
    <rect x="88" y="112" width="24" height="28" rx="8" fill="${skin}"/>
    <ellipse cx="62" cy="90" rx="6" ry="9" fill="${skin}"/><ellipse cx="138" cy="90" rx="6" ry="9" fill="${skin}"/>
    <ellipse cx="100" cy="86" rx="38" ry="44" fill="${skin}"/>
    <ellipse cx="86" cy="90" rx="3.6" ry="4.2" fill="#2b2b2b"/><ellipse cx="114" cy="90" rx="3.6" ry="4.2" fill="#2b2b2b"/>
    <path d="M78 79 Q86 75 93 79" stroke="#3a2a20" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M107 79 Q114 75 122 79" stroke="#3a2a20" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M100 94 Q97 104 101 106" stroke="rgba(0,0,0,.25)" stroke-width="2" fill="none"/>
    <path d="M88 114 Q100 122 112 114" stroke="#8a3b3b" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="78" cy="104" rx="7" ry="4" fill="#e88" opacity=".18"/><ellipse cx="122" cy="104" rx="7" ry="4" fill="#e88" opacity=".18"/>
    ${front}
    ${(acc||[]).map(a=>accs[a]).join('')}
  </svg>`;
}

/* ---------- UI 문구 ---------- */
const UI = {
  ko:{
    htmlLang:'ko', langName:'한국어',
    docTitle:'만약 그들이 동양인이었다면? — 기회의 평행세계',
    title:'🌏 만약 그들이 동양인이었다면?',
    score:(s,n)=>`점수 ${s} / ${n}`,
    introTag:'기회의 평행세계 시뮬레이션',
    introH:'미국의 스타가 동양인으로 태어났다면,<br>지금 어디에 있을까?',
    introP:'미국의 유명인 6명(배우, 가수, 정치인)을 만납니다. 각 인물이 <b>아시아계</b>로 태어났다면 어떤 길을 걸었을지 예측해 보세요. 그다음 <b>실제 프로필</b>과 <b>평행세계 프로필</b>, 그리고 그 시대 아시아계가 실제로 마주했던 <b>역사적 근거</b>를 비교합니다.',
    start:'게임 시작',
    introNotice:'⚠️ 평행세계 프로필은 <b>가상의 시나리오</b>입니다. 실존 인물의 실제 삶이나 의견과 관계없습니다. 아바타는 실제 얼굴이 아니라 단순화한 일러스트입니다. 이 게임은 "아시아인은 성공할 수 없다"는 주장이 아닙니다. <b>같은 재능에도 출발선과 문이 달랐다</b>는 구조적인 기회 격차를 보여주려는 것입니다.',
    f:{born:'출생',career:'커리어',peak:'정점',now:'현재'},
    realProfile:'현재 프로필',
    question:'🤔 같은 재능과 노력, 같은 시대에 <u>아시아계</u>로 태어났다면?',
    options:[
      {k:'A', t:'지금과 똑같은 정상의 자리', s:'인종은 큰 변수가 아니었을 것'},
      {k:'B', t:'성공했지만 더 늦게, 더 작은 무대에서', s:'틈새시장·우회로를 거쳐 부분적 성공'},
      {k:'C', t:'업계엔 남았지만 조연·고정관념 배역', s:'"아시아인 역할"에 갇힘'},
      {k:'D', t:'그 분야를 떠나 전혀 다른 길', s:'진입 장벽 자체를 넘기 어려웠을 것'}
    ],
    rungs:['입문','지역 인지도','전국 인지도','업계 정상','역사적 아이콘'],
    hit:'✅ 시나리오와 일치했습니다!', miss:'🔁 시나리오는 이랬습니다',
    tagReal:'현재 · 실제', tagAlt:'동양인 버전 · 가상', cap:'일러스트 (실제 얼굴 아님)',
    asianFamily:' (아시아계 가정)',
    barReal:'🔵 실제 도달 단계', barAlt:'🔴 평행세계 도달 단계',
    evH:'📚 왜 이런 시나리오인가? (실제 역사적 근거)', ctH:'💪 그럼에도 벽을 넘은 사람들',
    next:'다음 인물 →', results:'결과 보기 →',
    resTag:'결과', resH:(s,n)=>`시나리오 일치 ${s} / ${n}`,
    msg:['생각보다 벽이 높았죠? 그게 바로 이 게임의 포인트입니다.','기회의 격차를 꽤 잘 읽어내셨어요.','구조적 장벽을 정확히 꿰뚫어 보셨네요.'],
    statGap:'이 게임 속 평행세계에서 줄어든 평균 커리어 도달도 (가상 수치)',
    statPopV:'약 7%', statPop:'미국 인구 중 아시아계 비율 (2020 인구조사, 혼혈 포함)',
    statPresV:'0명', statPres:'지금까지 아시아계 미국 대통령 수',
    bambooH:'🎋 "대나무 천장(Bamboo Ceiling)"이란?',
    bamboo:[
      '아시아계 미국인은 교육 수준과 채용률이 높은 편입니다. 그런데도 <b>임원·리더 자리로 승진하는 비율은 가장 낮은 편</b>이라는 현상을 가리킵니다. (예: Ascend Foundation의 실리콘밸리 기업 연구)',
      '"모범 소수자(model minority)" 고정관념 때문에 "성실하지만 리더감은 아니다"라는 편견이 생기고, 차별이 눈에 잘 띄지 않게 됩니다.',
      '연예계에서는 배역의 고정관념, 정치에서는 "영원한 외국인" 취급이 비슷한 천장 역할을 해 왔습니다.'
    ],
    endNotice:'이 게임의 평행세계 프로필과 도달 단계 수치는 실제 역사적 장벽을 바탕으로 만든 <b>가상의 시나리오</b>이며, 통계적 예측이 아닙니다. 실제 인물의 삶과는 관계없습니다. 개인의 재능과 운은 언제나 변수가 될 수 있고, 오늘날 많은 아시아계 아티스트와 정치인이 그 벽을 허물고 있습니다.',
    restart:'처음부터 다시'
  },
  en:{
    htmlLang:'en', langName:'English',
    docTitle:'What If They Were Asian? — A Parallel World of Opportunity',
    title:'🌏 What If They Were Asian?',
    score:(s,n)=>`Score ${s} / ${n}`,
    introTag:'A parallel-world simulation of opportunity',
    introH:'If America’s biggest stars had been born Asian American,<br>where would they be today?',
    introP:'Meet six famous Americans — actors, singers and a politician. Guess what path each of them might have taken if they had been born <b>Asian American</b>. Then compare their <b>real profile</b> with a <b>parallel-world profile</b>, along with the <b>historical evidence</b> of what Asian Americans actually faced at the time.',
    start:'Start the game',
    introNotice:'⚠️ The parallel-world profiles are <b>fictional scenarios</b>. They have nothing to do with the real lives or views of the people shown. The avatars are simplified illustrations, not real faces. This game is not saying that “Asian Americans can’t succeed.” It is trying to show a structural opportunity gap: <b>the same talent, from a different starting line, faces different doors</b>.',
    f:{born:'Born',career:'Career',peak:'Peak',now:'Today'},
    realProfile:'Real profile',
    question:'🤔 Same talent, same hard work, same era — but born <u>Asian American</u>?',
    options:[
      {k:'A', t:'Right at the top, same as now', s:'Race wouldn’t have made much difference'},
      {k:'B', t:'Successful, but later and on a smaller stage', s:'Partial success through niches and detours'},
      {k:'C', t:'Stayed in the field, but stuck in stereotyped roles', s:'Boxed into “the Asian part”'},
      {k:'D', t:'Left the field for a completely different life', s:'Couldn’t get past the barrier to entry'}
    ],
    rungs:['Getting started','Local name','National name','Top of the field','Historic icon'],
    hit:'✅ You matched the scenario!', miss:'🔁 Here’s how the scenario played out',
    tagReal:'Today · Real', tagAlt:'Asian American · Fictional', cap:'Illustration (not a real face)',
    asianFamily:' (Asian American family)',
    barReal:'🔵 How far they really got', barAlt:'🔴 How far they got in the parallel world',
    evH:'📚 Why this scenario? (Real historical evidence)', ctH:'💪 People who broke through anyway',
    next:'Next person →', results:'See results →',
    resTag:'Results', resH:(s,n)=>`Scenario matches: ${s} / ${n}`,
    msg:['The wall was higher than you expected, right? That’s the whole point of this game.','You read the opportunity gap pretty well.','You saw right through the structural barriers.'],
    statGap:'Average drop in career level in this game’s parallel world (fictional figure)',
    statPopV:'About 7%', statPop:'Share of the U.S. population that is Asian American (2020 Census, including multiracial)',
    statPresV:'0', statPres:'Asian American presidents to date',
    bambooH:'🎋 What is the “bamboo ceiling”?',
    bamboo:[
      'Asian Americans are often well represented among professional hires, yet they are <b>among the least likely to be promoted into executive and leadership roles</b>. (See, for example, the Ascend Foundation’s research on Silicon Valley companies.)',
      'The “model minority” stereotype feeds the bias that Asian Americans are “hard-working, but not leadership material,” which makes discrimination harder to see.',
      'In entertainment, stereotyped casting has worked as a similar ceiling; in politics, being treated as a “perpetual foreigner” has.'
    ],
    endNotice:'The parallel-world profiles and career-level figures in this game are <b>fictional scenarios</b> based on real historical barriers, not statistical predictions. They have nothing to do with the real lives of these people. Individual talent and luck can always change the story, and today many Asian American artists and politicians are breaking down those walls.',
    restart:'Play again'
  },
  zh:{
    htmlLang:'zh-CN', langName:'中文',
    docTitle:'如果他们是亚裔？——机会的平行世界',
    title:'🌏 如果他们是亚裔？',
    score:(s,n)=>`得分 ${s} / ${n}`,
    introTag:'机会平行世界模拟',
    introH:'如果美国明星生来就是亚裔，<br>他们今天会在哪里？',
    introP:'你将认识六位美国名人——演员、歌手和政治人物。请预测：如果他们生为<b>亚裔美国人</b>，会走上怎样的道路？然后对比他们的<b>真实履历</b>、<b>平行世界履历</b>，以及那个年代亚裔真实面对过的<b>历史依据</b>。',
    start:'开始游戏',
    introNotice:'⚠️ 平行世界履历是<b>虚构情景</b>，与真实人物的实际人生或观点无关。头像是简化插画，并非真实面孔。本游戏并不是在说“亚裔无法成功”，而是想展示一种结构性的机会差距：<b>同样的才华，起跑线和面前的门却不一样</b>。',
    f:{born:'出生',career:'经历',peak:'巅峰',now:'现在'},
    realProfile:'真实履历',
    question:'🤔 同样的才华和努力，同一个时代，但生为<u>亚裔</u>，会怎样？',
    options:[
      {k:'A', t:'和现在一样站在顶峰', s:'种族影响不大'},
      {k:'B', t:'成功了，但更晚、舞台更小', s:'绕道小众市场，取得部分成功'},
      {k:'C', t:'留在圈内，却只能演配角或刻板角色', s:'被困在“亚洲人角色”里'},
      {k:'D', t:'离开这个领域，走上完全不同的路', s:'连入行的门槛都难以跨过'}
    ],
    rungs:['入门','小有名气','全国知名','行业顶尖','传奇人物'],
    hit:'✅ 与情景一致！', miss:'🔁 情景是这样的',
    tagReal:'现在 · 真实', tagAlt:'亚裔版本 · 虚构', cap:'插画（非真实面孔）',
    asianFamily:'（亚裔家庭）',
    barReal:'🔵 真实达到的阶段', barAlt:'🔴 平行世界达到的阶段',
    evH:'📚 为什么是这样的情景？（真实历史依据）', ctH:'💪 依然突破壁垒的人',
    next:'下一位 →', results:'查看结果 →',
    resTag:'结果', resH:(s,n)=>`猜中 ${s} / ${n}`,
    msg:['墙比你想象的更高吧？这正是这个游戏想说的。','你对机会差距的判断相当准确。','你一眼看穿了结构性壁垒。'],
    statGap:'本游戏平行世界中职业高度的平均降幅（虚构数值）',
    statPopV:'约 7%', statPop:'亚裔在美国人口中的比例（2020 年人口普查，含混血）',
    statPresV:'0 位', statPres:'迄今为止的亚裔美国总统人数',
    bambooH:'🎋 什么是“竹子天花板”（Bamboo Ceiling）？',
    bamboo:[
      '亚裔美国人的受教育程度和录用率都比较高，但<b>晋升到高管和领导岗位的比例却是最低的群体之一</b>（例如美国非营利组织 Ascend 基金会对硅谷企业的研究）。',
      '“模范少数族裔”的刻板印象，让人产生“勤奋但不适合当领导”的偏见，也让歧视变得更难被察觉。',
      '在娱乐圈，角色的刻板化起着类似天花板的作用；在政坛，则表现为被视作“永远的外国人”。'
    ],
    endNotice:'本游戏中的平行世界履历和阶段数值，是根据真实历史壁垒构想的<b>虚构情景</b>，并非统计预测，与真实人物的人生无关。个人的才华和运气永远可能改变结局，如今也有越来越多的亚裔艺人和政治人物正在打破这堵墙。',
    restart:'重新开始'
  }
};

/* ---------- 인물 데이터 (공통 + 언어별 텍스트) ---------- */
const PEOPLE = [
  {id:'cruise', answer:'C', level:{real:5, alt:2.6},
   look:{style:'slick', hair:'#3b2a1e', outfit:'#4a5a3a', bg:'#dfe8f5', acc:['aviator']}},
  {id:'swift', answer:'B', level:{real:5, alt:3.4},
   look:{style:'wavy', hair:'#e7c873', outfit:'#b23a48', bg:'#fbe9d8', acc:['guitar']}},
  {id:'biden', answer:'B', level:{real:5, alt:3},
   look:{style:'gray', hair:'#e6e6e6', outfit:'#1f2b4a', bg:'#e3e8f0', acc:['tie','aviator']}},
  {id:'dicaprio', answer:'C', level:{real:5, alt:2.8},
   look:{style:'slick', hair:'#b8874f', outfit:'#111', bg:'#e6f0ef', acc:['bowtie','suit']}},
  {id:'johansson', answer:'B', level:{real:5, alt:3.2},
   look:{style:'long', hair:'#b5452f', outfit:'#222', bg:'#f3e3e3', acc:[]}},
  {id:'presley', answer:'D', level:{real:5, alt:1.6},
   look:{style:'pomp', hair:'#1a1a1a', outfit:'#f5f5f5', bg:'#efe6d6', acc:['collar']}}
];

const TEXT = {
ko:{
  cruise:{name:'톰 크루즈', sub:'Tom Cruise', field:'배우',
    real:{born:'1962년 미국 뉴욕주 시러큐스', career:'〈위험한 청춘〉(1983)으로 주목 → 〈탑건〉(1986)으로 톱스타 → 〈미션 임파서블〉 시리즈(1996~) 주연', peak:'〈탑건: 매버릭〉(2022) 전 세계 흥행 약 15억 달러, 아카데미 연기상 후보 3회, 2025 아카데미 명예상', now:'60대에도 직접 스턴트를 하는 할리우드 대표 액션 스타'},
    alt:{name:'토미 크루즈-리 (가상)', career:'1980년대 오디션에서 주로 "외국인 교환학생", "갱단 조직원", "무술 사범" 역할 제안을 받음', peak:'액션 실력은 인정받지만 주인공의 친구·악당 역 위주. 90년대 홍콩 영화계로 건너가 잠시 주연', now:'2010년대 이후 아시아계 주연 작품이 늘면서 베테랑 조연으로 재조명. 후배들의 멘토'},
    evidence:['1984년 히트작 〈아직은 사랑을 몰라요(Sixteen Candles)〉의 롱 덕 동 캐릭터는 1980년대 아시아계 남성 배역의 대표적인 고정관념으로 지금도 자주 언급됩니다.','마블 스튜디오 영화 중 처음으로 아시아계 배우가 주연한 작품은 〈샹치〉(2021)로, 〈탑건〉보다 35년 뒤에 나왔습니다.','1980~90년대 할리우드에서 아시아계 남성 배우는 무술인, 악당, 감초 역할로 소비되는 경우가 많았습니다.'],
    counter:['성룡과 이연걸은 홍콩에서 먼저 스타가 된 뒤 할리우드 주연을 맡았습니다. 이 "우회로" 자체가 장벽이 있었다는 증거이기도 합니다.']},
  swift:{name:'테일러 스위프트', sub:'Taylor Swift', field:'가수',
    real:{born:'1989년 미국 펜실베이니아주 웨스트레딩', career:'14세에 컨트리 음악을 하러 내슈빌 근교로 이사 → 2006년 컨트리 앨범으로 데뷔 → 팝으로 전향', peak:'그래미 올해의 앨범 최다 수상(4회), 역대 최고 매출을 기록한 투어(Eras Tour)', now:'세계에서 가장 영향력 있는 팝스타 중 한 명'},
    alt:{name:'테일러 스위프트-박 (가상)', career:'내슈빌 레이블들은 "컨트리 팬층과 이미지가 안 맞는다"며 계약을 망설임. 유튜브에 자작곡 커버를 올리기 시작', peak:'2010년대 인터넷 세대가 발견하면서 인디 팝 아티스트로 성공. 평단은 극찬하지만 라디오 방송은 제한적', now:'충성도 높은 팬덤을 가진 싱어송라이터. 단, 스타디움 투어보다는 아레나 규모'},
    evidence:['미국 컨트리 음악 라디오와 차트에서 아시아계 아티스트는 지금도 극히 드뭅니다.','2000년대 후반~2010년대 많은 아시아계 미국인 가수가 미국 메이저 레이블 대신 유튜브나 한국·일본 등 아시아 시장에서 활로를 찾았습니다.'],
    counter:['브루노 마스(필리핀계 혈통 포함), 올리비아 로드리고(필리핀계), H.E.R.(필리핀계) 같은 아티스트가 미국 주류 음악계에서 정상에 올랐습니다. 장벽이 있다는 뜻이지, 넘을 수 없다는 뜻은 아닙니다.']},
  biden:{name:'조 바이든', sub:'Joe Biden', field:'정치인',
    real:{born:'1942년 미국 펜실베이니아주 스크랜턴', career:'29세에 델라웨어주 연방 상원의원 당선(1972) → 상원의원 36년', peak:'부통령(2009~2017) → 제46대 미국 대통령(2021~2025)', now:'퇴임한 전직 대통령'},
    alt:{name:'조셉 바이든-챈 (가상)', career:'1942년생 아시아계 아이로 자라면서 2차대전 중 반아시아 정서를 겪음. 법대 졸업 후 시민권 전문 변호사가 됨', peak:'주 의회 의원을 거쳐 1990년대에 연방 하원의원 당선. 아시아계 의원 모임에서 활동', now:'"최초"라는 수식어가 붙은 존경받는 원로 정치인. 다만 대통령 후보 경선 출마는 이루지 못함'},
    evidence:['바이든이 태어난 1942년, 행정명령 9066호로 일본계 약 12만 명(대부분 미국 시민)이 강제수용소에 수감되었습니다. 중국인 배척법은 1943년에야 폐지되었습니다.','1972년 당시 아시아계 연방의원은 모두 하와이 출신이었습니다. 본토 주 출신 아시아계 상원의원은 1977년 캘리포니아의 S.I. 하야카와가 처음입니다.','아시아계 미국인 대통령은 아직 한 명도 없습니다.'],
    counter:['카멀라 해리스(인도계 혈통 포함)는 2021년 최초의 아시아계 부통령이 되었습니다. 대니얼 이노우에는 약 50년간 상원의원으로 일하며 임시 의장까지 지냈습니다.']},
  dicaprio:{name:'레오나르도 디카프리오', sub:'Leonardo DiCaprio', field:'배우',
    real:{born:'1974년 미국 캘리포니아주 로스앤젤레스', career:'아역으로 시작 → 〈길버트 그레이프〉(1993)로 아카데미 후보 → 〈타이타닉〉(1997)으로 세계적 스타', peak:'〈레버넌트〉(2015)로 2016년 아카데미 남우주연상', now:'마틴 스코세이지 감독의 단골 주연이자 환경운동가'},
    alt:{name:'레오 디카프리오-응우옌 (가상)', career:'아역 시절 "똑똑한 아시아계 친구" 역할을 주로 맡음. 〈타이타닉〉의 잭 역은 오디션 기회조차 없었음', peak:'2000년대 독립영화에서 연기력을 인정받아 영화제에서 수상', now:'2018년 이후 아시아계 주연 작품이 늘면서 넷플릭스 시리즈 주연으로 뒤늦은 전성기'},
    evidence:['〈조이 럭 클럽〉(1993) 이후 아시아계 배우가 주연을 맡은 할리우드 메이저 스튜디오 영화는 〈크레이지 리치 아시안〉(2018)까지 약 25년 동안 나오지 않았습니다.','아카데미 남우주연상을 받은 아시아계 배우는 손에 꼽을 정도입니다. 여우주연상은 2023년 양자경이 아시아계 최초로 받았습니다.'],
    counter:['키 호이 콴은 〈인디아나 존스〉와 〈구니스〉 이후 배역이 끊겨 약 20년간 카메라 뒤에서 일했습니다. 그러다 2023년 〈에브리씽 에브리웨어 올 앳 원스〉로 아카데미 남우조연상을 받았습니다.']},
  johansson:{name:'스칼렛 요한슨', sub:'Scarlett Johansson', field:'배우',
    real:{born:'1984년 미국 뉴욕시', career:'아역 출신 → 〈사랑도 통역이 되나요?〉(2003)로 주목 → 마블 "블랙 위도우"(2010~2021)', peak:'2020년 아카데미 여우주연상·여우조연상 동시 후보, 2018~2019년 세계 최고 출연료 여배우(포브스)', now:'할리우드 최고 흥행 배우 중 한 명'},
    alt:{name:'스칼렛 요한슨-김 (가상)', career:'2000년대 초 "신비로운 동양 여인" 또는 "냉혹한 여전사" 같은 전형적인 배역만 제안받음', peak:'드라마 시리즈에서 연기력을 인정받아 에미상 후보', now:'(가상의 아이러니) 2017년 〈공각기동대〉 주인공 역 오디션에서 떨어지고, 그 역은 백인 배우에게 돌아감'},
    evidence:['2017년 실사판 〈공각기동대〉는 원작의 일본인 주인공 쿠사나기 모토코 역을 백인 배우가 맡아 "화이트워싱" 논란이 컸습니다. 그 배우가 바로 스칼렛 요한슨입니다.','아시아계 여성 배우는 오랫동안 "드래곤 레이디"(위험한 유혹자)나 "연꽃 처녀"(순종적인 여성)라는 두 가지 고정관념에 갇혀 왔습니다.'],
    counter:['양자경은 2023년 아카데미 여우주연상을, 샌드라 오는 2019년 골든글로브 여우주연상(TV 드라마 부문)을 받았습니다.']},
  presley:{name:'엘비스 프레슬리', sub:'Elvis Presley', field:'가수 (1935~1977)',
    real:{born:'1935년 미국 미시시피주 투펠로', career:'1954년 멤피스 선 레코드에서 데뷔 → 1956년 전국적인 신드롬', peak:'"로큰롤의 제왕". 역사상 가장 많은 음반을 판 솔로 아티스트 중 한 명', now:'1977년 사망. 그레이스랜드는 지금도 순례지'},
    alt:{name:'엘비스 프레슬리-웡 (가상)', career:'미시시피 델타 지역의 중국계 식료품점 집 아들. 흑인 이웃들에게서 블루스를 배움', peak:'지역 클럽에서는 인기가 많았지만 백인 대상 라디오 방송국들이 음반을 틀지 않음', now:'가업을 이어받음. 이후 전설적인 "숨은 로큰롤 선구자"로 다큐멘터리에서 재조명됨'},
    evidence:['1927년 미국 연방대법원은 Gong Lum v. Rice 판결에서 미시시피주가 중국계 미국인 소녀를 백인 학교에서 배제하는 것을 허용했습니다.','실제로 미시시피 델타에는 식료품점을 운영하는 중국계 공동체가 있었고, 이들은 흑백 인종 분리 체제 사이에서 애매한 위치에 놓여 있었습니다.','1950년대 미국 주류 대중음악에서 아시아계 스타는 사실상 존재하지 않았습니다.'],
    counter:['1963년 일본 가수 사카모토 큐의 〈스키야키〉는 빌보드 핫100 1위에 올랐습니다. 다만 이후 수십 년 동안 비슷한 사례가 거의 나오지 않았습니다.']}
},
en:{
  cruise:{name:'Tom Cruise', sub:'', field:'Actor',
    real:{born:'1962, Syracuse, New York', career:'Broke out with Risky Business (1983) → became a megastar with Top Gun (1986) → has led the Mission: Impossible series since 1996', peak:'Top Gun: Maverick (2022) grossed about $1.5 billion worldwide; three Oscar acting nominations; honorary Oscar in 2025', now:'Hollywood’s signature action star, still doing his own stunts in his 60s'},
    alt:{name:'Tommy Cruise-Lee (fictional)', career:'In 1980s auditions, mostly offered parts like “foreign exchange student,” “gang member” and “martial arts instructor”', peak:'Respected for his action skills, but mostly cast as the hero’s buddy or the villain. Headed to Hong Kong cinema in the ’90s for a brief run as a leading man', now:'Rediscovered as a veteran supporting actor once Asian-led projects took off in the late 2010s. A mentor to younger actors'},
    evidence:['Long Duk Dong, from the 1984 hit Sixteen Candles, is still widely cited as the defining stereotype of Asian male characters in the ’80s.','The first Marvel Studios film with an Asian lead was Shang-Chi (2021) — 35 years after Top Gun.','In 1980s and ’90s Hollywood, Asian male actors were mostly cast as martial artists, villains or comic relief.'],
    counter:['Jackie Chan and Jet Li became stars in Hong Kong first, and only then landed Hollywood leads. That detour is itself evidence of the barrier.']},
  swift:{name:'Taylor Swift', sub:'', field:'Singer',
    real:{born:'1989, West Reading, Pennsylvania', career:'Moved near Nashville at 14 to pursue country music → debuted with a country album in 2006 → crossed over to pop', peak:'Most Grammy wins for Album of the Year (4); the Eras Tour became the highest-grossing tour of all time', now:'One of the most influential pop stars in the world'},
    alt:{name:'Taylor Swift-Park (fictional)', career:'Nashville labels hesitated to sign her, saying her image “didn’t fit the country audience.” She started posting covers and original songs on YouTube', peak:'Broke through as an indie-pop artist when the internet generation found her in the 2010s. Critics loved her, but radio play stayed limited', now:'A singer-songwriter with a fiercely loyal fan base — but playing arenas, not stadiums'},
    evidence:['Asian artists are still extremely rare on U.S. country radio and the country charts.','In the late 2000s and 2010s, many Asian American singers looked for a way in through YouTube or Asian markets like Korea and Japan instead of major U.S. labels.'],
    counter:['Bruno Mars (who has Filipino heritage), Olivia Rodrigo (Filipino American) and H.E.R. (Filipino American) have all reached the top of mainstream American music. The barrier is real, but it isn’t impossible to overcome.']},
  biden:{name:'Joe Biden', sub:'', field:'Politician',
    real:{born:'1942, Scranton, Pennsylvania', career:'Elected U.S. senator from Delaware at 29 (1972) → served 36 years in the Senate', peak:'Vice President (2009–2017) → 46th President of the United States (2021–2025)', now:'Former president'},
    alt:{name:'Joseph Biden-Chan (fictional)', career:'Born in 1942, he grew up amid wartime anti-Asian hostility. Became a civil rights lawyer after law school', peak:'Served in the state legislature, then won a seat in the U.S. House in the 1990s. Active in the Congressional Asian Pacific American Caucus', now:'A respected elder statesman known for a string of “firsts” — but never got a real shot at the presidency'},
    evidence:['In 1942, the year Biden was born, Executive Order 9066 led to the incarceration of about 120,000 people of Japanese descent, most of them U.S. citizens. The Chinese Exclusion Act wasn’t repealed until 1943.','In 1972, every Asian American member of Congress was from Hawaii. The first Asian American senator from a mainland state was S.I. Hayakawa of California, in 1977.','There has never been an Asian American president.'],
    counter:['Kamala Harris (who has Indian heritage) became the first Asian American vice president in 2021. Daniel Inouye served in the Senate for about 50 years and rose to president pro tempore.']},
  dicaprio:{name:'Leonardo DiCaprio', sub:'', field:'Actor',
    real:{born:'1974, Los Angeles, California', career:'Started as a child actor → earned an Oscar nomination for What’s Eating Gilbert Grape (1993) → became a global star with Titanic (1997)', peak:'Won the Best Actor Oscar for The Revenant (2015) at the 2016 ceremony', now:'Martin Scorsese’s go-to leading man and an environmental activist'},
    alt:{name:'Leo DiCaprio-Nguyen (fictional)', career:'As a child actor, mostly played “the smart Asian friend.” Never even got to audition for Jack in Titanic', peak:'Earned acclaim in 2000s indie films and won festival awards', now:'Hit a late-career peak leading a Netflix series as Asian-led projects grew after 2018'},
    evidence:['After The Joy Luck Club (1993), no major Hollywood studio released a film with a mostly Asian cast for about 25 years — until Crazy Rich Asians (2018).','Very few actors of Asian descent have ever won Best Actor. Michelle Yeoh became the first Asian woman to win Best Actress in 2023.'],
    counter:['After Indiana Jones and The Goonies, Ke Huy Quan’s roles dried up and he spent nearly 20 years working behind the camera. Then in 2023 he won the Oscar for Best Supporting Actor for Everything Everywhere All at Once.']},
  johansson:{name:'Scarlett Johansson', sub:'', field:'Actor',
    real:{born:'1984, New York City', career:'Former child actor → broke out with Lost in Translation (2003) → Marvel’s Black Widow (2010–2021)', peak:'Nominated for both Best Actress and Best Supporting Actress at the 2020 Oscars; the world’s highest-paid actress in 2018 and 2019 (Forbes)', now:'One of Hollywood’s top-grossing actors'},
    alt:{name:'Scarlett Johansson-Kim (fictional)', career:'In the early 2000s, only offered stock roles like “the mysterious Asian woman” or “the cold-blooded warrior”', peak:'Earned an Emmy nomination for her work on a TV drama', now:'(A fictional irony) Lost out on the lead in Ghost in the Shell (2017) — and the part went to a white actress'},
    evidence:['The 2017 live-action Ghost in the Shell sparked a major “whitewashing” controversy for casting a white actress as Motoko Kusanagi, a Japanese character in the original. That actress was Scarlett Johansson.','For decades, Asian actresses were boxed into two stereotypes: the “Dragon Lady” (the dangerous seductress) and the “Lotus Blossom” (the submissive woman).'],
    counter:['Michelle Yeoh won the Oscar for Best Actress in 2023, and Sandra Oh won the 2019 Golden Globe for Best Actress in a TV Drama.']},
  presley:{name:'Elvis Presley', sub:'', field:'Singer (1935–1977)',
    real:{born:'1935, Tupelo, Mississippi', career:'Debuted at Sun Records in Memphis in 1954 → became a national sensation in 1956', peak:'“The King of Rock and Roll” — one of the best-selling solo artists in history', now:'Died in 1977. Graceland is still a place of pilgrimage'},
    alt:{name:'Elvis Presley-Wong (fictional)', career:'The son of a Chinese American family that ran a grocery store in the Mississippi Delta. Learned the blues from his Black neighbors', peak:'A hit in local clubs, but white radio stations wouldn’t play his records', now:'Took over the family store. Later rediscovered in documentaries as a legendary “hidden pioneer of rock and roll”'},
    evidence:['In Gong Lum v. Rice (1927), the U.S. Supreme Court allowed Mississippi to bar a Chinese American girl from a white school.','The Mississippi Delta really did have a Chinese American community running grocery stores, caught in an ambiguous position between Black and white in the segregated South.','In 1950s mainstream American pop music, Asian stars were virtually nonexistent.'],
    counter:['In 1963, Japanese singer Kyu Sakamoto’s “Sukiyaki” hit No. 1 on the Billboard Hot 100. But almost nothing like it happened again for decades.']}
},
zh:{
  cruise:{name:'汤姆·克鲁斯', sub:'Tom Cruise', field:'演员',
    real:{born:'1962 年，美国纽约州锡拉丘兹', career:'凭《乖仔也疯狂》（1983）崭露头角 → 《壮志凌云》（1986）成为顶级巨星 → 1996 年起主演《碟中谍》系列', peak:'《壮志凌云：独行侠》（2022）全球票房约 15 亿美元；三次获奥斯卡表演奖提名；2025 年获奥斯卡荣誉奖', now:'年过六旬仍坚持亲自完成特技的好莱坞动作巨星'},
    alt:{name:'汤米·克鲁斯-李（虚构）', career:'20 世纪 80 年代试镜时，接到的多是“外国交换生”“帮派成员”“武术教练”之类的角色', peak:'动作功底受到认可，但多半演主角的朋友或反派。90 年代转战香港影坛，短暂当过主角', now:'2010 年代以后亚裔主演作品增多，他作为资深配角重新受到关注，也成了后辈的导师'},
    evidence:['1984 年热门电影《十六支蜡烛》中的 Long Duk Dong 一角，至今仍常被视为 80 年代亚裔男性角色刻板印象的代表。','漫威影业首部由亚裔演员担纲主角的电影是《尚气与十环传奇》（2021），比《壮志凌云》晚了 35 年。','在 80、90 年代的好莱坞，亚裔男演员大多只能演武打角色、反派或搞笑配角。'],
    counter:['成龙和李连杰都是先在香港成为明星，之后才在好莱坞担任主角。这条“弯路”本身就证明了壁垒的存在。']},
  swift:{name:'泰勒·斯威夫特', sub:'Taylor Swift', field:'歌手',
    real:{born:'1989 年，美国宾夕法尼亚州西雷丁', career:'14 岁为追逐乡村音乐梦想，举家搬到纳什维尔附近 → 2006 年以乡村专辑出道 → 转型流行音乐', peak:'史上获得格莱美年度专辑奖次数最多的歌手（4 次）；“时代巡演”成为史上票房最高的巡演', now:'全球最具影响力的流行巨星之一'},
    alt:{name:'泰勒·斯威夫特-朴（虚构）', career:'纳什维尔的唱片公司以“形象和乡村乐听众不搭”为由迟迟不肯签约。她开始在 YouTube 上发布翻唱和原创歌曲', peak:'2010 年代被网络一代发掘，作为独立流行歌手走红。乐评人赞不绝口，但电台播放有限', now:'拥有超高忠诚度粉丝的创作歌手——不过演出规模是室内体育馆，而不是大型体育场'},
    evidence:['在美国的乡村音乐电台和排行榜上，亚裔艺人至今仍极为罕见。','2000 年代末至 2010 年代，许多亚裔美国歌手没能进入美国主流唱片公司，转而在 YouTube 或韩国、日本等亚洲市场寻找出路。'],
    counter:['布鲁诺·马尔斯（有菲律宾血统）、奥利维亚·罗德里戈（菲律宾裔）、H.E.R.（菲律宾裔）等艺人都登上了美国主流乐坛的顶峰。壁垒确实存在，但并非无法跨越。']},
  biden:{name:'乔·拜登', sub:'Joe Biden', field:'政治人物',
    real:{born:'1942 年，美国宾夕法尼亚州斯克兰顿', career:'29 岁当选特拉华州联邦参议员（1972）→ 担任参议员 36 年', peak:'副总统（2009–2017）→ 第 46 任美国总统（2021–2025）', now:'已卸任的美国前总统'},
    alt:{name:'约瑟夫·拜登-陈（虚构）', career:'生于 1942 年，童年正值二战，饱受反亚裔情绪之苦。法学院毕业后成为民权律师', peak:'先担任州议员，90 年代当选联邦众议员，活跃于国会亚太裔党团', now:'创下多个“第一”、德高望重的政坛元老——却始终没能踏上总统竞选之路'},
    evidence:['拜登出生的 1942 年，第 9066 号行政令使约 12 万名日裔（大多数是美国公民）被关进拘留营。《排华法案》直到 1943 年才被废除。','1972 年，所有亚裔国会议员都来自夏威夷。美国本土各州的第一位亚裔联邦参议员，是 1977 年就任的加州参议员早川一会（S.I. Hayakawa）。','美国至今还没有出过亚裔总统。'],
    counter:['卡玛拉·哈里斯（有印度血统）于 2021 年成为首位亚裔副总统。井上建（Daniel Inouye）担任参议员约 50 年，还当上了参议院临时议长。']},
  dicaprio:{name:'莱昂纳多·迪卡普里奥', sub:'Leonardo DiCaprio', field:'演员',
    real:{born:'1974 年，美国加利福尼亚州洛杉矶', career:'童星出身 → 凭《不一样的天空》（1993）获奥斯卡提名 → 《泰坦尼克号》（1997）让他成为国际巨星', peak:'凭《荒野猎人》（2015）获得 2016 年奥斯卡最佳男主角', now:'马丁·斯科塞斯导演的御用主角，同时也是环保活动家'},
    alt:{name:'莱奥·迪卡普里奥-阮（虚构）', career:'童星时期主要演“聪明的亚裔朋友”。《泰坦尼克号》的杰克一角，他连试镜的机会都没有', peak:'2000 年代在独立电影中凭演技获得认可，并在电影节上获奖', now:'2018 年后亚裔主演作品增多，他主演 Netflix 剧集，迎来迟到的巅峰'},
    evidence:['继《喜福会》（1993）之后，好莱坞大型制片厂约 25 年没有推出以亚裔演员为主角阵容的电影，直到《摘金奇缘》（2018）。','获得奥斯卡最佳男主角的亚裔演员屈指可数。2023 年，杨紫琼成为首位获得奥斯卡最佳女主角的亚裔演员。'],
    counter:['关继威凭《夺宝奇兵2》《七宝奇谋》走红后，却很难再接到像样的角色，一度转做幕后，远离银幕近 20 年。2023 年，他凭《瞬息全宇宙》获得奥斯卡最佳男配角。']},
  johansson:{name:'斯嘉丽·约翰逊', sub:'Scarlett Johansson', field:'演员',
    real:{born:'1984 年，美国纽约市', career:'童星出身 → 凭《迷失东京》（2003）受到瞩目 → 漫威“黑寡妇”（2010–2021）', peak:'2020 年同时获奥斯卡最佳女主角和最佳女配角提名；据《福布斯》统计，2018、2019 年连续两年成为全球片酬最高的女演员', now:'好莱坞票房最高的演员之一'},
    alt:{name:'斯嘉丽·约翰逊-金（虚构）', career:'2000 年代初，只能接到“神秘的东方女子”或“冷酷女战士”这类刻板角色', peak:'凭借电视剧中的演技获得艾美奖提名', now:'（虚构的讽刺）在 2017 年《攻壳机动队》女主角试镜中落选，这个角色最后给了一位白人女演员'},
    evidence:['2017 年真人版《攻壳机动队》让白人女演员饰演原作中的日本角色草薙素子，引发了巨大的“白人化选角”（whitewashing）争议。那位女演员正是斯嘉丽·约翰逊。','长期以来，亚裔女演员被困在两种刻板印象里：“龙女”（危险的诱惑者）和“莲花女”（顺从的女人）。'],
    counter:['杨紫琼获得了 2023 年奥斯卡最佳女主角，吴珊卓获得了 2019 年金球奖剧情类剧集最佳女主角。']},
  presley:{name:'埃尔维斯·普雷斯利（猫王）', sub:'Elvis Presley', field:'歌手（1935–1977）',
    real:{born:'1935 年，美国密西西比州图珀洛', career:'1954 年在孟菲斯太阳唱片出道 → 1956 年红遍全美', peak:'被誉为“摇滚之王”，史上唱片销量最高的独唱歌手之一', now:'1977 年去世。雅园（Graceland）至今仍是乐迷的朝圣地'},
    alt:{name:'埃尔维斯·普雷斯利-黄（虚构）', career:'密西西比三角洲一个华人杂货店家庭的儿子，跟黑人邻居学会了布鲁斯', peak:'在当地俱乐部很受欢迎，但面向白人的电台不肯播放他的唱片', now:'接手了家里的杂货店。后来在纪录片中被重新发掘，成为传奇的“被埋没的摇滚先驱”'},
    evidence:['1927 年，美国最高法院在“林诉赖斯案”（Gong Lum v. Rice）中，允许密西西比州把一名华裔美国女孩排除在白人学校之外。','密西西比三角洲确实有一个经营杂货店的华人社区，他们在种族隔离体制中处于尴尬的位置。','在 20 世纪 50 年代的美国主流流行乐坛，亚裔明星几乎不存在。'],
    counter:['1963 年，日本歌手坂本九的《寿喜烧》（Sukiyaki）登上公告牌百强单曲榜第一名。但此后几十年，几乎再没有类似的例子。']}
}
};

const SKIN_REAL = ['#f3d2bd','#f6dcc8','#efcbb2','#f5d6c2','#f8e0cf','#f1cdb5'];
const SKIN_ALT  = ['#e8c39b','#edc9a4','#e2b98f','#e9c29d','#efcfaa','#e4bc94'];

/* ---------- 상태 ---------- */
const app = document.getElementById('app');
let lang = (()=>{ try{ return localStorage.getItem('asian-game-lang') || 'ko'; }catch(e){ return 'ko'; } })();
if(!UI[lang]) lang='ko';
let screen='intro', idx=0, score=0, picks=[];
const T = ()=>UI[lang];
const P = i=>({...PEOPLE[i], ...TEXT[lang][PEOPLE[i].id]});

function renderLangs(){
  document.getElementById('langs').innerHTML = Object.keys(UI).map(k=>
    `<button class="${k===lang?'on':''}" title="${UI[k].langName}" aria-label="${UI[k].langName}" onclick="setLang('${k}')">${FLAGS[k]}</button>`).join('');
}
function setLang(k){
  lang=k; try{ localStorage.setItem('asian-game-lang',k); }catch(e){}
  render();
}
function setProgress(){
  document.getElementById('prog').style.width = (screen==='end'?100:idx/PEOPLE.length*100)+'%';
  document.getElementById('score').textContent = T().score(score, PEOPLE.length);
}
function render(){
  document.documentElement.lang = T().htmlLang;
  document.title = T().docTitle;
  document.getElementById('title').textContent = T().title;
  renderLangs(); setProgress();
  ({intro:viewIntro, card:viewCard, reveal:viewReveal, end:viewEnd})[screen]();
}

function realAv(i){ return avatar({...PEOPLE[i].look, skin:SKIN_REAL[i]}); }
function altAv(i){
  const look = PEOPLE[i].look;
  return avatar({...look, hair: look.style==='gray' ? '#d9d9d9' : '#141414', skin:SKIN_ALT[i]});
}
function profileList(r){
  const f=T().f;
  return `<ul class="facts">
    <li><b>${f.born}</b>${r.born}</li>
    <li><b>${f.career}</b>${r.career}</li>
    <li><b>${f.peak}</b>${r.peak}</li>
    <li><b>${f.now}</b>${r.now}</li></ul>`;
}

/* ---------- 화면 ---------- */
function startGame(){ idx=0; score=0; picks=[]; screen='card'; render(); }

function viewIntro(){
  const t=T();
  app.innerHTML = `
  <section class="panel hero">
    <span class="tag">${t.introTag}</span>
    <h2>${t.introH}</h2>
    <p>${t.introP}</p>
    <button class="btn" onclick="startGame()">${t.start}</button>
    <div class="notice">${t.introNotice}</div>
  </section>`;
}

function viewCard(){
  const t=T(), p=P(idx);
  app.innerHTML = `
  <section class="panel">
    <div class="intro-row">
      ${realAv(idx)}
      <div class="meta">
        <span class="tag real">${t.realProfile} · ${p.field}</span>
        <h2>${p.name} ${p.sub?`<span style="font-size:16px;color:var(--muted)">${p.sub}</span>`:''}</h2>
        <div class="sub">${idx+1} / ${PEOPLE.length}</div>
      </div>
    </div>
    ${profileList(p.real)}
    <div class="q">
      <h3>${t.question}</h3>
      <div class="opts">
        ${t.options.map(o=>`<button class="opt" data-k="${o.k}" onclick="choose('${o.k}')"><b>${o.k}. ${o.t}</b><small>${o.s}</small></button>`).join('')}
      </div>
    </div>
  </section>`;
}

function choose(k){
  if(picks[idx]) return;
  const p = PEOPLE[idx];
  const hit = k===p.answer;
  if(hit) score++;
  picks[idx]={k, hit};
  setProgress();
  document.querySelectorAll('.opt').forEach(b=>{
    b.disabled = true;
    if(b.dataset.k===k) b.classList.add('pick');
    if(b.dataset.k===p.answer) b.classList.add('match');
  });
  setTimeout(()=>{ screen='reveal'; render(); window.scrollTo(0,0); },500);
}

function viewReveal(){
  const t=T(), p=P(idx), hit=picks[idx]?.hit;
  const ans = t.options.find(o=>o.k===p.answer);
  app.innerHTML = `
  <section class="panel">
    <div class="verdict">${hit?t.hit:t.miss} → <b>${ans.k}. ${ans.t}</b></div>
    <div class="compare">
      <div class="side real">
        <div class="head">${realAv(idx)}<div><span class="tag real">${t.tagReal}</span><h4>${p.name}</h4><div class="cap">${t.cap}</div></div></div>
        ${profileList(p.real)}
      </div>
      <div class="side alt">
        <div class="head">${altAv(idx)}<div><span class="tag alt">${t.tagAlt}</span><h4>${p.alt.name}</h4><div class="cap">${t.cap}</div></div></div>
        ${profileList({born:p.real.born+t.asianFamily, career:p.alt.career, peak:p.alt.peak, now:p.alt.now})}
      </div>
    </div>
    <div class="ladder">
      <div class="row"><span>${t.barReal}</span><div class="bar real"><i data-w="${p.level.real/5*100}"></i></div></div>
      <div class="row"><span>${t.barAlt}</span><div class="bar alt"><i data-w="${p.level.alt/5*100}"></i></div></div>
      <div class="rungs">${t.rungs.map(r=>`<span>${r}</span>`).join('')}</div>
    </div>
    <div class="evidence"><h5>${t.evH}</h5><ul>${p.evidence.map(e=>`<li>${e}</li>`).join('')}</ul></div>
    <div class="counter"><h5>${t.ctH}</h5><ul>${p.counter.map(e=>`<li>${e}</li>`).join('')}</ul></div>
    <div class="nav"><button class="btn" onclick="next()">${idx<PEOPLE.length-1?t.next:t.results}</button></div>
  </section>`;
  requestAnimationFrame(()=>setTimeout(()=>document.querySelectorAll('.bar i').forEach(i=>i.style.width=i.dataset.w+'%'),50));
}

function next(){
  idx++;
  screen = idx<PEOPLE.length ? 'card' : 'end';
  render(); window.scrollTo(0,0);
}

function viewEnd(){
  const t=T();
  const avgReal = PEOPLE.reduce((s,p)=>s+p.level.real,0)/PEOPLE.length;
  const avgAlt  = PEOPLE.reduce((s,p)=>s+p.level.alt,0)/PEOPLE.length;
  const gap = Math.round((1-avgAlt/avgReal)*100);
  const msg = score>=5?t.msg[2]:score>=3?t.msg[1]:t.msg[0];
  app.innerHTML = `
  <section class="panel">
    <span class="tag">${t.resTag}</span>
    <h2 style="margin:.3em 0">${t.resH(score, PEOPLE.length)}</h2>
    <p style="color:var(--muted);margin-top:0">${msg}</p>
    <div class="mini">${PEOPLE.map((_,i)=>`<div>${realAv(i)}→${altAv(i)}<span>${P(i).name} ${picks[i]?.hit?'✅':'➖'}</span></div>`).join('')}</div>
    <div class="end-grid">
      <div class="stat"><b>-${gap}%</b><span>${t.statGap}</span></div>
      <div class="stat"><b>${t.statPopV}</b><span>${t.statPop}</span></div>
      <div class="stat"><b>${t.statPresV}</b><span>${t.statPres}</span></div>
    </div>
    <div class="evidence">
      <h5>${t.bambooH}</h5>
      <ul>${t.bamboo.map(b=>`<li>${b}</li>`).join('')}</ul>
    </div>
    <div class="notice">${t.endNotice}</div>
    <div class="nav"><button class="btn ghost" onclick="screen='intro';idx=0;score=0;picks=[];render()">${t.restart}</button></div>
  </section>`;
}

render();

/* XD NODE · James 소개 사이트 공용 스크립트 (ko / en)
   제품 = products.json (site_sync.ps1 이 CRM 카탈로그에서 생성) */
{
const H=document.documentElement,LANG=H.lang==='en'?'en':'ko',B=H.dataset.base||'';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rm=matchMedia('(prefers-reduced-motion: reduce)');
const $=id=>document.getElementById(id);
const vt=f=>{if(document.startViewTransition&&!rm.matches)document.startViewTransition(f);else f()};

const T={
 ko:{
  cats:[['all','전체'],['gpu','GPU'],['srv','GPU 서버'],['desk','데스크톱 · 엣지'],['part','부품'],['stock','재고 보유']],
  types:{'gpu-ws':'워크스테이션 GPU','gpu-dc':'데이터센터 GPU','gpu-consumer':'GeForce','system-desk':'데스크톱 AI','edge':'엣지 AI','server':'GPU 서버','server-gp':'범용 서버','memory':'메모리','ssd':'스토리지','network':'네트워크','appliance':'AI 어플라이언스','workstation':'워크스테이션'},
  inStock:'재고 보유',ask:'납기 문의',askBtn:'문의하기 →',more:n=>`제품 ${n}개 더 보기`,loadErr:'제품 목록을 불러오지 못했습니다. 아래 문의로 남겨 주세요.',upd:d=>`제품 정보 ${d} 기준 · 사양은 제조사 공개 자료 기준이며 구성에 따라 달라집니다.`,
  cc:[['all','전체'],['srv','GPU 서버'],['dgx','DGX · 엣지'],['ws','워크스테이션'],['gpu','GPU 단품'],['net','네트워크']],
  cases:[
   ['srv','항공 연구원','AI 학습용 8-GPU 서버','대형 모델 학습·시뮬레이션',['GIGABYTE G494-SB0-AAP2 4U','Intel Xeon 6530P','RTX PRO 6000 Server Edition ×8'],['QVL 검증','8-GPU']],
   ['srv','핀테크 기업','추론 서버 5가지 구성 비교','사내 LLM 추론 인프라 도입',['1안 커스텀 3대 세트 · RTX PRO 6000 Max-Q ×24','2안 Dell XE9780 · HGX B300 8-GPU','3안·4안 커스텀 1대 · RTX PRO 6000 ×8','5안 GIGABYTE G494 · H200 NVL ×8'],['5안 비교','도입 시기별 안']],
   ['dgx','금융 IT 기관','DGX Spark 14대 클러스터','본부별 AI 개발 환경',['NVIDIA DGX Spark ×14 (본부별 8·4·2)','200G 네트워크 스위치·케이블','잠금형 방음 랙 · 현장 설치'],['설치 포함','추가 4대 증설']],
   ['dgx','공공 AI 사업','DGX B300 11대 · 2안','공공 AI 인프라 사업 규격 대응',['1안 NVIDIA DGX B300 ×11','2안 Supermicro HGX B300 ×11','NVIDIA AI Enterprise 3년'],['사업 규격','2안 병행']],
   ['srv','AI 스타트업','H200 NVLink 4-GPU 서버','기존 제조사 견적 대체',['GIGABYTE G494-SB0-AAP2','H200 NVL 141GB ×4','NVLink 브리지 구성'],['대체 제안','NVLink']],
   ['srv','AI 연구 기업','H200 서버 2안','학습·추론 혼합 워크로드',['MSI CG480-S5063','1안 H200 NVL ×2','2안 H200 NVL ×1 + RTX PRO 6000 Server ×1'],['2안 비교','품목별 사양표']],
   ['srv','AI 솔루션 기업','4-GPU 서버 · 즉시 출고 vs 요청 사양','납기와 사양 사이 선택',['1안 G494-SB1 · Xeon 6 · 즉시 출고','2안 G494-ZB4 · EPYC 9354 · 요청 사양','RTX PRO 6000 Server ×4'],['즉시 출고','2안 비교']],
   ['srv','국립대 연구실','수의계약 GPU 서버','연구실 공용 연산 서버',['Advantech HPC-7485-20RX','DDR5 64GB ×4 · RTX PRO 6000 Max-Q','쿨러 · 레일킷 · 케이블 일체'],['수의계약','조립 납품']],
   ['srv','사립대 전산팀','교육용 GPU 서버','실습·연구 공용',['GIGABYTE G494-SB0-AAP2','RTX PRO 6000 Server ×2','8장까지 증설 여유'],['증설 고려']],
   ['srv','사립대 연구실','GPU 서버 구매 입찰','입찰 공고 규격 대응',['입찰 규격 GPU 서버','공고 규격 기준 견적서','제출 서류 일정 관리'],['입찰']],
   ['srv','영상 관제 기업','1U 관제 서버 2대','드론·영상 관제 운영',['HPE ProLiant DL360 Gen12','2 CPU 구성','1U ×2'],['HPE']],
   ['ws','외국계 AI 스타트업','RTX 5090 워크스테이션 2대','한국 법인 AI 개발 환경',['RTX 5090 · T9000 섀시 · 2000W ×2','DDR5 64GB ×4 · 100G NIC','Samsung 9100 PRO 8TB ×4, 이후 ×8 증설'],['영문 소통','고속 스토리지','증설']],
   ['ws','자동차 부품 R&D','시뮬레이션 WS + 엣지 AI','CarMaker 차량 시뮬레이션',['RTX 5090 워크스테이션','128GB · 4TB','NVIDIA Jetson AGX Thor 개발자 키트'],['시뮬레이션 기준','엣지 AI 함께']],
   ['ws','소재 기업 설비팀','AI 워크스테이션 3대','설비 데이터 분석',['AI 워크스테이션 ×3','Windows · Office · Visual Studio','협력사 경유 납품'],['SW 설치']],
   ['ws','바이오 연구소','GPU 워크스테이션 업그레이드','연구 데이터 분석',['RTX 5090 워크스테이션','업그레이드 부품 포함','Ubuntu 설치 후 납품'],['OS 설치']],
   ['ws','AI 소프트웨어 기업','WS 1대 + 서버 1대','개발과 서비스 분리',['RTX PRO 6000 Workstation ×1','RTX PRO 6000 Server ×1','같은 GPU로 개발·운영 통일'],['WS + 서버']],
   ['ws','IT 서비스 기업','개발용 워크스테이션 4안','예산별 구성 비교',['Intel Core Ultra 9 285K · Z890','64~128GB · 8TB','RTX 5060 Ti / 5070'],['4안 비교']],
   ['dgx','모빌리티 테크랩','미니 AI PC + 10G 네트워크','현장 엣지 테스트',['MSI Cubi Z AI (Ryzen 5 8645HS)','10GbE 스위치','소형 랩 구성'],['엣지']],
   ['dgx','클라우드 서비스','DGX Spark + 400G 케이블','클라우드 사내 검증',['NVIDIA DGX Spark','400G QSFP112 DAC 0.5m ×4','파트너사 경유 납품'],['파트너 협업']],
   ['dgx','운영기술 연구소','AI 연산 장비 + 연결 케이블','현장 AI 연산 테스트',['GB10 데스크톱 AI 시스템','200G 연결 케이블','제품 사양 문구 맞춤 견적'],['맞춤 문구']],
   ['gpu','대학 사업단','RTX PRO 6000 Max-Q','교육 사업 장비',['RTX PRO 6000 Blackwell Max-Q ×1','96GB GDDR7 ECC'],['사업비 집행']],
   ['gpu','국립대 산학협력단','RTX PRO 4000 Blackwell','계약 일정 맞춤',['RTX PRO 4000 Blackwell 24GB','계약용 서류·납품지 변경 대응'],['계약']],
   ['gpu','대학원 연구실','RTX 6000 Ada 48GB','영상 연구',['RTX 6000 Ada 48GB ×1','최신 조건으로 재견적'],['재견적']],
   ['gpu','국립대 연구실','GPU 업그레이드','기존 서버 GPU 교체',['RTX 4000 Ada 20GB ×2','파트너사 경유 공급'],['업그레이드']],
   ['net','대학 연구실','25G 연구실 네트워크 3안','서버·스토리지 연결',['1안 Ubiquiti USW-Pro-XG-Aggregation','2안 Ubiquiti ECS-Aggregation','3안 MikroTik CRS518'],['3안 비교']],
   ['net','공공기관 프로젝트','DGX Spark 2대 직결','2대 클러스터 연결',['QSFP 케이블','DGX Spark 2대 직결 구성'],['소량 즉시']]
  ],
  why:[['qvl','사기 전에 호환부터','서버·GPU·메모리 조합을 제조사 QVL로 먼저 확인합니다.'],['ab','예산에 맞춘 1안·2안','같은 예산으로 갈 수 있는 구성을 나란히 비교합니다.'],['test','조립·테스트 후 납품','기술팀 검수를 마친 장비만 현장에 들어갑니다.'],['bid','입찰·공공 구매 대응','대학·연구소·공공기관 서류와 예산 일정에 맞춥니다.'],['eus','수출통제 서류까지','고성능 GPU에 필요한 최종 사용자 확인서를 함께 준비합니다.'],['one','납품 후에도 같은 창구','보증·RMA·증설 문의를 처음 담당자가 받습니다.']],
  flow:[['문의','용도·예산·일정'],['구성 제안','1안·2안 비교'],['견적서','PDF·엑셀'],['발주','계약·서류'],['조립·테스트','기술팀 검수'],['납품·설치','현장 세팅'],['사후 지원','보증·증설']],
  pick:['DGX Spark','DGX B300','GPU 서버','워크스테이션','RTX PRO 6000','H200','RTX 5090','네트워크 · 부품','기타'],
  f:{head:'[XD NODE 문의] 김장원 프로님께',name:'이름',org:'소속',reach:'연락처',prod:'관심 제품',budget:'예산',msg:'내용',subj:'[XD NODE 문의] ',subjDef:'GPU 인프라',miss:m=>`${m.join(', ')}을(를) 적어 주세요.`,missN:['이름','연락처','요청 내용'],copied:'복사했습니다. 문자나 메일에 붙여 넣어 보내 주세요.',copyErr:'복사가 막혀 있습니다. 내용을 직접 선택해 복사해 주세요.',askLine:n=>`${n} 구성·견적 문의드립니다.`},
  send:t=>'sms:01058020805?&body='+encodeURIComponent(t),
  site:'https://w2g7kyf8rt-a11y.github.io/james/'
 },
 en:{
  cats:[['all','All'],['gpu','GPUs'],['srv','GPU Servers'],['desk','Desktop & Edge'],['part','Components'],['stock','In stock']],
  types:{'gpu-ws':'Workstation GPU','gpu-dc':'Data Center GPU','gpu-consumer':'GeForce','system-desk':'Desktop AI','edge':'Edge AI','server':'GPU Server','server-gp':'General-purpose Server','memory':'Memory','ssd':'Storage','network':'Networking','appliance':'AI Appliance','workstation':'Workstation'},
  inStock:'In stock',ask:'Ask lead time',askBtn:'Ask about this →',more:n=>`Show ${n} more`,loadErr:"Couldn't load the product list. Drop us a note below instead.",upd:d=>`Product data as of ${d}. Specs follow public manufacturer data and vary by configuration.`,
  cc:[['all','All'],['srv','GPU Servers'],['dgx','DGX & Edge'],['ws','Workstations'],['gpu','GPUs'],['net','Networking']],
  cases:[
   ['srv','Aerospace research institute','8-GPU server for AI training','Large-model training and simulation',['GIGABYTE G494-SB0-AAP2 4U','Intel Xeon 6530P','RTX PRO 6000 Server Edition ×8'],['QVL-checked','8-GPU']],
   ['srv','Fintech company','Five inference-server options, side by side','Building in-house LLM inference',['A: three custom nodes · RTX PRO 6000 Max-Q ×24','B: Dell XE9780 · HGX B300 8-GPU','C/D: one custom node · RTX PRO 6000 ×8','E: GIGABYTE G494 · H200 NVL ×8'],['5 options','Phased rollout']],
   ['dgx','Financial IT organization','14-node DGX Spark cluster','AI dev environments for each division',['NVIDIA DGX Spark ×14 (split 8 · 4 · 2)','200G switch and cabling','Locking soundproof rack · on-site install'],['Installed','+4 expansion']],
   ['dgx','Public-sector AI program','11× DGX B300, two options','Meeting a public AI infrastructure spec',['A: NVIDIA DGX B300 ×11','B: Supermicro HGX B300 ×11','NVIDIA AI Enterprise, 3 years'],['Program spec','Two tracks']],
   ['srv','AI startup','H200 NVLink 4-GPU server','Replacing another vendor’s proposal',['GIGABYTE G494-SB0-AAP2','H200 NVL 141GB ×4','NVLink bridge setup'],['Alternative','NVLink']],
   ['srv','AI research company','H200 server, two options','Mixed training and inference',['MSI CG480-S5063','A: H200 NVL ×2','B: H200 NVL ×1 + RTX PRO 6000 Server ×1'],['2 options','Line-item specs']],
   ['srv','AI solutions company','4-GPU server: ship now vs. exact spec','Trading lead time against spec',['A: G494-SB1 · Xeon 6 · ships now','B: G494-ZB4 · EPYC 9354 · requested spec','RTX PRO 6000 Server ×4'],['Ships now','2 options']],
   ['srv','National university lab','GPU server via direct contract','Shared compute for the lab',['Advantech HPC-7485-20RX','DDR5 64GB ×4 · RTX PRO 6000 Max-Q','Cooler, rail kit, cables included'],['Direct contract','Built & tested']],
   ['srv','Private university IT','GPU server for teaching','Shared by classes and research',['GIGABYTE G494-SB0-AAP2','RTX PRO 6000 Server ×2','Room to grow to 8 GPUs'],['Expandable']],
   ['srv','Private university lab','GPU server tender','Answering a public tender spec',['GPU server to tender spec','Quote matched to the notice','Submission paperwork on schedule'],['Tender']],
   ['srv','Video surveillance company','Two 1U monitoring servers','Drone and video monitoring',['HPE ProLiant DL360 Gen12','Dual CPU','1U ×2'],['HPE']],
   ['ws','Global AI startup (Korea office)','Two RTX 5090 workstations','AI dev setup for the Korean entity',['RTX 5090 · T9000 chassis · 2000W ×2','DDR5 64GB ×4 · 100G NIC','Samsung 9100 PRO 8TB ×4, later ×8'],['English support','Fast storage','Expansion']],
   ['ws','Automotive parts R&D','Simulation workstation + edge AI','CarMaker vehicle simulation',['RTX 5090 workstation','128GB · 4TB','NVIDIA Jetson AGX Thor Developer Kit'],['Sim-driven spec','Edge AI']],
   ['ws','Materials company, plant team','Three AI workstations','Plant data analytics',['AI workstation ×3','Windows · Office · Visual Studio','Delivered via partner'],['Software installed']],
   ['ws','Bio research institute','GPU workstation upgrade','Research data analysis',['RTX 5090 workstation','Upgrade parts included','Delivered with Ubuntu installed'],['OS installed']],
   ['ws','AI software company','One workstation + one server','Separating dev from production',['RTX PRO 6000 Workstation ×1','RTX PRO 6000 Server ×1','Same GPU for dev and prod'],['WS + server']],
   ['ws','IT services company','Four dev-workstation options','Configs at different budgets',['Intel Core Ultra 9 285K · Z890','64–128GB · 8TB','RTX 5060 Ti / 5070'],['4 options']],
   ['dgx','Mobility tech lab','Mini AI PCs + 10G network','Edge testing in the field',['MSI Cubi Z AI (Ryzen 5 8645HS)','10GbE switch','Compact lab setup'],['Edge']],
   ['dgx','Cloud services company','DGX Spark + 400G cables','Internal cloud validation',['NVIDIA DGX Spark','400G QSFP112 DAC 0.5m ×4','Delivered via partner'],['Partner deal']],
   ['dgx','Operational tech institute','AI compute unit + cabling','On-site AI compute testing',['GB10 desktop AI system','200G interconnect cable','Quote wording matched to spec'],['Custom wording']],
   ['gpu','University program office','RTX PRO 6000 Max-Q','Equipment for a teaching program',['RTX PRO 6000 Blackwell Max-Q ×1','96GB GDDR7 ECC'],['Grant-funded']],
   ['gpu','National university research office','RTX PRO 4000 Blackwell','Timed to the contract schedule',['RTX PRO 4000 Blackwell 24GB','Contract paperwork, delivery-site change'],['Contract']],
   ['gpu','Graduate research lab','RTX 6000 Ada 48GB','Video research',['RTX 6000 Ada 48GB ×1','Re-quoted on current terms'],['Re-quote']],
   ['gpu','National university lab','GPU upgrade','Swapping GPUs in an existing server',['RTX 4000 Ada 20GB ×2','Supplied via partner'],['Upgrade']],
   ['net','University lab','25G lab network, three options','Linking servers and storage',['A: Ubiquiti USW-Pro-XG-Aggregation','B: Ubiquiti ECS-Aggregation','C: MikroTik CRS518'],['3 options']],
   ['net','Public-sector project','Two DGX Sparks, linked directly','Two-node cluster',['QSFP cable','Direct link between two DGX Sparks'],['Small order, fast']]
  ],
  why:[['qvl','Compatibility first','We check every server, GPU and memory combo against the vendor QVL before you buy.'],['ab','Option A and B','Two configurations that fit the same budget, side by side.'],['test','Built and tested','Nothing ships until our tech team has burned it in.'],['bid','Tenders and public buying','We work to university, lab and government paperwork and budget cycles.'],['eus','Export paperwork included','End-user statements for high-end GPUs, prepared with you.'],['one','One contact, after delivery too','Warranty, RMA and upgrades go to the person who sold it.']],
  flow:[['Inquiry','Use case · budget · timing'],['Proposal','Option A vs. B'],['Quote','PDF · Excel'],['Order','Contract · docs'],['Build & test','Tech team QA'],['Delivery','On-site setup'],['Support','Warranty · upgrades']],
  pick:['DGX Spark','DGX B300','GPU server','Workstation','RTX PRO 6000','H200','RTX 5090','Networking & parts','Other'],
  f:{head:'[XD NODE inquiry] For James Kim',name:'Name',org:'Company',reach:'Contact',prod:'Interested in',budget:'Budget',msg:'Details',subj:'[XD NODE inquiry] ',subjDef:'GPU infrastructure',miss:m=>`Please fill in: ${m.join(', ')}.`,missN:['name','contact','details'],copied:'Copied. Paste it into WhatsApp or email.',copyErr:'Clipboard is blocked. Please select and copy the text manually.',askLine:n=>`I'd like a configuration and quote for ${n}.`},
  send:t=>'https://wa.me/821044700076?text='+encodeURIComponent(t),
  site:'https://w2g7kyf8rt-a11y.github.io/james/en/'
 }
}[LANG];

/* products: products.json */
const norm=s=>String(s).toLowerCase().replace(/[\s\-·×,/()]/g,'');
let P=[],cat='all',qv='',pall=false;const mob=matchMedia('(max-width:640px)');
const tabs=$('tabs'),grid=$('grid');
const inCat=(p,c)=>c==='all'||(c==='stock'?p.stock==='in':p.cat===c);
const drawTabs=()=>{tabs.innerHTML=T.cats.filter(([id])=>id!=='stock'||P.some(p=>p.stock==='in')).map(([id,t])=>`<button type="button" data-c="${id}" aria-pressed="${id===cat}">${t}<span>${P.filter(p=>inCat(p,id)).length}</span></button>`).join('')};
const card=(p,i)=>{const nm=LANG==='en'&&p.nameEn?p.nameEn:p.name,d=p[LANG]||p.ko,ty=T.types[p.type]||'';
 const st=p.stock==='in'?`<span class="st">${T.inStock}</span>`:`<span class="st q">${T.ask}</span>`;
 return `<article class="pc glass glow" style="--vt:pc${i}" tabindex="0" data-name="${esc(nm)}"><div class="im ${p.fit==='contain'?'ct':''}">${st}<img src="${B}${esc(p.img)}" alt="${esc(nm)}" loading="lazy" decoding="async"></div><p class="k">${esc(p.brand)}${ty?' · '+esc(ty):''}</p><h3>${esc(nm)}</h3><p>${esc(d)}</p><div class="ch">${(p.chips||[]).map(x=>`<span>${esc(x)}</span>`).join('')}</div><button class="ask" type="button">${T.askBtn}</button></article>`};
const render=()=>{const t=norm(qv);const L=P.map((p,i)=>[p,i]).filter(([p])=>inCat(p,cat)&&(!t||p.s.includes(t)));const lim=mob.matches?6:16;const fold=!pall&&cat==='all'&&!t&&L.length>lim+2;
 grid.innerHTML=(fold?L.slice(0,lim):L).map(([p,i])=>card(p,i)).join('');$('pmore').classList.toggle('on',fold);$('pmore').textContent=T.more(L.length-lim);$('empty').style.display=L.length?'none':'block'};
fetch(B+'products.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw r.status;return r.json()}).then(j=>{
 P=j.items||[];P.forEach(p=>p.s=norm([p.name,p.nameEn||'',p.brand,p.ko,p.en,T.types[p.type]||'',...(p.chips||[]),...(p.kw||[])].join(' ')));
 drawTabs();render();if($('pupd')&&j.updated)$('pupd').textContent=T.upd(j.updated);
 const V=[...new Set(P.map(p=>p.brand.split(' · ')[0]))];const vs=V.map(v=>`<span>${esc(v)}</span>`).join('');$('mq').innerHTML=vs+vs;
}).catch(()=>{$('empty').textContent=T.loadErr;$('empty').style.display='block'});
$('pmore').addEventListener('click',()=>{pall=true;render()});mob.addEventListener('change',render);
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.dataset.c===cat)return;cat=b.dataset.c;tabs.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));vt(render)});
let qt;$('q').addEventListener('input',e=>{qv=e.target.value;clearTimeout(qt);qt=setTimeout(render,90)});

/* glow follow */
document.addEventListener('pointermove',e=>{const el=e.target.closest('.glow');if(!el)return;const r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true});

/* cases: 업종 + 구성만 (고객명·금액 비공개) */
let ccat='all';const ctabs=$('ctabs'),cases=$('cases'),C=T.cases;
ctabs.innerHTML=T.cc.map(([id,t])=>`<button type="button" data-c="${id}" aria-pressed="${id==='all'}">${t}<span>${id==='all'?C.length:C.filter(c=>c[0]===id).length}</span></button>`).join('');
const crender=()=>{const L=C.filter(c=>ccat==='all'||c[0]===ccat);cases.innerHTML=L.map(c=>`<article class="cs glass glow"><div class="sec">${esc(c[1])}<span>${esc(T.cc.find(x=>x[0]===c[0])[1])}</span></div><h3>${esc(c[2])}</h3><p class="use">${esc(c[3])}</p><ul>${c[4].map(x=>`<li>${esc(x)}</li>`).join('')}</ul><div class="x">${c[5].map(x=>`<span>${esc(x)}</span>`).join('')}</div></article>`).join('');
 $('more').classList.toggle('on',cases.classList.contains('fold')&&L.length>9)};
crender();
ctabs.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.dataset.c===ccat)return;ccat=b.dataset.c;ctabs.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));crender()});
$('more').addEventListener('click',()=>{cases.classList.remove('fold');$('more').classList.remove('on')});

/* why + flow */
const I={
 qvl:'<svg viewBox="0 0 44 44"><rect x="7" y="9" width="30" height="26" rx="5"/><path d="M14 22l5 5 11-11"/></svg>',
 ab:'<svg viewBox="0 0 44 44"><rect x="6" y="10" width="14" height="24" rx="4"/><rect x="24" y="10" width="14" height="24" rx="4"/><path d="M10 18h6M28 18h6M10 24h6M28 24h6"/></svg>',
 test:'<svg viewBox="0 0 44 44"><path d="M8 30l8-9 6 5 14-15"/><path d="M28 11h8v8"/><path d="M8 36h28"/></svg>',
 bid:'<svg viewBox="0 0 44 44"><path d="M12 6h14l8 8v24H12z"/><path d="M26 6v8h8M17 22h12M17 28h12"/></svg>',
 eus:'<svg viewBox="0 0 44 44"><path d="M22 6l13 5v10c0 8-6 14-13 17C15 35 9 29 9 21V11z"/><path d="M16 22l4 4 8-8"/></svg>',
 one:'<svg viewBox="0 0 44 44"><circle cx="22" cy="16" r="6"/><path d="M10 36c2-7 7-10 12-10s10 3 12 10"/></svg>'};
$('whyg').innerHTML=T.why.map(w=>`<div class="c glass glow">${I[w[0]]}<h3>${esc(w[1])}</h3><p>${esc(w[2])}</p></div>`).join('');
$('flowg').innerHTML=T.flow.map((f,i)=>`<div class="fs glass"><i>${i+1}</i><b>${esc(f[0])}</b><span>${esc(f[1])}</span></div>`).join('');

/* count up */
const cnt=el=>{const n=+el.dataset.n,dc=+(el.dataset.d||0),pf=el.dataset.p||"",sf=el.dataset.s||"";if(rm.matches)return;const t0=performance.now(),d=1300;const st=t=>{const k=Math.min(1,(t-t0)/d);el.textContent=pf+(n*(1-(1-k)**4)).toLocaleString("en-US",{minimumFractionDigits:dc,maximumFractionDigits:dc})+sf;if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){cnt(e.target);io.unobserve(e.target)}}),{threshold:.6});
document.querySelectorAll('b[data-n]').forEach(el=>io.observe(el));

/* QR 명함: ko → /james/ , en → /james/en/ */
const SITE=T.site;
document.querySelectorAll('[data-url-short]').forEach(e=>e.textContent=SITE.replace(/^https:\/\//,'').replace(/\/$/,''));
const qrSvg=(text,fg,eye)=>{if(typeof qrcode!=='function')return '';const q=qrcode(0,'H');q.addData(text);q.make();const n=q.getModuleCount(),m=2,S=n+m*2;
 const inEye=(r,c)=>(r<7&&c<7)||(r<7&&c>=n-7)||(r>=n-7&&c<7);let d='';
 for(let r=0;r<n;r++)for(let c=0;c<n;c++){if(!q.isDark(r,c)||inEye(r,c))continue;if(Math.abs(r-n/2+.5)<n*.13&&Math.abs(c-n/2+.5)<n*.13)continue;d+=`<circle cx="${c+m+.5}" cy="${r+m+.5}" r=".48"/>`}
 const eyeAt=(x,y)=>`<rect x="${x+.5}" y="${y+.5}" width="6" height="6" rx="1.9" fill="none" stroke="${eye}" stroke-width="1"/><rect x="${x+2}" y="${y+2}" width="3" height="3" rx=".9" fill="${eye}"/>`;
 const lg=n*.2,lx=(S-lg)/2;
 return `<svg viewBox="0 0 ${S} ${S}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="QR"><g fill="${fg}">${d}</g>${eyeAt(m,m)}${eyeAt(m+n-7,m)}${eyeAt(m,m+n-7)}<rect x="${lx-.6}" y="${lx-.6}" width="${lg+1.2}" height="${lg+1.2}" rx="1.6" fill="#080808"/><image href="${B}img/logo_mark.png" x="${lx+lg*.16}" y="${lx+lg*.12}" width="${lg*.68}" height="${lg*.76}"/></svg>`};
document.querySelectorAll('[data-qr]').forEach(el=>el.innerHTML=qrSvg(SITE,'#080808','#2f6b00'));
const c3=$('c3');$('flip').addEventListener('click',()=>{c3.classList.remove('auto');c3.classList.toggle('flip')});

/* contact form: ko = 문자(국내 회선) · en = WhatsApp(해외 회선) */
const F=T.f,pick=$('pick');pick.innerHTML=T.pick.map(t=>`<button type="button" aria-pressed="false">${esc(t)}</button>`).join('');
const sel=new Set();const v=id=>$(id).value.trim();
const compose=()=>{const L=[F.head,`${F.name}: ${v('f-name')}`];
 if(v('f-org'))L.push(`${F.org}: ${v('f-org')}`);
 L.push(`${F.reach}: ${v('f-reach')}`);
 if(sel.size)L.push(`${F.prod}: ${[...sel].join(', ')}`);
 if($('f-budget').value)L.push(`${F.budget}: ${$('f-budget').value}`);
 L.push(`${F.msg}: ${v('f-msg')}`);return L.join('\n')};
const sync=()=>{const t=compose();$('s-send').href=T.send(t);
 $('s-mail').href='mailto:owwon@xdnode.co.kr?subject='+encodeURIComponent(F.subj+(v('f-org')||v('f-name')||F.subjDef))+'&body='+encodeURIComponent(t)};
const valid=()=>{const miss=[];if(!v('f-name'))miss.push(F.missN[0]);if(!v('f-reach'))miss.push(F.missN[1]);if(!v('f-msg'))miss.push(F.missN[2]);
 $('err').className='full err';$('err').textContent=miss.length?F.miss(miss):'';return !miss.length};
pick.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const t=b.textContent;sel.has(t)?sel.delete(t):sel.add(t);b.setAttribute('aria-pressed',sel.has(t));sync()});
$('fm').addEventListener('input',sync);$('fm').addEventListener('change',sync);$('fm').addEventListener('submit',e=>e.preventDefault());
['s-send','s-mail'].forEach(id=>$(id).addEventListener('click',e=>{sync();if(!valid())e.preventDefault()}));
$('s-copy').addEventListener('click',async()=>{if(!valid())return;try{await navigator.clipboard.writeText(compose());$('err').className='full ok';$('err').textContent=F.copied}catch(_){$('err').textContent=F.copyErr}});
const ask=n=>{const ta=$('f-msg');if(!ta.value.includes(n))ta.value=(ta.value?ta.value+'\n':'')+F.askLine(n);
 const nn=norm(n),m=T.pick.find(t=>nn.includes(norm(t)));if(m){sel.add(m);pick.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',sel.has(b.textContent)))}
 sync();$('contact').scrollIntoView({behavior:rm.matches?'auto':'smooth'});setTimeout(()=>$('f-name').focus({preventScroll:true}),700)};
grid.addEventListener('click',e=>{const c=e.target.closest('.pc');if(c)ask(c.dataset.name)});
grid.addEventListener('keydown',e=>{if(e.key==='Enter'){const c=e.target.closest('.pc');if(c)ask(c.dataset.name)}});
sync();
}

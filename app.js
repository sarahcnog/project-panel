const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
// Acesso temporariamente livre para facilitar a edição do painel.
$('#auth')?.classList.add('hidden');
$('#app')?.classList.remove('hidden');
$('#logout')?.classList.add('hidden');
const STORE='case-studio-projects-v1'; let currentId=null,language='pt',previewLanguage='pt',activeSection='identity';
const TEMPLATE_CSS = ':root {\n  --yellow: #f4cf4f;\n  --ink: #454d53;\n  --deep: #202a33;\n  --paper: #f5f6f7;\n  --surface: #ffffff;\n  --line: #d9dde0;\n  --muted: #737c82;\n}\n* { box-sizing: border-box; }\nhtml { scroll-behavior: smooth; }\nbody {\n  margin: 0;\n  color: var(--ink);\n  background: var(--paper);\n  font-family: Inter, "Noto Sans", Arial, sans-serif;\n  line-height: 1.55;\n}\n.site-header {\n  min-height: 58px;\n  padding: 9px max(3.2%, calc((100% - 1160px) / 2));\n  background: #fff;\n  color: #20252a;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 20px;\n  border-bottom: 1px solid #eceef0;\n}\n.screen-highlights {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 240px));\n  justify-content: center;\n  gap: 24px;\n  margin: 30px auto 45px;\n}\n\n\n.highlight-card {\n  width: 100%;\n  min-height: 125px;\n  padding: 20px 15px;\n  background: #F5F6F7;\n  border-radius: 12px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n}\n\n.highlight-icon {\n  width: 29px;\n  height: 29px;\n  border-radius: 50%;\n  background: #F5CF43;\n  color: white;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 18px;\n  margin-bottom: 14px;\n}\n\n.highlight-card p {\n  margin: 0;\n  font-family: "Noto Sans", Arial, sans-serif;\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 1.35;\n  color: #555B60;\n}\n.back-link { display: inline-flex; align-items: center; gap: 10px; color: #20252a; text-decoration: none; font-size: 14px; font-weight: 500; transition: color .2s; }\n.back-link:hover { color: #9a7a08; }\n.back-arrow { font-size: 21px; line-height: 1; }\n.language { display: flex; align-items: center; gap: 8px; }\n.lang-button { border: 0; background: var(--yellow); color: #20252a; font: inherit; font-size: 12px; font-weight: 600; padding: 6px 13px; border-radius: 20px; cursor: pointer; opacity: .9; }\n.lang-button.active { opacity: 1; box-shadow: inset 0 0 0 1px rgba(0,0,0,.04); }\n.lang-button:focus-visible, a:focus-visible { outline: 3px solid #0c3c7a; outline-offset: 3px; }\n.case-hero { background: var(--yellow); color: #171b20; }\n.case-hero-inner {\n  width: min(1160px, calc(100% - 8%)); min-height: 176px; margin: 0 auto;\n  display: flex; align-items: center; justify-content: space-between; gap: 32px;\n  padding: 27px 0;\n}\n.case-copy { max-width: 720px; }\n.case-kicker { color: rgba(23,27,32,.68); font-size: 10px; font-weight: 700; letter-spacing: .15em; margin-bottom: 7px; }\n.case-hero h1 { margin: 0; font-size: clamp(34px, 4.5vw, 52px); line-height: 1.08; font-weight: 500; letter-spacing: -.045em; color: #171b20; }\n.case-hero h1 strong { font-weight: 800; }\n.case-hero p { margin: 8px 0 0; max-width: 610px; color: #22272b; font-size: clamp(16px, 1.7vw, 21px); line-height: 1.35; }\n.app-mark { width: 155px; flex: 0 0 155px; display: grid; place-items: center; color: #171b20; }\n.app-mark svg { width: 100%; height: auto; overflow: visible; }\n.page { width: min(1160px, calc(100% - 8%)); margin: 42px auto 0; }\n.panel { background: var(--surface); border: 1px solid var(--line); box-shadow: 0 5px 22px rgba(31,43,52,.035); border-radius: 12px; padding: 30px 32px; margin-bottom: 26px; }\n.panel h2 { margin: 0 0 20px; text-align: center; text-transform: uppercase; font-size: clamp(19px, 1.8vw, 24px); line-height: 1.25; font-weight: 800; letter-spacing: -.02em; color: var(--deep); }\n.panel p { font-size: clamp(15px, 1.35vw, 18px); line-height: 1.62; margin: 0 0 22px; color: #59636a; }\n.panel p:last-child { margin-bottom: 0; }\n.intro-grid { display: grid; grid-template-columns: minmax(0, 2.45fr) minmax(220px, .9fr); gap: 26px; }\n.intro-grid .panel { margin-bottom: 0; min-height: 220px; }\n.about { display: grid; grid-template-columns: 125px 1fr; align-items: center; gap: 25px; }\n.about h2 { margin: 0; text-align: left; border-right: 1px solid var(--line); padding: 12px 22px 12px 0; }\n.about p { margin: 0; }\n.client { display: flex; flex-direction: column; justify-content: center; align-items: center; }\n.petrobras-mark { margin-top: 12px; color: #16805c; font-style: italic; display: grid; justify-items: center; gap: 7px; font-weight: 800; }\n.petrobras-mark span { display: grid; place-items: center; background: #16805c; color: white; border-top: 8px solid var(--yellow); width: 48px; height: 42px; font-size: 20px; }\n.prose { margin-top: 26px; }\n.process { padding: 30px 24px 35px; }\n.process-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 15px; text-align: center; margin-top: 22px; }\n.process-grid article { min-width: 0; }\n.process-icon { color: #d6ae28; font-size: 38px; line-height: 1.2; display: block; margin-bottom: 17px; }\n.process-grid h3 { font-size: 17px; margin: 0 0 15px; color: var(--deep); }\n.process-grid p { font-size: 13px; line-height: 1.4; margin: 0; }\n.disclaimer { max-width: 850px; margin: 30px auto 40px; display: flex; align-items: center; gap: 24px; font-size: 14px; line-height: 1.6; color: var(--muted); }\n.disclaimer strong { font-size: 25px; flex: 0 0 auto; letter-spacing: -2px; color: var(--deep); }\n.system-columns { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; margin-top: 26px; }\n.system-columns h3, .system-bottom h3 { text-align: center; font-size: 15px; margin: 0 0 18px; padding-bottom: 14px; border-bottom: 1px dashed #c6ccd0; color: var(--deep); }\n.palette { display: grid; grid-template-columns: 1.2fr .8fr 1fr; grid-template-rows: repeat(2, 70px); gap: 5px; color: white; font-size: 12px; }\n.swatch { padding: 10px; display: flex; flex-direction: column; justify-content: center; }\n.swatch small { margin-top: 4px; }\n.primary { grid-column: 1 / 3; grid-row: 1; background: #0c3c7a; }\n.dark { grid-column: 3; grid-row: 1; background: #2b3c50; }\n.softblue { grid-column: 3; grid-row: 2; background: #396c9b; }\n.gray { background: #636363; }\n.light { background: #e8eaec; color: #4b5154; }\n.mid { background: #c3c3c3; color: #4b5154; grid-column: 2 / 4; }\n.type-sample { border-left: 1px dashed #c6ccd0; padding-left: 25px; }\n.type-sample .noto { font-size: clamp(30px, 4vw, 45px); color: var(--deep); }\n.type-sample p { margin: 4px 0; font-weight: 700; }\n.type-sample .type-xl { font-size: 25px; }\n.type-sample .type-lg { font-size: 20px; }\n.type-sample .type-md { font-size: 17px; }\n.type-sample small { font-size: 12px; }\n.system-bottom { display: grid; grid-template-columns: 2fr 1fr; gap: 28px; margin-top: 30px; }\n.button-samples { display: flex; flex-wrap: wrap; gap: 9px; justify-content: space-between; }\n.button-samples span { border: 1px solid #c5cbd0; border-radius: 8px; padding: 10px 14px; font-size: 13px; }\n.button-samples span:first-child { background: #0c3c7a; color: white; }\n.button-samples span:last-child { background: var(--yellow); color: var(--deep); }\n.icon-samples { text-align: center; font-size: 20px !important; }\n.feature-visual, .wide-visual { margin: 30px auto 42px; text-align: center; }\n.feature-visual img { width: 100%; height: auto; display: block; }\n.wide-visual img { width: 100%; }\n.features h3 { font-size: 20px; margin: 28px 0 10px; color: var(--deep); }\n.features ul { font-size: clamp(15px, 1.3vw, 18px); padding-left: 30px; margin-top: -12px; color: #59636a; }\n.prototype-wrap { text-align: center; padding: 4px 0 48px; }\n.prototype { display: inline-flex; align-items: center; justify-content: center; min-width: 270px; padding: 16px 34px; border-radius: 9px; background: var(--yellow); color: var(--deep); text-decoration: none; text-transform: uppercase; font-size: 15px; font-weight: 800; transition: transform .2s, filter .2s; }\n.prototype:hover { transform: translateY(-3px); filter: brightness(.97); }\n.footer {\n  min-height: 150px;\n  background: #fff;\n  color: #85898d;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  padding: 30px 20px;\n  border-top: 1px solid #f0f1f2;\n}\n.footer > small { display: block; text-align: center; color: #85898d; font-size: 15px; letter-spacing: .01em; margin: 0; }\n@media (max-width: 760px) {\n  .screen-highlights { grid-template-columns: repeat(2, 1fr); gap: 12px;  }\n  .site-header { min-height: 52px; padding: 8px 16px; }\n  .back-link { font-size: 12px; gap: 6px; }\n  .back-arrow { font-size: 18px; }\n  .lang-button { padding: 5px 10px; font-size: 11px; }\n  .case-hero-inner { width: calc(100% - 36px); min-height: 145px; padding: 23px 0; gap: 12px; }\n  .case-kicker { font-size: 9px; }\n  .case-hero h1 { font-size: 34px; }\n  .case-hero p { font-size: 14px; max-width: 360px; }\n  .app-mark { width: 90px; flex-basis: 90px; }\n  .page { width: calc(100% - 28px); margin-top: 22px; }\n  .intro-grid { grid-template-columns: 1fr; gap: 15px; }\n  .intro-grid .panel { min-height: 0; }\n  .about { grid-template-columns: 1fr; gap: 12px; }\n  .about h2 { text-align: left; border-right: 0; border-bottom: 1px solid var(--line); padding: 0 0 10px; }\n  .panel { padding: 22px 18px; margin-bottom: 18px; border-radius: 10px; }\n  .panel p { font-size: 15px; line-height: 1.55; margin-bottom: 17px; }\n  .process-grid { grid-template-columns: repeat(2, 1fr); row-gap: 26px; }\n  .process-grid h3 { margin-bottom: 8px; }\n  .process-icon { margin-bottom: 7px; }\n  .disclaimer { margin: 24px 8px 30px; font-size: 13px; gap: 14px; }\n  .system-columns, .system-bottom { grid-template-columns: 1fr; gap: 24px; }\n  .type-sample { border-left: 0; border-top: 1px dashed #c6ccd0; padding: 22px 0 0; }\n  .palette { grid-template-rows: repeat(2, 58px); }\n  .prototype { min-width: 0; width: min(290px, 100%); }\n  .footer { min-height: 110px; padding: 24px 16px; }\n  .footer > small { font-size: 12px; }\n}\n@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } *, *::before, *::after { transition-duration: .01ms !important; } }\n\n/* Tipografia exclusiva dos cards de destaque */\n.features .screen-highlights .highlight-card p {\n  font-family: "Noto Sans", Arial, sans-serif;\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 1.35;\n  color: #555B60;\n  margin: 0;\n}\n';
const schema=[['identity','Identificação','Título, categoria e apresentação'],['about','Sobre','Contexto do projeto'],['client','Cliente','Identificação e logo do cliente'],['challenge','Desafio','Problema e contexto'],['role','Meu papel','Responsabilidades e atuação'],['process','Processo de design','Etapas do processo'],['disclaimer','Aviso do projeto','Créditos e observações'],['system','Design System','Descrição e imagem'],['features','Key Features','Funcionalidades e telas'],['prototype','Protótipo','Link externo']];
const blankText={pt:'',en:''};
function makeProject(name='Novo projeto'){const sections={};schema.forEach(([id])=>sections[id]={title:{...blankText},text:{...blankText},image:'',alt:{...blankText},items:[]});sections.identity.title={pt:name,en:name};sections.identity.category={pt:'PROJETO • UX/UI DESIGN',en:'PROJECT • UX/UI DESIGN'};sections.identity.text={pt:'',en:''};sections.about.title={pt:'Sobre',en:'About'};sections.client.title={pt:'Cliente',en:'Client'};sections.challenge.title={pt:'Desafio',en:'Challenge'};sections.role.title={pt:'Meu papel',en:'My role'};sections.process.title={pt:'Processo de design',en:'Design process'};sections.disclaimer.title={pt:'',en:''};sections.system.title={pt:'Design System',en:'Design System'};sections.features.title={pt:'Key Features',en:'Key Features'};sections.prototype.title={pt:'Protótipo',en:'Prototype'};return{id:crypto.randomUUID(),name,status:'draft',updated:new Date().toISOString(),sections};}
function seed(){let p=makeProject('Insumos');const s=p.sections;s.identity.category={pt:'PROJETO • UX/UI DESIGN',en:'PROJECT • UX/UI DESIGN'};s.identity.text={pt:'Centralização e padronização de dados para projetos de Engenharia Submarina.',en:'Centralizing and standardizing data for Subsea Engineering projects.'};s.about.text.pt='A aplicação é uma solução corporativa desenvolvida no contexto SaaS para a indústria de óleo e gás, atuando como um barramento único de entrada de dados para projetos de Engenharia Submarina.';s.about.text.en='This corporate SaaS application was developed for the oil and gas industry, serving as a single data-entry gateway for Subsea Engineering projects.';s.challenge.text.pt='Transformar um fluxo altamente técnico e complexo em uma experiência digital clara, eficiente e intuitiva.';s.challenge.text.en='Turning a highly technical and complex workflow into a clear, efficient and intuitive digital experience.';s.role.text.pt='Atuei como UI/UX Designer, traduzindo requisitos técnicos e regras de negócio em uma interface clara, funcional e centrada no usuário.';s.role.text.en='I worked as a UI/UX Designer, translating technical requirements and business rules into a clear, functional and user-centered interface.';s.process.items=[{title:{pt:'Descoberta',en:'Discovery'},text:{pt:'User Research\nEntrevistas',en:'User research\nInterviews'}},{title:{pt:'Definição',en:'Definition'},text:{pt:'Declaração do problema\nPrincipais dores',en:'Problem statement\nMain pain points'}},{title:{pt:'Ideação',en:'Ideation'},text:{pt:'Fluxos de usuário\nArquitetura',en:'User flows\nInformation architecture'}},{title:{pt:'Design',en:'Design'},text:{pt:'UI Design\nProtótipos',en:'UI design\nPrototypes'}},{title:{pt:'Testes',en:'Testing'},text:{pt:'Coleta de feedback\nMelhorias',en:'Feedback\nImprovements'}},{title:{pt:'Entrega',en:'Delivery'},text:{pt:'Handoff\nDocumentação',en:'Handoff\nDocumentation'}}];s.system.text.pt='O design system utilizado neste projeto não foi desenvolvido por mim, porém atuei diretamente no consumo e aplicação dele na criação das telas.';s.system.text.en='The design system used in this project was not created by me; however, I worked directly with it when designing the application screens.';s.features.text.pt='A aplicação foi projetada para viabilizar a entrada, organização e governança de dados técnicos ao longo do ciclo de vida dos projetos.';s.features.text.en='The application was designed to support the submission, organization and governance of technical data throughout the project lifecycle.';s.features.items=[{title:{pt:'Visão consolidada dos projetos',en:'Consolidated project overview'},text:{pt:'Cards expansíveis e indicadores de progresso.',en:'Expandable cards and progress indicators.'},image:''}];s.prototype.text={pt:'https://www.figma.com/',en:'https://www.figma.com/'};return p;}
function projects(){try{return JSON.parse(localStorage.getItem(STORE))||[seed()]}catch{return[seed()]}}let data=projects();data.forEach(p=>{p.sections=p.sections||{};if(!p.sections.client)p.sections.client={title:{pt:'Cliente',en:'Client'},text:{pt:'',en:''},image:'',alt:{pt:'',en:''},items:[]};(p.sections?.features?.items||[]).forEach(it=>{it.highlights=it.highlights||[]});const identity=p.sections?.identity;if(identity&&!identity.category){const raw=identity.text||{pt:'',en:''};identity.category={pt:(raw.pt||'').split('\n')[0]||'PROJETO • UX/UI DESIGN',en:(raw.en||'').split('\n')[0]||'PROJECT • UX/UI DESIGN'};identity.text={pt:(raw.pt||'').split('\n').slice(1).join('\n'),en:(raw.en||'').split('\n').slice(1).join('\n')};}syncProjectName(p);});if(!localStorage.getItem(STORE))persist();else persist();function persist(){localStorage.setItem(STORE,JSON.stringify(data));$('#saveState').textContent='● Salvo localmente';}
function toast(t){let el=$('#toast');el.textContent=t;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2300)}function current(){return data.find(p=>p.id===currentId)}
// Autenticação inicial desabilitada temporariamente.
if($('#loginForm')) $('#loginForm').addEventListener('submit',e=>e.preventDefault());
function switchView(v){$$('.view').forEach(x=>x.classList.add('hidden'));$('#'+v+'View').classList.remove('hidden');$$('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===v));$('#pageTitle').textContent=({projects:'Meus projetos',editor:'Editor de conteúdo',preview:'Pré-visualização'})[v];if(v==='projects'){refreshProjects();renderProjects()}if(v==='preview')renderPreview();}
$$('.nav-item').forEach(b=>b.onclick=()=>switchView(b.dataset.view));$('#newProject').onclick=()=>{let p=makeProject();data.unshift(p);currentId=p.id;persist();openEditor();};
function refreshProjects(){try{const latest=JSON.parse(localStorage.getItem(STORE));if(Array.isArray(latest))data=latest;}catch(error){console.warn('Não foi possível atualizar a lista de projetos.',error)}}
function renderProjects(){ $('#totalProjects').textContent=data.length;$('#publishedProjects').textContent=data.filter(p=>p.status==='published').length;$('#draftProjects').textContent=data.filter(p=>p.status!=='published').length;$('#projectList').innerHTML=data.map(p=>`<article class="project-card"><div class="project-cover">${esc(p.name.slice(0,2).toUpperCase())}</div><div style="display:flex;justify-content:space-between;gap:8px"><h4>${esc(p.name)}</h4><span class="status ${p.status==='published'?'published':''}">${p.status==='published'?'Publicado':'Rascunho'}</span></div><div class="project-meta">Atualizado em ${new Date(p.updated).toLocaleDateString('pt-BR')}</div><div class="card-actions"><button class="secondary" data-edit="${p.id}">Editar</button><button class="secondary" data-duplicate="${p.id}">Duplicar</button><button class="danger" data-delete="${p.id}">×</button></div></article>`).join('');$$('[data-edit]').forEach(b=>b.onclick=()=>{currentId=b.dataset.edit;openEditor()});$$('[data-duplicate]').forEach(b=>b.onclick=()=>{let cp=JSON.parse(JSON.stringify(data.find(p=>p.id===b.dataset.duplicate)));cp.id=crypto.randomUUID();cp.name+=' (cópia)';cp.status='draft';data.unshift(cp);persist();renderProjects();toast('Projeto duplicado.')});$$('[data-delete]').forEach(b=>b.onclick=()=>{if(confirm('Excluir este projeto do armazenamento local?')){data=data.filter(p=>p.id!==b.dataset.delete);persist();renderProjects()}})}
function esc(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function openEditor(){switchView('editor');$('#editorProjectTitle').textContent=current().name;renderNav();renderFields()}
function renderNav(){$('#sectionNav').innerHTML=schema.map(([id,label])=>`<button data-section="${id}" class="${activeSection===id?'active':''}">${label}</button>`).join('');$$('[data-section]').forEach(b=>b.onclick=()=>{activeSection=b.dataset.section;renderNav();renderFields()})}
function field(label,key,placeholder='',multi=false){let val=current().sections[activeSection][key]?.[language]||'';return `<div class="field"><label>${label}</label>${multi?`<textarea data-key="${key}" data-lang="${language}" placeholder="${placeholder}">${esc(val)}</textarea>`:`<input data-key="${key}" data-lang="${language}" value="${esc(val)}" placeholder="${placeholder}">`}</div>`}
function renderFields(){
  let sec=current().sections[activeSection];
  let html='';
  if(activeSection==='identity'){
    html+=field('Nome do projeto','title','Ex.: Insumos');
    html+=field('Categoria','category','Ex.: PROJETO • UX/UI DESIGN');
    html+=field('Subtítulo','text','Escreva uma breve apresentação do projeto.',true);
    html+=`<div class="field"><label>Imagem de capa (opcional)</label><input type="file" id="sectionImage" accept="image/*">${sec.image?`<img class="image-preview" src="${sec.image}">`:''}</div>`;
  }else if(activeSection==='disclaimer'){
    html+=`<div class="field"><label>Logo do aviso</label><input type="file" id="disclaimerLogo" accept="image/*">${sec.logo?`<div class="logo-preview-wrap"><img class="logo-preview" src="${sec.logo}" alt="Logo do aviso"><button type="button" class="danger" id="removeDisclaimerLogo">Remover logo</button></div>`:''}<small>O logo será exibido à esquerda do texto na página pública.</small></div>`;
    html+=field('Conteúdo do aviso','text','Escreva o texto do aviso. Ele terá tradução independente para inglês.',true);
  }else if(activeSection==='process'||activeSection==='features'){
    html+=field('Título da seção','title');
    html+=field('Texto introdutório','text','Escreva o conteúdo...',true);
    html+=`<div class="section-heading"><h3>${activeSection==='process'?'Etapas do processo':'Blocos de conteúdo'}</h3><button class="add-button" id="addItem">＋ Adicionar ${activeSection==='process'?'etapa':'bloco de conteúdo'}</button></div>`;
    html+=(sec.items||[]).map((it,i)=>{
      it.highlights=it.highlights||[];
      let block=`<div class="feature-item">
        <div class="feature-item-head"><b>${activeSection==='features'?'Bloco de conteúdo':'Etapa'} ${i+1}</b><button class="danger" data-remove="${i}">Remover</button></div>
        <div class="field"><label>Título (${language.toUpperCase()})</label><input data-item="${i}" data-prop="title" data-lang="${language}" value="${esc(it.title?.[language]||'')}"></div>
        <div class="field"><label>Descrição (${language.toUpperCase()})</label><textarea data-item="${i}" data-prop="text" data-lang="${language}">${esc(it.text?.[language]||'')}</textarea></div>`;
      if(activeSection==='process'){
        block+=`<div class="field"><label>Ícone da etapa (opcional)</label><input type="file" data-process-icon="${i}" accept="image/*">${it.icon?`<img class="image-preview" src="${it.icon}">`:''}</div>`;
      }
      if(activeSection==='features'){
        block+=`<div class="field"><label>Imagem do bloco</label><input type="file" data-item-image="${i}" accept="image/*">${it.image?`<img class="image-preview" src="${it.image}">`:''}</div>
        <div class="highlights-editor">
          <div class="section-heading"><h4>Highlights deste bloco</h4><button class="add-button" data-add-highlight="${i}">＋ Adicionar highlight</button></div>
          <p class="help-text">Adicione os pequenos cards de destaque relacionados a esta tela ou funcionalidade. Cada highlight tem sua própria tradução.</p>`;
        if(!it.highlights.length) block+=`<p class="empty-hint">Nenhum highlight adicionado ainda.</p>`;
        block+=it.highlights.map((h,j)=>`<div class="highlight-edit-row">
          <div class="feature-item-head"><b>Highlight ${j+1}</b><button class="danger" data-remove-highlight="${i}:${j}">Remover</button></div>
          <div class="field"><label>Texto do highlight (${language.toUpperCase()})</label><input data-highlight="${i}:${j}" data-lang="${language}" value="${esc(h?.[language]||'')}" placeholder="Ex.: Visão consolidada dos projetos"></div>
        </div>`).join('');
        block+=`</div>`;
      }
      block+=`</div>`;
      return block;
    }).join('');
  }else if(activeSection==='prototype'){
    html+=field('Título do botão','title');
    html+=field('URL do protótipo','text','https://...');
  }else{
    html+=field('Título da seção','title');
    html+=field('Conteúdo','text','Escreva um ou mais parágrafos...',true);
    html+=`<div class="field"><label>Imagem da seção (opcional)</label><input type="file" id="sectionImage" accept="image/*">${sec.image?`<img class="image-preview" src="${sec.image}">`:''}</div><div class="field"><label>Texto alternativo da imagem</label><input data-key="alt" data-lang="${language}" value="${esc(sec.alt?.[language]||'')}"></div>`;
  }
  $('#fields').innerHTML=html;
  $$('[data-key]').forEach(el=>el.oninput=()=>{sec[el.dataset.key][el.dataset.lang]=el.value;if(activeSection==='identity'&&el.dataset.key==='title'){syncProjectName(current());$('#editorProjectTitle').textContent=current().name;}touch()});
  $$('[data-item]').forEach(el=>el.oninput=()=>{let it=sec.items[+el.dataset.item];it[el.dataset.prop][el.dataset.lang]=el.value;touch()});
  $$('[data-highlight]').forEach(el=>el.oninput=()=>{
    let [i,j]=el.dataset.highlight.split(':').map(Number);
    sec.items[i].highlights=sec.items[i].highlights||[];
    sec.items[i].highlights[j]=sec.items[i].highlights[j]||{...blankText};
    sec.items[i].highlights[j][el.dataset.lang]=el.value;
    touch();
  });
  $$('[data-remove]').forEach(b=>b.onclick=()=>{sec.items.splice(+b.dataset.remove,1);renderFields();touch()});
  $$('[data-add-highlight]').forEach(b=>b.onclick=()=>{
    let it=sec.items[+b.dataset.addHighlight];
    it.highlights=it.highlights||[];
    it.highlights.push({...blankText});
    renderFields();touch();
  });
  $$('[data-remove-highlight]').forEach(b=>b.onclick=()=>{
    let [i,j]=b.dataset.removeHighlight.split(':').map(Number);
    sec.items[i].highlights.splice(j,1);
    renderFields();touch();
  });
  $('#addItem')?.addEventListener('click',()=>{
    sec.items.push({title:{...blankText},text:{...blankText},image:'',icon:'',highlights:[]});
    renderFields();touch();
  });
  $('#sectionImage')?.addEventListener('change',e=>readImage(e.target.files[0],v=>{sec.image=v;renderFields();touch()}));
  $('#disclaimerLogo')?.addEventListener('change',e=>readImage(e.target.files[0],v=>{sec.logo=v;renderFields();touch()}));
  $('#removeDisclaimerLogo')?.addEventListener('click',()=>{sec.logo='';renderFields();touch()});
  $$('[data-item-image]').forEach(el=>el.onchange=()=>readImage(el.files[0],v=>{sec.items[+el.dataset.itemImage].image=v;renderFields();touch()}));
  $$('[data-process-icon]').forEach(el=>el.onchange=()=>readImage(el.files[0],v=>{sec.items[+el.dataset.processIcon].icon=v;renderFields();touch()}));
}
function syncProjectName(project){if(!project?.sections?.identity?.title)return;const names=project.sections.identity.title;const primary=(names.pt||'').trim();const secondary=(names.en||'').trim();project.name=primary||secondary||'Novo projeto';}
function readImage(file,cb){if(!file)return;if(file.size>5*1024*1024){alert('Use imagens de até 5 MB.');return}let r=new FileReader();r.onload=()=>cb(r.result);r.readAsDataURL(file)}function touch(){const project=current();if(!project)return;syncProjectName(project);project.updated=new Date().toISOString();$('#saveState').textContent='● Alterações salvas localmente';persist()}
$$('[data-lang]').forEach(b=>b.onclick=()=>{language=b.dataset.lang;$$('[data-lang]').forEach(x=>x.classList.toggle('selected',x===b));renderFields()});$$('[data-preview-lang]').forEach(b=>b.onclick=()=>{previewLanguage=b.dataset.previewLang;$$('[data-preview-lang]').forEach(x=>x.classList.toggle('selected',x===b));renderPreview()});$('#saveDraft').onclick=()=>{touch();refreshProjects();toast('Rascunho salvo neste navegador.')};$('#previewTop').onclick=()=>{if(!currentId)currentId=data[0]?.id;switchView('preview')};$('#previewTop').onclick=()=>{if(!currentId)currentId=data[0]?.id;switchView('preview')};
function renderPreview(){
  const p=current();
  const canvas=$('#previewCanvas');
  if(!p){canvas.innerHTML='<p>Selecione um projeto para visualizar.</p>';return;}
  // A prévia usa o mesmo HTML e o mesmo CSS do arquivo exportado, isolados em um iframe.
  // Assim, o painel não aplica seus estilos administrativos sobre o layout do portfólio.
  const frame=document.createElement('iframe');
  frame.title='Pré-visualização do projeto';
  frame.setAttribute('loading','eager');
  frame.style.cssText='display:block;width:100%;height:1100px;min-height:75vh;border:0;background:#f5f6f7;border-radius:10px;';
  canvas.innerHTML='';
  canvas.appendChild(frame);
  let html=buildPublicHtml(p)
    .replace('<link rel="stylesheet" href="project.css">',`<style>${TEMPLATE_CSS}</style>`)
    .replace("let initial='pt';try{initial=localStorage.getItem('portfolio-language')||'pt'}catch(e){}setLanguage(initial);",`let initial='${previewLanguage}';setLanguage(initial);`);
  frame.srcdoc=html;
  frame.addEventListener('load',()=>{
    const resize=()=>{
      try{
        const doc=frame.contentDocument;
        if(doc?.documentElement) frame.style.height=Math.max(900,doc.documentElement.scrollHeight+24)+'px';
      }catch(e){}
    };
    resize();
    try{frame.contentDocument.querySelectorAll('img').forEach(img=>img.addEventListener('load',resize));}catch(e){}
  },{once:true});
}
function dataUrlBlob(dataUrl){let [meta,b64]=dataUrl.split(',');let mime=meta.match(/:(.*?);/)[1];let bin=atob(b64),arr=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)arr[i]=bin.charCodeAt(i);return new Blob([arr],{type:mime})}
async function exportZip(){
  if(!window.JSZip){alert('Não foi possível carregar o gerador de ZIP. Verifique sua conexão.');return}
  let p=current();if(!p){toast('Abra um projeto antes de exportar.');return}
  syncProjectName(p);
  let zip=new JSZip(),assets=zip.folder('assets'),copy=JSON.parse(JSON.stringify(p)),count=0;
  function extract(obj){
    if(typeof obj==='string'&&obj.startsWith('data:image/')){
      let ext=obj.substring(0,obj.indexOf(';')).split('/')[1].replace('jpeg','jpg');
      let name=`image-${++count}.${ext}`;assets.file(name,dataUrlBlob(obj));return `assets/${name}`;
    }
    if(Array.isArray(obj))return obj.map(extract);
    if(obj&&typeof obj==='object'){let out={};for(let k in obj)out[k]=extract(obj[k]);return out;}
    return obj;
  }
  copy=extract(copy);
  zip.file('index.html',buildPublicHtml(copy));
  zip.file('project.css',TEMPLATE_CSS);
  zip.file('project.json',JSON.stringify(copy,null,2));
  zip.file('LEIA-ME.txt',`CASE: ${p.name}\n\nArquivos exportados no formato do template do portfólio:\n- index.html: página do case.\n- project.css: estilos originais do template.\n- assets/: imagens enviadas no editor.\n- project.json: cópia dos dados e traduções.\n\nPublique os arquivos index.html e project.css e a pasta assets juntos na pasta do projeto no GitHub Pages. A página possui alternância PT/EN.\n`);
  let blob=await zip.generateAsync({type:'blob'}),url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download=(p.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'case')+'.zip';a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);toast('ZIP compatível com o template gerado.');
}
function buildPublicHtml(p){
  const j=JSON.stringify(p).replace(/</g,'\\u003c');
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${esc(p.name)} — Projeto de UX/UI Design.">
  <title>${esc(p.name)} • UX/UI Designer</title>
  <link rel="stylesheet" href="project.css">
</head>
<body>
  <header class="site-header">
    <a class="back-link" href="../../" aria-label="Voltar ao portfólio"><span class="back-arrow" aria-hidden="true">←</span><span data-pt="Voltar ao portfólio" data-en="Back to portfolio">Voltar ao portfólio</span></a>
    <nav class="language" aria-label="Idioma"><button class="lang-button active" type="button" data-lang="pt" aria-pressed="true">PT</button><button class="lang-button" type="button" data-lang="en" aria-pressed="false">EN</button></nav>
  </header>
  <section class="case-hero"><div class="case-hero-inner"><div class="case-copy">
    <div class="case-kicker" data-pt="${attr(p.sections.identity.category?.pt||'PROJETO • UX/UI DESIGN')}" data-en="${attr(p.sections.identity.category?.en||'PROJECT • UX/UI DESIGN')}">${esc(p.sections.identity.category?.pt||'PROJETO • UX/UI DESIGN')}</div>
    <h1><span data-pt="Case:" data-en="Case:">Case:</span> <strong data-pt="${attr(p.sections.identity.title?.pt||p.name)}" data-en="${attr(p.sections.identity.title?.en||p.name)}">${esc(p.sections.identity.title?.pt||p.name)}</strong></h1>
    <p data-pt="${attr(p.sections.identity.text?.pt||'')}" data-en="${attr(p.sections.identity.text?.en||'')}">${esc(p.sections.identity.text?.pt||'')}</p>
  </div><div class="app-mark" aria-label="Ilustração do projeto">${p.sections.identity.image?`<img src="${attr(p.sections.identity.image)}" alt="" style="max-width:100%;max-height:150px;object-fit:contain">`:`<svg viewBox="0 0 180 150" role="img" aria-hidden="true"><rect x="18" y="28" width="116" height="91" rx="10" fill="none" stroke="currentColor" stroke-width="5"/><path d="M18 49h116" stroke="currentColor" stroke-width="5"/><circle cx="31" cy="39" r="3" fill="currentColor"/><circle cx="43" cy="39" r="3" fill="currentColor"/><circle cx="55" cy="39" r="3" fill="currentColor"/><path d="M39 68h65M39 82h54" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><ellipse cx="133" cy="91" rx="22" ry="9" fill="#f5cf43" stroke="currentColor" stroke-width="4"/><path d="M111 91v33c0 5 10 10 22 10s22-5 22-10V91M111 107c0 5 10 10 22 10s22-5 22-10" fill="#f5cf43" stroke="currentColor" stroke-width="4"/><path d="M145 15l13-13M157 29h17M137 4v-9" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>`}</div></div></section>
  <main class="page">
    ${renderAbout(p.sections.about,p.sections.client)}
    ${renderPanel(p.sections.challenge,'Desafio','Challenge')}
    ${renderPanel(p.sections.role,'Meu papel','My role')}
    ${renderProcess(p.sections.process)}
    ${renderDisclaimer(p.sections.disclaimer)}
    ${renderSystem(p.sections.system)}
    ${renderFeatures(p.sections.features)}
    ${renderPrototype(p.sections.prototype)}
  </main>
  <footer class="footer"><small>© 2026 • Sarah Castro Nogueira • UX/UI Designer</small></footer>
  <script>
    const langButtons=document.querySelectorAll('.lang-button');
    function setLanguage(lang){document.documentElement.lang=lang==='pt'?'pt-BR':'en';document.querySelectorAll('[data-pt]').forEach(el=>{const value=el.dataset[lang];if(value!==undefined)el.textContent=value});document.querySelectorAll('[data-alt-pt]').forEach(el=>{el.alt=el.dataset['alt'+(lang==='pt'?'Pt':'En')]||''});langButtons.forEach(btn=>{const active=btn.dataset.lang===lang;btn.classList.toggle('active',active);btn.setAttribute('aria-pressed',String(active))});try{localStorage.setItem('portfolio-language',lang)}catch(e){}}
    langButtons.forEach(btn=>btn.addEventListener('click',()=>setLanguage(btn.dataset.lang)));
    let initial='pt';try{initial=localStorage.getItem('portfolio-language')||'pt'}catch(e){}setLanguage(initial);
  </script>
</body>
</html>`;
}
function attr(value=''){return String(value).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'&#10;')}
function renderAbout(x,client){if(!hasContent(x)&&!hasContent(client))return '';const about=x&&hasContent(x)?`<article class="panel about"><h2 data-pt="${attr(x.title?.pt||'Sobre')}" data-en="${attr(x.title?.en||'About')}">${esc(x.title?.pt||'Sobre')}</h2><div>${paragraphs(x.text)}</div></article>`:'';const clientCard=client&&hasContent(client)?`<aside class="panel client"><h2 data-pt="${attr(client.title?.pt||'Cliente')}" data-en="${attr(client.title?.en||'Client')}">${esc(client.title?.pt||'Cliente')}</h2>${client.image?`<img src="${attr(client.image)}" alt="${attr(client.alt?.pt||'Logo do cliente')}" width="100" height="100" data-alt-pt="${attr(client.alt?.pt||'Logo do cliente')}" data-alt-en="${attr(client.alt?.en||'Client logo')}">`:''}${paragraphs(client.text)}</aside>`:'';return `<section class="intro-grid" style="grid-template-columns:${about&&clientCard?'minmax(0, 2.45fr) minmax(220px, .9fr)':'1fr'}">${about}${clientCard}</section>`}
function renderPanel(x,pt,en){if(!hasContent(x))return '';return `<section class="panel prose"><h2 data-pt="${attr(x.title?.pt||pt)}" data-en="${attr(x.title?.en||en)}">${esc(x.title?.pt||pt)}</h2>${paragraphs(x.text)}${x.image?`<figure class="feature-visual"><img src="${attr(x.image)}" alt="${attr(x.alt?.pt||'')}" data-alt-pt="${attr(x.alt?.pt||'')}" data-alt-en="${attr(x.alt?.en||'')}"></figure>`:''}</section>`}
function renderProcess(x){if(!hasContent(x))return '';return `<section class="panel process"><h2 data-pt="${attr(x.title?.pt||'Processo de design')}" data-en="${attr(x.title?.en||'Design process')}">${esc(x.title?.pt||'Processo de design')}</h2><div class="process-grid">${(x.items||[]).map(it=>`<article>${it.icon?`<img src="${attr(it.icon)}" alt="" width="40" height="40" style="display:block;object-fit:contain;margin:0 auto 17px">`:`<span class="process-icon" aria-hidden="true">✳</span>`}<h3 data-pt="${attr(it.title?.pt||'')}" data-en="${attr(it.title?.en||'')}">${esc(it.title?.pt||'')}</h3><p style="white-space:pre-line" data-pt="${attr(it.text?.pt||'')}" data-en="${attr(it.text?.en||'')}">${esc(it.text?.pt||'')}</p></article>`).join('')}</div></section>`}
function renderDisclaimer(x){if(!x||(!x.logo&&!x.text?.pt&&!x.text?.en))return '';return `<p class="disclaimer">${x.logo?`<img src="${attr(x.logo)}" alt="Logo" width="50" height="60">`:''}<span data-pt="${attr(x.text?.pt||'')}" data-en="${attr(x.text?.en||'')}">${esc(x.text?.pt||'')}</span></p>`}
function renderSystem(x){if(!hasContent(x))return '';return `<section class="panel prose design-system"><h2 data-pt="${attr(x.title?.pt||'Design System')}" data-en="${attr(x.title?.en||'Design System')}">${esc(x.title?.pt||'Design System')}</h2>${paragraphs(x.text)}${x.image?`<figure class="feature-visual"><img src="${attr(x.image)}" alt="${attr(x.alt?.pt||'')}" ></figure>`:''}</section>`}
function renderFeatures(x){if(!hasContent(x))return '';return `<section class="panel prose features"><h2 data-pt="${attr(x.title?.pt||'Key Features')}" data-en="${attr(x.title?.en||'Key Features')}">${esc(x.title?.pt||'Key Features')}</h2>${paragraphs(x.text)}${(x.items||[]).map(it=>`${it.image?`<figure class="feature-visual"><img src="${attr(it.image)}" alt="${attr(it.alt?.pt||'')}"></figure>`:''}${it.highlights?.length?`<div class="screen-highlights">${it.highlights.filter(h=>h?.pt||h?.en).map(h=>`<div class="highlight-card"><span class="highlight-icon">✳</span><p data-pt="${attr(h.pt||'')}" data-en="${attr(h.en||'')}">${esc(h.pt||'')}</p></div>`).join('')}</div>`:''}${it.title?.pt||it.title?.en?`<h3 data-pt="${attr(it.title?.pt||'')}" data-en="${attr(it.title?.en||'')}">${esc(it.title?.pt||'')}</h3>`:''}${paragraphs(it.text)}`).join('')}</section>`}
function renderPrototype(x){let url=x?.text?.pt||x?.text?.en||'';if(!url)return '';let labelPt=x.title?.pt||'Protótipo',labelEn=x.title?.en||'Prototype';return `<div class="prototype-wrap"><a class="prototype" href="${attr(url)}" target="_blank" rel="noopener" data-pt="${attr(labelPt)}" data-en="${attr(labelEn)}">${esc(labelPt)}</a></div>`}
function paragraphs(t){let pt=String(t?.pt||''),en=String(t?.en||'');if(!pt&&!en)return '';let a=pt.split(/\n\s*\n/),b=en.split(/\n\s*\n/),n=Math.max(a.length,b.length);return Array.from({length:n},(_,i)=>`<p data-pt="${attr(a[i]||'')}" data-en="${attr(b[i]||'')}">${esc(a[i]||'')}</p>`).join('')}
function hasContent(x){return !!(x&&(x.text?.pt||x.text?.en||x.image||(x.items||[]).length))}
$('#exportTop').onclick=exportZip;$('#exportEditor').onclick=exportZip;$('#previewTop').onclick=()=>{if(!currentId)currentId=data[0]?.id;switchView('preview')};
// Inicializa a listagem sem exigir autenticação.
if(!currentId&&data.length) currentId=data[0].id;
renderProjects();

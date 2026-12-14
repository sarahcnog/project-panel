from pathlib import Path
p=Path('/mnt/data/palette-work/app.js')
s=p.read_text()
s=s.replace("['logo','Logo','Imagem e blocos explicativos'],['features'", "['logo','Logo','Imagem e blocos explicativos'],['palette','Paleta de cores','Imagem e blocos descritivos da paleta'],['features'")
s=s.replace("sections.logo.items=[];sections.features.title", "sections.logo.items=[];sections.palette.title={pt:'Paleta de cores',en:'Color palette'};sections.palette.text={...blankText};sections.palette.image='';sections.palette.items=[];sections.features.title")
# normalization after logo block
needle="""const logo=p.sections.logo;
if(logo){
  logo.title={pt:'Logo',en:'Logo',...(logo.title||{})};
  logo.text={...blankText,...(logo.text||{})};
  logo.image=typeof logo.image==='string'?logo.image:'';
  logo.items=Array.isArray(logo.items)?logo.items:[];
  logo.items=logo.items.map(item=>({
    ...item,
    title:{...blankText,...(item?.title||{})},
    text:{...blankText,...(item?.text||{})}
  }));
}
"""
add=needle+"""const palette=p.sections.palette;
if(palette){
  palette.title={pt:'Paleta de cores',en:'Color palette',...(palette.title||{})};
  palette.text={...blankText,...(palette.text||{})};
  palette.image=typeof palette.image==='string'?palette.image:'';
  palette.items=Array.isArray(palette.items)?palette.items:[];
  palette.items=palette.items.map(item=>({...item,title:{...blankText,...(item?.title||{})},text:{...blankText,...(item?.text||{})}}));
}
"""
if needle not in s: raise SystemExit('normalize needle missing')
s=s.replace(needle,add)
# editor branch: palette shares logo editor but different labels
s=s.replace("}else if(activeSection==='logo'){\n    html+=field('Título da seção','title');\n    html+=field('Texto introdutório (opcional)','text','Apresente o conceito do logo...',true);\n    html+=`<div class=\"field\"><label>Imagem do logo / composição", "}else if(activeSection==='logo'||activeSection==='palette'){\n    const isPalette=activeSection==='palette';\n    html+=field('Título da seção','title');\n    html+=field('Texto introdutório (opcional)','text',isPalette?'Apresente a paleta de cores...':'Apresente o conceito do logo...',true);\n    html+=`<div class=\"field\"><label>${isPalette?'Imagem da paleta de cores':'Imagem do logo / composição'}")
s=s.replace('alt="Imagem da seção Logo"><button type="button" class="image-remove icon-button" id="removeSectionImage"', 'alt="Imagem da seção"><button type="button" class="image-remove icon-button" id="removeSectionImage"')
s=s.replace('<small>Blocos de conteúdo</h3>', '<small>Blocos de conteúdo</h3>')
# public insertion
s=s.replace("${p.sections.logo?.enabled!==false?renderLogoSection(p.sections.logo):''}\n    ${p.sections.features", "${p.sections.logo?.enabled!==false?renderLogoSection(p.sections.logo):''}\n    ${p.sections.palette?.enabled!==false?renderPaletteSection(p.sections.palette):''}\n    ${p.sections.features")
# renderer after logo renderer
needle2="""function renderLogoSection(x){
  if(!x||(!x.image&&!x.text?.pt&&!x.text?.en&&!(x.items||[]).some(i=>i.title?.pt||i.title?.en||i.text?.pt||i.text?.en)))return '';
  const titlePt=x.title?.pt||'Logo',titleEn=x.title?.en||'Logo',items=x.items||[];
  return `<section class=\"logo-guidelines panel\"><h2 class=\"logo-guidelines-title\" data-pt=\"${attr(titlePt)}\" data-en=\"${attr(titleEn)}\">${esc(titlePt)}</h2><div class=\"logo-guidelines-layout\">${x.image?`<div class=\"logo-guidelines-visual\"><img src=\"${attr(x.image)}\" alt=\"${attr(titlePt)}\"></div>`:''}<div class=\"logo-guidelines-content\">${paragraphs(x.text)}${items.map(item=>`<article class=\"logo-guideline-item\">${item.title?.pt||item.title?.en?`<h3 data-pt=\"${attr(item.title.pt||'')}\" data-en=\"${attr(item.title.en||'')}\">${esc(item.title.pt||'')}</h3>`:''}${paragraphs(item.text)}</article>`).join('')}</div></div></section>`;
}
"""
if needle2 not in s:
    # inspect renderer end and append after function by marker
    marker='function renderLogoSection(x){'
    idx=s.find(marker)
    if idx<0: raise SystemExit('renderer missing')
    end=s.find('\n}',idx)+2
    needle2=s[idx:end]
renderer=needle2.replace('function renderLogoSection(x)', 'function renderPaletteSection(x)').replace("'Logo'", "'Paleta de cores'").replace("'Logo'", "'Color palette'").replace('logo-guidelines','palette-guidelines').replace('logo-guidelines-title','palette-guidelines-title').replace('logo-guidelines-layout','palette-guidelines-layout').replace('logo-guidelines-visual','palette-guidelines-visual').replace('logo-guidelines-content','palette-guidelines-content').replace('logo-guideline-item','palette-guideline-item')
s=s.replace(needle2,needle2+'\n'+renderer)
p.write_text(s)

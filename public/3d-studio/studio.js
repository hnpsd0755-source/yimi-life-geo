import {start} from './model.js';
const $=s=>document.querySelector(s);
// YM401 reference finishes applied to the Chic YM403 preview.
const lensWhite='#f2f5fb';
const palettes=[
  ['Pink','#ce8dc6'],
  ['Navy','#151b59'],
  ['Slate Gray','#717c7f'],
  ['Orange','#db510d']
].map(([name,housing])=>[name,housing,'#f0f1f7',lensWhite,lensWhite]);
// Approximate the catalog photos for preview only. Do not quote these hex values as customer requests.
const styles=[
  {name:'Chic',model:'YM403',file:'chic.glb',ink:'#555963',standard:['#68696e','#e3e6e9','#f2f5fb','#f2f5fb'],palettes},
  {name:'Male',model:'YM503',file:'male.glb',ink:'#ffffff',standard:['#424346','#545559','#222225','#222225'],palettes:[
    ['Graphite','#36383b','#4b4d50','#101216','#101216'],
    ['Navy','#203756','#324963','#0b1629','#0b1629'],
    ['Titanium','#888786','#444546','#232427','#232427'],
    ['Forest','#285149','#394a49','#111c1a','#111c1a']
  ]}
];
const requested=new URLSearchParams(location.search).get('model');
let current=styles.find(s=>s.model===requested)||styles[0];
const matchLens=$('#match-lens');
const zones=['Housing','Middle frame','Lens','Button'];
let model,colors,uploaded=null,logo=null,uploadId=0,processingLogo=false;
const fields=[];
const select=(selector,i)=>$(selector).querySelectorAll('button').forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)));
function buttons(selector,cb){
  $(selector).querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{select(selector,i);cb(i)});
}
function state(){
  return {colors,ink:$('#ink').value,scale:$('#scale').value/100,text:$('#typed').hidden?'':$('#brand').value.trim(),logo};
}
function customColor(i){
  return colors[i]!==current.standard[i] || !!fields[i].ref.value.trim();
}
function orderMinimum(){
  const housing=customColor(0),frame=customColor(1),lens=customColor(2);
  const button=!matchLens.checked && customColor(3);
  const print=logo || state().text;
  const extra=button?' · Button quoted separately':'';
  if(housing || frame){
    const part=housing && frame?'housing and frame':housing?'housing color':'middle frame';
    return {tier:'housing',reason:'Custom '+part+extra};
  }
  if(lens || print){
    const part=lens && print?'Custom lens and logo':lens?'Custom lens color':'Logo printing';
    return {tier:'branding',reason:part+extra};
  }
  if(button)return {tier:null,reason:'Custom button color'};
  return {tier:'standard',reason:'Standard configuration'};
}
function refreshMinimum(){
  const pantone=fields.some(f=>f.ref.value.trim());
  $('#standard').setAttribute('aria-pressed',String(!colors.some((_,i)=>customColor(i))));
  select('#palettes',pantone?-1:current.palettes.findIndex(p=>colors.every((v,i)=>p[i+1]===v)));
  const pending=processingLogo && $('#typed').hidden;
  $('nav button:last-child').disabled=$('[data-to="2"]').disabled=pending;
  if(pending){
    $('#quote').removeAttribute('href');
    $('#moq-value').textContent='Updating…';
    $('#moq-reason').textContent='Processing your logo';
    return;
  }
  const {tier,reason}=orderMinimum();
  const value=tier?$('#ordering-terms [data-tier="'+tier+'"]').textContent:'On request';
  if($('#moq-value').textContent!==value)$('#moq-value').textContent=value;
  if($('#moq-reason').textContent!==reason)$('#moq-reason').textContent=reason;
  review();
}
function syncButton(){
  const lens=fields[2],button=fields[3],linked=matchLens.checked;
  if(linked){
    colors[3]=button.color.value=button.hex.value=colors[2];
    button.ref.value=lens.ref.value;
    button.pt.textContent=lens.pt.textContent;
    button.ref.hidden=true;
    button.pt.setAttribute('aria-expanded','false');
  }
  button.color.disabled=button.hex.disabled=button.pt.disabled=linked;
}
matchLens.onchange=update;
function update(){
  syncButton();
  const hasBrand=logo || state().text;
  $('#scale').disabled=$('#ink').disabled=!hasBrand;
  $('#percent').textContent=$('#scale').value+'%';
  refreshMinimum();
  renderDesign();
}
function renderDesign(){
  const design=state();
  model?.update(design.logo||design.text?design:{...design,text:'OXIMETER',ink:current.ink,scale:0.85});
}
function applyFinish({values,refs=[],linked=true,ink=current.ink}){
  colors=values;
  fields.forEach(({color,hex,ref,pt},j)=>{
    color.value=hex.value=colors[j];ref.value=refs[j]||'';ref.hidden=true;
    pt.textContent=ref.value.trim()?'Pantone ✓':'Pantone +';pt.setAttribute('aria-expanded','false');
  });
  matchLens.checked=linked;
  $('#ink').value=ink;
  updateLogo();
}
$('#standard').onclick=()=>applyFinish({values:[...current.standard],ink:$('#ink').value});
function choose(i){
  applyFinish({values:current.palettes[i].slice(1),ink:$('#ink').value});
}
function showStyle(){
  $('#styleName').textContent=current.name;
  $('#modelNumber').textContent=current.model;
  document.title=current.name+' '+current.model+' · YimiLife 3D Customization Studio';
  select('#styles',styles.indexOf(current));
  $('#standard .chip').style.setProperty('--color',current.standard[0]);
  $('#palettes').replaceChildren();
  current.palettes.forEach(([name,housing])=>{
    const b=document.createElement('button');
    b.style.setProperty('--color',housing);
    b.innerHTML='<span class="swatch" aria-hidden="true"></span>'+name;
    $('#palettes').append(b);
  });
  buttons('#palettes',choose);
}
const styleButtons=document.querySelectorAll('#styles button');
function busy(loading){
  styleButtons.forEach(b=>b.disabled=loading);
  $('#quote').inert=loading;
  $('#download').disabled=loading;
  $('#styles').setAttribute('aria-busy',String(loading));
}
styleButtons.forEach((button,i)=>button.onclick=async()=>{
  $('#modelError').hidden=true;
  const next=styles[i];
  if(next===current)return;
  busy(true);
  try{
    await model.showModel(next);
  }catch(e){
    console.error(e);
    $('#modelError').textContent='Could not load '+next.name+'. Please try again.';
    $('#modelError').hidden=false;
    return;
  }finally{busy(false)}
  current.finish={values:colors,refs:fields.map(f=>f.ref.value),linked:matchLens.checked,ink:$('#ink').value};
  current=next;
  showStyle();
  applyFinish(current.finish||{values:[...current.standard]});
  const url=new URL(location.href);
  url.searchParams.set('model',current.model);
  history.replaceState(null,'',url);
});
zones.forEach((name,i)=>{
  const row=document.createElement('div');row.className='row';
  row.innerHTML='<div class="line"><input type="color" aria-label="'+name+' color"><span>'+name+'</span><input class="hex" type="text" aria-label="'+name+' hex" spellcheck="false" maxlength="7"><button aria-label="'+name+' Pantone reference" aria-expanded="false">Pantone +</button></div><input type="text" maxlength="42" class="ref" hidden aria-label="'+name+' Pantone code" placeholder="Pantone reference for manual review">';
  const [color,hex,ref]=row.querySelectorAll('input'),pt=row.querySelector('button');
  fields.push({color,hex,ref,pt});
  const apply=value=>{
    colors[i]=hex.value=color.value=value.toLowerCase();
    update();
  };
  color.oninput=()=>apply(color.value);
  hex.oninput=()=>{if(/^#?[0-9a-f]{6}$/i.test(hex.value))apply('#'+hex.value.slice(-6))};
  hex.onblur=()=>{hex.value=colors[i]};
  pt.onclick=()=>{
    ref.hidden=!ref.hidden;pt.setAttribute('aria-expanded',String(!ref.hidden));
    if(!ref.hidden)ref.focus();
  };
  ref.oninput=()=>{
    pt.textContent=ref.value.trim()?'Pantone ✓':'Pantone +';
    if(i===2)syncButton();
    refreshMinimum();
  };
  $('#regions').append(row);
});
function switchPanel(i){
  select('nav',i);
  document.querySelectorAll('.panel').forEach((p,j)=>p.hidden=i!==j);
  if(matchMedia('(max-width:780px)').matches)window.scrollTo(0,0);
}
buttons('nav',switchPanel);
buttons('#views',i=>model?.view(i));
buttons('#method',i=>{
  $('#typed').hidden=!!i;$('#uploaded').hidden=!i;updateLogo();
});
document.querySelectorAll('[data-to]').forEach(b=>b.onclick=()=>switchPanel(+b.dataset.to));
$('#plus').onclick=()=>model?.zoom(1.15);$('#minus').onclick=()=>model?.zoom(1/1.15);
$('#download').onclick=()=>model.download();
$('#brand').oninput=$('#scale').oninput=update;
$('#ink').oninput=$('#mode').onchange=updateLogo;

// Quantize opaque artwork to at most three ink colors, preserving the alpha channel.
function updateLogo(){
  logo=null;
  const useFile=$('#typed').hidden && uploaded;
  const n=useFile?Number($('#mode').value):1;
  $('#inkrow').hidden=n>1 || (!useFile && $('#typed').hidden);
  if(useFile){
    logo=document.createElement('canvas');
    const g=logo.getContext('2d'),w=logo.width=uploaded.width,h=logo.height=uploaded.height;
    g.drawImage(uploaded,0,0);
    if(n===1){
      g.globalCompositeOperation='source-in';g.fillStyle=$('#ink').value;g.fillRect(0,0,w,h);
    }else{
      const img=g.getImageData(0,0,w,h),d=img.data;
      // Seed distinct inks from the most common colors of the artwork.
      const histogram=new Map();
      for(let i=0;i<d.length;i+=4){
        if(d[i+3]<64)continue;
        const key=(d[i]>>4)*256+(d[i+1]>>4)*16+(d[i+2]>>4);
        const entry=histogram.get(key)||{rgb:[d[i],d[i+1],d[i+2]],count:0};
        entry.count++;histogram.set(key,entry);
      }
      const bins=Array.from(histogram.values());
      const centers=[];
      while(centers.length<n){
        let score=-1,best=[0,0,0];
        for(const {rgb,count} of bins){
          const distance=centers.length?Math.min(...centers.map(c=>c.reduce((s,v,i)=>s+(v-rgb[i])**2,0))):1;
          if(distance*count>score){best=rgb;score=distance*count}
        }
        centers.push(best);
      }
      const nearest=i=>{
        let best=Infinity,k=0;
        for(let j=0;j<n;j++){
          const c=centers[j],dist=(d[i]-c[0])**2+(d[i+1]-c[1])**2+(d[i+2]-c[2])**2;
          if(dist<best){best=dist;k=j}
        }
        return k;
      };
      for(let step=0;step<7;step++){
        const sums=centers.map(()=>[0,0,0,0]);
        for(let i=0;i<d.length;i+=4){
          if(!d[i+3])continue;
          const a=sums[nearest(i)];a[0]+=d[i];a[1]+=d[i+1];a[2]+=d[i+2];a[3]++;
        }
        sums.forEach(([r,g,b,m],k)=>{if(m)centers[k]=[r/m,g/m,b/m]});
      }
      for(let i=0;i<d.length;i+=4)if(d[i+3])d.set(centers[nearest(i)],i);
      g.putImageData(img,0,0);
    }
  }
  update();
}
$('#file').onchange=async e=>{
  const f=e.target.files[0];if(!f)return;
  const id=++uploadId;
  processingLogo=true;
  $('#message').textContent='Processing your logo…';
  uploaded?.close();uploaded=null;updateLogo();
  try{
    if(!['image/jpeg','image/png'].includes(f.type)||f.size>5242880)throw Error();
    const img=await createImageBitmap(f);
    if(id!==uploadId){img.close();return}
    const c=document.createElement('canvas'),g=c.getContext('2d');
    const k=Math.min(900/Math.max(img.width,img.height),1);
    const w=c.width=Math.max(1,Math.round(img.width*k)),h=c.height=Math.max(1,Math.round(img.height*k));
    g.drawImage(img,0,0,w,h);img.close();
    const pixels=g.getImageData(0,0,w,h),d=pixels.data;
    const white=i=>d[i]>244&&d[i+1]>244&&d[i+2]>244&&d[i+3]===255;
    const clear=[0,w-1,w*(h-1),w*h-1].every(j=>white(4*j));
    let left=w,right=-1,top=h,bottom=-1;
    for(let j=0;j<w*h;j++){
      if(clear&&white(j*4))d[4*j+3]=0;
      if(d[4*j+3]>30){
        const x=j%w,y=Math.floor(j/w);
        left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y);
      }
    }
    if(right<left)throw Error();
    g.putImageData(pixels,0,0);
    const art=await createImageBitmap(c,left,top,right-left+1,bottom-top+1);
    if(id!==uploadId){art.close();return}
    processingLogo=false;uploaded=art;
    $('#message').textContent=(clear?'White removed for preview. ':'')+'Check the print colors before sampling.';
    updateLogo();
  }catch{
    if(id!==uploadId)return;
    processingLogo=false;updateLogo();
    $('#message').textContent='Choose a visible PNG or JPG up to 5 MB.';e.target.value='';
  }
};
// Only the design ID is sent in the URL. Share notes with the same-origin quote form.
const quoteUrl=new URL('/contact?request=quote#project-inquiry',location.origin);
let activeDesign;
window.addEventListener('message',event=>{
  if(event.origin!==quoteUrl.origin || !event.source || !activeDesign ||
     event.data?.type!=='studio-quote-ready' || event.data.id!==activeDesign.id)return;
  event.source.postMessage({type:'studio-quote',...activeDesign},quoteUrl.origin);
});
function review(){
  const data=state();
  const rows=[['Model',current.name+' · '+current.model],...zones.map((name,i)=>[name,
    i===3 && matchLens.checked?'Matches lens':!customColor(i)?'Standard':
    colors[i].toUpperCase()+(fields[i].ref.value.trim()?' · Pantone '+fields[i].ref.value.trim():'')]),
    ['Logo',logo?'Uploaded artwork':data.text||'No custom logo']];
  if(logo||data.text)rows.push(['Logo size',$('#percent').textContent],['Print',!logo||$('#mode').value==='1'?'1 color · '+data.ink.toUpperCase():$('#mode').value+' colors']);
  const review=$('#review');review.replaceChildren();
  rows.forEach(([name,v],i)=>{
    const row=document.createElement('div');row.className='line';row.textContent=name;
    const b=document.createElement('strong');b.textContent=v;row.append(b);
    if(i>0&&i<=4){
      const chip=document.createElement('i');chip.className='chip';chip.style.setProperty('--color',colors[i-1]);row.append(chip);
    }
    review.append(row);
  });
  rows.splice(1,0,['Estimated MOQ',$('#moq-value').textContent+' · '+$('#moq-reason').textContent]);
  const notes=rows.slice(1).map(([name,value])=>{
    if(name==='Logo' && logo)return 'Logo: Custom artwork (file to follow separately)';
    return name+': '+value;
  });
  // On non-secure LAN previews the browser may not expose randomUUID.
  const id=crypto.randomUUID?.();
  activeDesign=id?{id,notes:[current.name+' '+current.model+' 3D customization',...notes].join('\n')}:undefined;
  quoteUrl.searchParams.set('interest',current.model);
  if(id)quoteUrl.searchParams.set('design',id);
  $('#quote').href=quoteUrl.href;
  $('#quote-info').textContent=!id?'Copy your configuration and paste it into the quote form.':logo
    ? 'Print details will be included. Your logo file stays on this device.'
    : 'Review your design details in the quote form before submitting.';
  $('#copy').textContent='Copy configuration';
  $('#copy').onclick=async()=>{
    const text=rows.map(r=>r.join(': ')).join('\n');
    try{await navigator.clipboard.writeText(text);$('#copy').textContent='Copied ✓'}
    catch{const range=document.createRange();range.setStartBefore($('#moq'));range.setEndAfter(review);window.getSelection().removeAllRanges();window.getSelection().addRange(range);$('#copy').textContent='Selection ready to copy'}
  };
}
function reset(){
  activeDesign=undefined;
  uploadId++;processingLogo=false;uploaded?.close();uploaded=null;
  $('#file').value='';$('#mode').value='1';$('#brand').value='';$('#scale').value='85';$('#message').textContent='';
  $('#typed').hidden=false;$('#uploaded').hidden=true;
  $('#ink').value=current.ink;
  select('#method',0);select('#views',0);switchPanel(0);applyFinish({values:[...current.standard]});model?.view(0);
}
showStyle();
$('#reset').onclick=reset;
reset();
try{
  model=await start($('#scene'),()=>select('#views',-1),current);
  renderDesign();$('#loading').remove();busy(false);
}catch(e){console.error(e);$('#loading').textContent='3D preview unavailable. Enable WebGL 2 and reload the page.'}

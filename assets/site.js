(function(){
var root=document.body.getAttribute('data-root')||'';

/* ---------- copy buttons ---------- */
document.addEventListener('click',function(e){
  var b=e.target.closest('[data-copy]');
  if(!b)return;
  var el=document.getElementById(b.getAttribute('data-copy'));
  if(!el)return;
  var txt=el.innerText;
  var ok=function(){var old=b.textContent;b.textContent='تم النسخ ✓';b.classList.add('done');setTimeout(function(){b.textContent=old;b.classList.remove('done')},1800)};
  if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(txt).then(ok,function(){fallback()})}else fallback();
  function fallback(){var t=document.createElement('textarea');t.value=txt;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();try{document.execCommand('copy');ok()}catch(_){}t.remove()}
});

/* ---------- zip builder (store method, no libraries) ---------- */
var T=[];for(var n=0;n<256;n++){var c=n;for(var k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;T[n]=c>>>0}
function crc(b){var c=0xFFFFFFFF;for(var i=0;i<b.length;i++)c=T[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0}
function zip(files){
  var enc=new TextEncoder(),parts=[],cd=[],off=0,d=new Date(),
  tm=(d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1),
  dt=((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate();
  files.forEach(function(f){
    var nm=enc.encode(f.name),data=f.data,cr=f.dir?0:crc(data),h=new DataView(new ArrayBuffer(30));
    h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(8,0,true);h.setUint16(10,tm,true);h.setUint16(12,dt,true);h.setUint32(14,cr,true);h.setUint32(18,data.length,true);h.setUint32(22,data.length,true);h.setUint16(26,nm.length,true);h.setUint16(28,0,true);
    parts.push(new Uint8Array(h.buffer),nm,data);
    var c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint16(10,0,true);c.setUint16(12,tm,true);c.setUint16(14,dt,true);c.setUint32(16,cr,true);c.setUint32(20,data.length,true);c.setUint32(24,data.length,true);c.setUint16(28,nm.length,true);c.setUint32(38,f.dir?0x10:0,true);c.setUint32(42,off,true);
    cd.push(new Uint8Array(c.buffer),nm);off+=30+nm.length+data.length;
  });
  var cs=0;cd.forEach(function(x){cs+=x.length});
  var e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);
  return new Blob(parts.concat(cd,[new Uint8Array(e.buffer)]),{type:'application/zip'});
}
document.addEventListener('click',function(e){
  var a=e.target.closest('[data-zip]');
  if(!a)return;
  e.preventDefault();
  var paths=a.getAttribute('data-files').split('|'),name=a.getAttribute('data-zip');
  Promise.all(paths.map(function(p){return fetch(root+p).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()})})).then(function(bufs){
    var list=[],seen={};
    paths.forEach(function(p,i){
      var parts=p.split('/');parts.pop();var acc='';
      parts.forEach(function(seg){acc+=seg+'/';if(!seen[acc]){seen[acc]=1;list.push({name:acc,data:new Uint8Array(0),dir:true})}});
      list.push({name:p,data:new Uint8Array(bufs[i])});
    });
    var u=URL.createObjectURL(zip(list)),l=document.createElement('a');
    l.href=u;l.download=name;document.body.appendChild(l);l.click();l.remove();
    setTimeout(function(){URL.revokeObjectURL(u)},4000);
  }).catch(function(){location.href=root+paths[0]});
});

/* ---------- home: videos grid, search, filters ---------- */
var grid=document.getElementById('grid');
if(grid){
  var LABEL={skill:'مهارة',prompt:'برومبت',tool:'أداة'};
  var state={q:'',type:'all'},items=[];
  var norm=function(s){return (s||'').toString().toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')};
  var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]})};
  function render(){
    var q=norm(state.q);
    var plain=!state.q&&state.type==='all';
    var list=items.filter(function(v,i){
      if(plain&&i===0&&items.length>1)return false;
      if(state.type!=='all'&&(v.types||[]).indexOf(state.type)<0)return false;
      if(!q)return true;
      return norm(v.title+' '+(v.summary||'')+' '+(v.keywords||'')).indexOf(q)>=0;
    });
    var cnt=document.getElementById('count');if(cnt)cnt.textContent=items.length+' '+(document.documentElement.lang==='en'?'items':'عنصر');
    if(!list.length){grid.innerHTML='<div class="empty">مفيش نتايج، جرّب كلمة تانية.</div>';return}
    grid.innerHTML=list.map(function(v){
      var th=v.yt?'<img loading="lazy" alt="" src="https://i.ytimg.com/vi/'+esc(v.yt)+'/hqdefault.jpg">':(v.thumb?'<img loading="lazy" alt="" src="'+root+esc(v.thumb)+'">':'<span class="ph">FOUAD ABDO</span>');
      var bd=(v.types||[]).map(function(t){return '<span class="badge'+(t==='skill'?' g':'')+'">'+(LABEL[t]||t)+'</span>'}).join('');
      return '<a class="vcard" href="'+root+'v/'+esc(v.slug)+'/"><div class="thumb">'+th+'</div><div class="vbody"><h3>'+esc(v.title)+'</h3><div class="badges">'+bd+'</div></div></a>';
    }).join('');
  }
  fetch(root+'data.json',{cache:'no-store'}).then(function(r){return r.json()}).then(function(d){
    items=(d.videos||[]).slice();
    var f=document.getElementById('featured');
    if(f&&items.length){var v=items[0];
      var th=v.yt?'<img alt="" src="https://i.ytimg.com/vi/'+esc(v.yt)+'/hqdefault.jpg">':(v.thumb?'<img alt="" src="'+root+esc(v.thumb)+'">':'<span class="ph">FOUAD ABDO</span>');
      f.innerHTML='<a class="feat" href="'+root+'v/'+esc(v.slug)+'/"><div class="thumb">'+th+'</div><div class="feat-b"><span class="tag">NEW</span><h3>'+esc(v.title)+'</h3><p>'+esc(v.summary||'')+'</p><span class="go">افتح الصفحة ←</span></div></a>';}
    render();
  }).catch(function(){grid.innerHTML='<div class="empty">تعذّر تحميل المحتوى.</div>'});
  document.getElementById('q').addEventListener('input',function(){state.q=this.value;render()});
  Array.prototype.forEach.call(document.querySelectorAll('.chip'),function(c){
    c.addEventListener('click',function(){
      Array.prototype.forEach.call(document.querySelectorAll('.chip'),function(x){x.classList.remove('on')});
      c.classList.add('on');state.type=c.getAttribute('data-type');render();
    });
  });
}

/* ---------- home: language toggle ---------- */
var lb=document.getElementById('lang');
if(lb&&document.getElementById('intro')){
  var en=false;
  var S={
    intro:['تجارب الذكاء الاصطناعي، وأسرار التكنولوجيا، وكل الأدوات والبرومبتات والمهارات اللي بتتكلم عنها الفيديوهات.','AI experiments, tech secrets, and every tool, prompt and skill from the videos.'],
    latestTitle:['أحدث محتوى','Latest'],n_lib:['المحتوى','Content'],n_soc:['تابعني','Follow'],
    socialTitle:['تابعني على المنصات','FOLLOW ME'],
    hubTitle:['كل المحتوى','ALL CONTENT'],
    c_all:['الكل','All'],c_skill:['مهارات','Skills'],c_prompt:['برومبتات','Prompts'],c_tool:['أدوات','Tools'],
    youtubeText:['الفيديوهات والتجارب','Videos and experiments'],instagramText:['كواليس ولحظات','Behind the scenes'],tiktokText:['لقطات سريعة','Quick clips'],facebookText:['تابع الجديد','Latest updates'],
    contactText:['للتواصل والاستفسارات','CONTACT & INQUIRIES']
  };
  lb.onclick=function(){
    en=!en;var i=en?1:0;
    document.documentElement.lang=en?'en':'ar';document.documentElement.dir=en?'ltr':'rtl';
    Object.keys(S).forEach(function(id){var el=document.getElementById(id);if(el)el.textContent=S[id][i]});
    document.getElementById('q').placeholder=en?'Search tools, prompts, skills…':'ابحث عن أداة أو برومبت أو مهارة…';
    lb.textContent=en?'العربية':'ENGLISH';
  };
}
})();
/* ---------- visitor analytics + counter (GoatCounter) ---------- */
(function(){
var GC='https://fouadabdo.goatcounter.com';
var sc=document.createElement('script');sc.async=true;sc.src='//gc.zgo.at/count.js';sc.setAttribute('data-goatcounter',GC+'/count');document.head.appendChild(sc);
if(!document.getElementById('intro'))return;
var ft=document.querySelector('footer');if(!ft)return;
var st=document.createElement('style');st.textContent='.visits[hidden]{display:none}.visits{margin:30px auto 0;width:max-content;max-width:100%;display:flex;align-items:center;gap:12px;padding:10px 22px;border:1px solid #e6b65c3d;border-radius:99px;background:linear-gradient(160deg,#ffffff0d,#ffffff03)}.visits b{font:800 22px Montserrat,sans-serif;color:#E6B65C;letter-spacing:1px;direction:ltr;min-width:2ch;text-align:center}.visits span{font:700 12px Cairo,sans-serif;color:#9aa1ad}.visits i{width:8px;height:8px;border-radius:50%;background:#19B8C9;box-shadow:0 0 10px #19B8C9}';document.head.appendChild(st);
var box=document.createElement('div');box.className='visits';box.hidden=true;box.innerHTML='<i></i><b id="visitN">0</b><span id="visitL">زيارة للموقع</span>';
ft.parentNode.insertBefore(box,ft);
fetch(GC+'/counter/TOTAL.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){
  var n=String(d.count||'0').replace(/\s/g,'');
  document.getElementById('visitN').textContent=Number(n).toLocaleString('en-US');box.hidden=false;
}).catch(function(){});
var lb2=document.getElementById('lang');
if(lb2)lb2.addEventListener('click',function(){var en=document.documentElement.lang==='en';document.getElementById('visitL').textContent=en?'site visits':'زيارة للموقع'});
})();

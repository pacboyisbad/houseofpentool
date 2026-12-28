/* Runs the calculators. Each page defines window.TOOL = {fields, compute, mount, currency, locale}. */
(function(){
'use strict';
var T=window.TOOL,$=function(i){return document.getElementById(i)},form=$('form'),out=$('out');
var COL=['#94a3b8','#f33fab','#fde047','#38bdf8','#fb7185','#0f172a','#fff'];
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var cur=T.currency||'USD',loc=T.locale||'en-US';
var h={
  esc:esc,
  /* money(1234.5) -> $1,234.50; pass a code to use another currency */
  money:function(x,c,dp){if(!isFinite(x))return'–';c=c||cur;var a=Math.abs(x),d=dp!=null?dp:(a>=1000||(a>=100&&c==='INR')?0:2);return(x<0&&+a.toFixed(d)?'−':'')+a.toLocaleString(loc,{style:'currency',currency:c,minimumFractionDigits:d,maximumFractionDigits:d})},
  num:function(x,d){return isFinite(x)?(x<0?'−':'')+Math.abs(x).toLocaleString(loc,{maximumFractionDigits:d==null?0:d}):'–'},
  pct:function(x,d){return isFinite(x)?(x<0?'−':'')+Math.abs(x).toFixed(d==null?1:d)+'%':'–'},
  /* offer text as a file: h.save('box.svg', svgText, 'image/svg+xml') */
  save:function(name,data,type){var a=document.createElement('a');a.href=URL.createObjectURL(data instanceof Blob?data:new Blob([data],{type:type||'text/plain'}));a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},4000)}
};
window.TOOLH=h;
function read(){var v={};T.fields.forEach(function(f){var e=$(f.id);if(!e)return;v[f.id]=f.type==='check'?e.checked:f.type==='number'?clamp(f,parseFloat(e.value)):f.type==='file'?e.files:e.value;if(f.type==='select'&&f.numeric)v[f.id]=parseFloat(e.value)});return v}
function clamp(f,x){if(!isFinite(x))return f.min!=null&&f.min>0?f.min:0;if(f.min!=null&&x<f.min)x=f.min;if(f.max!=null&&x>f.max)x=f.max;return x}
function draw(r){
  if(!r)return;var s='';
  if(r.headline||r.stats||r.verdict){s+='<div class="card">';
    if(r.headline)s+='<div class="heads">'+r.headline.map(function(o){return'<div'+(o.bad?' class="bad"':'')+'><span>'+esc(o.label)+'</span><b>'+esc(o.value)+'</b></div>'}).join('')+'</div>';
    if(r.stats)s+='<div class="stats">'+r.stats.map(function(o){return'<div><span>'+esc(o.label)+'</span><b>'+esc(o.value)+'</b></div>'}).join('')+'</div>';
    if(r.verdict)s+='<p class="verdict '+(r.verdict.tone||'')+'">'+esc(r.verdict.text)+'</p>';s+='</div>'}
  if(r.bars){var b=r.bars.items.filter(function(o){return o.value>0}),t=b.reduce(function(a,o){return a+o.value},0)||1;s+='<div class="card"><h2>'+esc(r.bars.title)+'</h2><div class="bar" role="img" aria-label="'+esc(b.map(function(o){return o.label+' '+Math.round(o.value/t*100)+'%'}).join(', '))+'">'+b.map(function(o,i){return'<i style="width:'+o.value/t*100+'%;background:'+(o.keep?'#bef264':COL[i%COL.length])+'"></i>'}).join('')+'</div><div class="leg">'+b.map(function(o,i){return'<div><i style="background:'+(o.keep?'#bef264':COL[i%COL.length])+'"></i>'+esc(o.label)+'<em>'+Math.round(o.value/t*100)+'%</em></div>'}).join('')+'</div></div>'}
  if(r.rows)s+='<div class="card"><h2>'+esc(r.rowsTitle||'Breakdown')+'</h2><table class="rows"><tbody>'+r.rows.map(function(o){return'<tr'+(o[2]?' class="t"':'')+'><td>'+esc(o[0])+'</td><td>'+esc(o[1])+'</td></tr>'}).join('')+'</tbody></table></div>';
  if(r.html)s+=r.html;
  out.innerHTML=s;
  if(r.after)r.after(out,h);
  var m=$('mbar');if(m&&r.headline){m.innerHTML=r.headline.slice(0,2).map(function(o){return'<span><small>'+esc(o.label)+'</small><b>'+esc(o.value)+'</b></span>'}).join('')+'<b aria-hidden="true">↓</b>';m.classList.toggle('bad',!!r.headline[0].bad)}
}
var last;
var seen;
/* change fires after input with the same values: skip it, or a click on a button inside the result is lost */
function changed(){var k=JSON.stringify(read());if(k!==seen||T.fields.some(function(f){return f.type==='file'}))run()}
function run(){var v=read();seen=JSON.stringify(v);T.fields.forEach(function(f){if(f.show){var w=$('w-'+f.id);if(w)w.hidden=!f.show(v)}});
  try{last=T.compute?T.compute(v,h):null;draw(last)}catch(e){console.error(e);out.innerHTML='<div class="card"><p class="verdict mid">Check the numbers you typed. Something there can’t be worked out.</p></div>'}
  if(T.update)T.update(v,h)}
if(form){form.addEventListener('input',run);form.addEventListener('change',changed);form.addEventListener('submit',function(e){e.preventDefault()});form.addEventListener('reset',function(){setTimeout(run)})}
if(T.mount)T.mount(out,h,run);
run();
var c=$('copy');if(c)c.addEventListener('click',function(){var t=(out.innerText||'').trim()+'\n\n'+location.href.split('#')[0];(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){$('copied').textContent='Copied'},function(){$('copied').textContent='Couldn’t copy. Select the text instead.'});setTimeout(function(){$('copied').textContent=''},2500)});
var m=$('mbar');if(m&&window.IntersectionObserver)new IntersectionObserver(function(e){m.classList.toggle('hide',e[0].isIntersecting||e[0].boundingClientRect.top<0)},{rootMargin:'0px 0px -80px'}).observe(out);
})();

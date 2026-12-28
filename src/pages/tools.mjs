// /tools: the tool finder. Built from every file in src/tools plus LEGACY in site.mjs, so a new tool appears by itself.
const e = s => String(s ?? '').replace(/<[^>]+>/g, '').replace(/&(?!#?\w+;)/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const unit = (k, n) => (k === 'play' ? 'game' : k === 'kit' ? 'template' : 'tool') + (n === 1 ? '' : 's');
const regs = t => [].concat(t.region || 'any');

const TINT = { market: '#38bdf8', price: '#bef264', law: '#fb7185', pack: '#fde047', ship: '#f33fab', brand: '#bef264', kit: '#fde047' };

export default {
  path: 'tools', short: 'Free tools', nav: 'tools', share: 'tools.jpg', updated: '29 December 2026',
  title: 'Free Seller Tools, Label Checkers & Games | House of Pentool',
  desc: 'Free tools for FMCG, CPG and D2C sellers: marketplace profit calculators, pricing and margin tools, label checkers, pack sizes, templates and packaging games.',
  style: `.fbar{background:#fff;border-bottom:4px solid #000}.fbar .wrap{padding-top:28px;padding-bottom:24px}.finder{margin:0;gap:18px}.finder label,.finder legend{all:unset;display:block;font-weight:800;font-size:16px;color:#000;margin-bottom:8px}.finder fieldset{margin:0}
.pills button small{font-size:13px;font-weight:600;margin-left:5px}.pills button:hover{background:var(--lime)}.pills button[aria-pressed=true]:hover{background:#000}
.found{display:flex;flex-wrap:wrap;gap:6px 18px;align-items:center;margin:0;font-weight:700;color:#000;min-height:44px}.found button{border:0;background:none;padding:10px 0;font:700 16px "Plus Jakarta Sans",sans-serif;text-decoration:underline;text-decoration-color:var(--pink);text-decoration-thickness:2px;text-underline-offset:4px;cursor:pointer;color:#000}
.grp+.grp{margin-top:clamp(36px,4vw,56px)}.grp h2{margin-bottom:18px}.grp h2 small{font-size:.55em;font-weight:700;color:var(--mute);letter-spacing:0;text-transform:none;white-space:nowrap}.grp h2 b{display:block;width:44px;height:14px;border:3px solid #000;background:var(--g);margin-bottom:12px}
/* wide screens: the group name stays beside its tools while you scroll */
@media(min-width:1100px){#calc .grp,.kit .grp{display:grid;grid-template-columns:230px minmax(0,1fr);gap:40px}#calc .grp+.grp{border-top:4px solid #000;padding-top:36px;margin-top:40px}#calc .grp h2,.kit .grp .gh{position:sticky;top:124px;align-self:start;margin:0;font-size:28px}.kit .gh h2{font-size:28px;margin:0 0 12px}.kit .gh .lead{font-size:17px;margin:0}#calc .grp h2 small,.kit .grp h2 small{display:block;font-size:15px;margin-top:8px}#calc .cards,.kit .cards{grid-template-columns:repeat(3,minmax(0,1fr))}#calc .t,.kit .t{padding:18px 18px 16px}}
#calc .t:hover{background:var(--g)}#calc .t:hover .w{color:#000}
.grp .cards{margin-top:0}
.t{display:flex!important;flex-direction:column}.t .w{order:9;margin-top:auto;padding-top:14px;font-size:14px;font-weight:700;color:var(--mute)}.t p{margin-bottom:0}
.grp[hidden],.t[hidden],.none[hidden],.band[hidden],.fbar[hidden]{display:none!important}.none{border:4px dashed #000;padding:24px;max-width:640px}.none p:last-child{margin:0}
.play{background:var(--pink);background-image:radial-gradient(#0002 2px,transparent 2.5px);background-size:22px 22px}.play .lead,.kit .lead{margin:0 0 22px}.play h2 small{color:#000}
.play .cards{grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))}.play .t{padding:0 20px 18px;overflow:hidden;box-shadow:8px 8px 0 #000;--c:var(--lime)}.play .t:nth-child(3n+2){--c:var(--sky)}.play .t:nth-child(3n){--c:var(--sun)}.play .t{background:var(--c)}.play .t:hover{transform:rotate(-1.2deg) translateY(-4px)}.play .t img{display:block;width:calc(100% + 40px);max-width:none;margin:0 -20px 16px;aspect-ratio:2;height:auto;object-fit:cover;border-bottom:4px solid #000}.play .t h3{font-size:24px}.play .t p{font-weight:600;color:#000}.play .t .w{color:#000}.play .t .w::before{content:"Play \\2192";float:right;background:#000;color:#fff;padding:2px 10px;margin-top:-3px}
.kit{background:#fff}.kit .t{border-style:dashed;box-shadow:none}.kit .t:hover{background:var(--sun)}
@media(max-width:600px){#calc .t,.kit .t{padding:13px 14px;box-shadow:3px 3px 0 #000;border-width:3px}.kit .t{box-shadow:none}#calc .t p,.kit .t p{font-size:15px;line-height:1.45}#calc .t h3,.kit .t h3{font-size:18px}#calc .cards,.kit .cards{gap:11px!important}.t .w{padding-top:6px}.t .w:not(.x){display:none}.play .t .w:not(.x){display:block}.finder input{font-size:16px;box-shadow:4px 4px 0 #000;border-width:3px}.pills button{border-width:2px;padding:6px 11px}.grp .cards{gap:16px}}`,
  body({ tools, GROUPS, REGIONS }) {
    const groups = Object.entries(GROUPS).map(([k, name]) => [k, name, tools.filter(t => t.group === k)]).filter(g => g[2].length);
    const inRegion = k => tools.filter(t => regs(t).includes(k) || (k !== 'any' && regs(t).includes('any'))).length;
    const live = Object.entries(REGIONS).filter(([k]) => tools.some(t => regs(t).includes(k)));
    const games = groups.some(g => g[0] === 'play');
    const card = t => `<a class="card t" href="{{root}}tools/${t.slug}" data-r="${regs(t).join(' ')}" data-s="${e([t.short, t.card, t.title, t.desc, GROUPS[t.group], ...regs(t).map(r => REGIONS[r])].filter(Boolean).join(' ')).toLowerCase()}">${t.group === 'play' ? `<img src="{{root}}images/games/${t.slug}.webp" alt="" width="720" height="360" loading="lazy">` : ''}<h3>${t.short}</h3><p>${t.card}</p><span class="w${regs(t).includes('any') ? '' : ' x'}">${regs(t).includes('any') ? 'Any country' : regs(t).map(r => REGIONS[r]).filter(Boolean).join(', ')}</span></a>`;
    // a band is a full-width section: games, calculators and checkers, templates
    const band = (keys, cls, lead = '') => { const l = groups.filter(g => [].concat(keys).includes(g[0])); return l.length ? `<section class="${cls === 'play' ? 'sec play' : cls} band"${cls === 'sec tint' ? ' id="calc"' : ''}><div class="wrap">${l.map(([k, name, t]) => `<div class="grp" id="${k}" data-g="${k}" style="--g:${TINT[k] || '#bef264'}">${cls === 'sec kit' ? '<div class="gh">' : ''}<h2>${cls === 'play' ? '' : '<b></b>'}${name} <small>${t.length} ${unit(k, t.length)}</small></h2>${lead}${cls === 'sec kit' ? '</div>' : ''}<div class="cards">${t.map(card).join('\n')}</div></div>`).join('\n')}</div></section>` : ''; };
    const pills = (id, legend, list) => `<fieldset><legend>${legend}</legend><div class="pills" id="${id}"><button type="button" data-k="" aria-pressed="true">All<small>${tools.length}</small></button>${list.map(([k, n, c]) => `<button type="button" data-k="${k}" aria-pressed="false">${n}<small>${c}</small></button>`).join('')}</div></fieldset>`;
    return `<section class="hero"><div class="wrap"><h1>Seller tools that do <span class="box">the math.</span></h1>
<p class="sub">${tools.length} free ${games ? 'tools and games' : 'calculators and checkers'} for food, beauty and home brands. Work out your margins, your label and your pack before you spend on print. No sign-up.</p></div></section>
<div class="fbar" id="fbar" hidden><div class="wrap"><form class="finder" id="finder" role="search">
<div><label for="q">Search tools</label><input type="search" id="q" placeholder="Try Amazon, barcode or VAT" autocomplete="off" enterkeyhint="search"></div>
${pills('by-r', 'Where do you sell?', live.map(([k, n]) => [k, n, inRegion(k)]))}
${pills('by-g', 'What do you need?', groups.map(([k, n, l]) => [k, n, l.length]))}
<p class="found"><span id="found" role="status">${tools.length} in total</span><button type="button" id="clear" hidden>Clear filters</button></p>
</form></div></div>
<div id="list">
${band('play', 'play', '<p class="lead">No spreadsheet needed. Play a round and test your eye for packs and labels.</p>')}
${band(groups.filter(g => !['play', 'kit'].includes(g[0])).map(g => g[0]), 'sec tint')}
${band('kit', 'sec kit', '<p class="lead">Copy, fill in, send. Made for briefs, printers and launch week.</p>')}
<section class="sec tint band" id="none" hidden><div class="wrap"><div class="none"><p><b>Nothing matches that yet.</b></p><p>Try a shorter word or clear the filters. If you need a tool we don’t have, <a href="{{root}}contact">tell us what it should do</a>.</p></div></div></section>
</div>
<section class="sec lime"><div class="wrap"><h2>Numbers sorted? Now the pack.</h2><p class="lead">Show us the product and the price you landed on. We’ll talk through what the packaging needs to do.</p><div class="btns"><a class="btn k" href="{{root}}booking#book">Book a free call</a><a class="btn w" href="{{root}}portfolio">See our work</a></div></div></section>`;
  },
  script: `<script>
/* Filters keep their state in the address (#where=in&for=law&q=label), so a filtered list can be shared. */
(function(){
var $=function(i){return document.getElementById(i)},f=$('finder'),q=$('q'),all=[].slice.call(document.querySelectorAll('.t')),grp=[].slice.call(document.querySelectorAll('.grp')),st={r:'',g:''};
$('fbar').hidden=false;
function press(id,k){[].forEach.call($(id).children,function(b){b.setAttribute('aria-pressed',b.dataset.k===k)})}
function show(save){
  var words=q.value.toLowerCase().split(/\\s+/).filter(Boolean),n=0;
  grp.forEach(function(s){var m=0;[].forEach.call(s.querySelectorAll('.t'),function(c){
    var r=c.dataset.r.split(' '),ok=(!st.g||s.dataset.g===st.g)&&(!st.r||r.indexOf(st.r)>=0||(st.r!=='any'&&r.indexOf('any')>=0))&&words.every(function(w){return c.dataset.s.indexOf(w)>=0});
    c.hidden=!ok;if(ok)m++});
    s.hidden=!m;n+=m;s.querySelector('h2 small').textContent=m+' '+(s.dataset.g==='play'?'game':s.dataset.g==='kit'?'template':'tool')+(m===1?'':'s')});
  [].forEach.call(document.querySelectorAll('.band:not(#none)'),function(b){b.hidden=!b.querySelector('.grp:not([hidden])')});
  press('by-r',st.r);press('by-g',st.g);
  $('none').hidden=n>0;$('clear').hidden=!(st.r||st.g||words.length);
  $('found').textContent=n===all.length?all.length+' in total':n+(n===1?' match':' matches');
  if(save){var p=new URLSearchParams();if(st.r)p.set('where',st.r);if(st.g)p.set('for',st.g);if(q.value.trim())p.set('q',q.value.trim());history.replaceState(null,'',p.toString()?'#'+p:location.pathname+location.search)}
}
function load(){var h=location.hash.slice(1);if(h&&h.indexOf('=')<0)return show();var p=new URLSearchParams(h),has=function(id,k){return[].some.call($(id).children,function(b){return b.dataset.k===k})?k:''};
  st.r=has('by-r',p.get('where')||'');st.g=has('by-g',p.get('for')||'');q.value=p.get('q')||'';show()}
$('by-r').addEventListener('click',function(e){var b=e.target.closest('button');if(b){st.r=b.dataset.k;show(1)}});
$('by-g').addEventListener('click',function(e){var b=e.target.closest('button');if(b){st.g=b.dataset.k;show(1)}});
q.addEventListener('input',function(){show(1)});
f.addEventListener('submit',function(e){e.preventDefault()});
$('clear').addEventListener('click',function(){st.r=st.g=q.value='';show(1);q.focus()});
addEventListener('hashchange',load);load();
})();
</script>`,
};

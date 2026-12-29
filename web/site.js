{
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const store={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
// Fixtures shown in the reference screenshots. Times are Scottish time.
// tv: UK channel, checked on 2026-12-29 in wheresthematch.com and live-footballontv.com. tvOpen: broadcaster known, channel not yet assigned. No tv: not announced.
const M=[
 {id:'564803',d:'2027-01-04',k:'20:00',r:18,h:'Real Betis',a:'Alavés',stadium:'Estadio Benito Villamarín',tv:'Premier Sports 1'},
 {id:'j19',d:'2027-01-10',k:'15:15',r:19,h:'Espanyol',a:'Real Betis',tv:'Premier Sports',tvOpen:true},
 {id:'j20',d:'2027-01-17',r:20,h:'Real Betis',a:'Deportivo'},
 {id:'j21',d:'2027-01-24',r:21,h:'Real Madrid',a:'Real Betis'},
 {id:'j22',d:'2027-01-31',r:22,h:'Real Betis',a:'Elche'},
 {id:'j23',d:'2027-02-07',r:23,h:'Real Betis',a:'Sevilla'}];
const PAGES=4;
const EN={title_home:'Peña Bética Escocesa',nav_i:'Home',nav_m:'Matches',nav_t:'Table',nav_p:'The peña',nav_h:'History',xmas:'Merry Christmas, béticos! Peña Bética Escocesa wishes you a green and white festive season.',since_a:'Edinburgh',since_b:'since 2010',full:'Full table',h1a:'Béticos in',h1b:'Scotland',lead:'We watch every Betis match at the Polwarth Tavern. No fees, no reservations, and children are welcome.',visit:'Visiting Edinburgh?',meet:'Meet the peña',next:'Next match, LaLiga',when:'Monday 4 January, 20:00',where:'Scottish time. Polwarth Tavern, 35 Polwarth Crescent',dir:'Get directions',wa:'Share on WhatsApp',after:'Coming up',all:'All matches',table:'Table',pos:'Pos.',team:'Team',pts:'Pts',ph_h:'Photos of the peña',ph_t:'Matches at the Polwarth, celebrations and visits from béticos everywhere. We post them on Instagram.',ph_b:'See photos on Instagram',ph_1:'Matches',ph_2:'Celebrations',ph_3:'Visits',ft_x:'Explore',day:'On this day',day_m:'December',d1w:'Scotland',d1h:'The Tay Bridge disaster',d1:'A storm brings down the Dundee rail bridge as a train crosses it. Scotland learned the lesson, which is why the Forth Bridge is so sturdy. Today, a remembrance and no jokes.',d2w:'Birthday',d2h:'Pachín is born',d2:'A European champion with Madrid and later a Betis player. Born on Spain’s April Fools’ Day, but he was the real deal.',ft:'The Real Betis supporters’ club in Edinburgh since 2010.',ft_w:'Where we are',ft_g:'Visitor information',ft_f:'Follow us',m_h:'Matches',m_t:'We watch them all at the Polwarth Tavern',up:'Upcoming (21)',res:'Results (50)',tz:'Scottish time, UK TV',prev:'Previous',nxt:'Next',back:'Back to matches',see:'We watch it at the Polwarth Tavern',share:'Share',others:'Other matches'};
const T={es:{off:'Quitar la nieve',on:'Poner la nieve',tbc:'Hora por confirmar',tv:'Televisión: ',tvno:'TV por confirmar',tvch:'canal por confirmar',uk:'Reino Unido',round:'Jornada',st:'Se juega en el',copied:'Enlace copiado',nores:'Los resultados se cargarán desde la web actual',nores2:'Este diseño solo incluye los partidos que aparecían en las capturas.',more:'El resto del calendario se cargará desde la web actual',sc:'hora de Escocia'},
 en:{off:'Turn off the snow',on:'Turn on the snow',tbc:'Time to be confirmed',tv:'Television: ',tvno:'TV to be confirmed',tvch:'channel to be confirmed',uk:'UK',round:'Matchday',st:'Played at',copied:'Link copied',nores:'Results will load from the current site',nores2:'This design only includes the matches shown in the screenshots.',more:'The rest of the calendar will load from the current site',sc:'Scottish time'}};
$$('[data-i]').forEach(e=>e.dataset.es=e.textContent);
let lang=store.get('lang')=='en'?'en':'es',tab='up',page=1;
const date=(m,o)=>{const s=new Intl.DateTimeFormat(lang=='es'?'es-ES':'en-GB',{timeZone:'UTC',...o}).format(new Date(m.d+'T12:00Z'));return s[0].toUpperCase()+s.slice(1)};
const nm=t=>t=='Real Betis'?`<em>${t}</em>`:t;
const li=m=>`<li><a href="partido.html?id=${m.id}"><span class="d">${date(m,{weekday:'short',day:'numeric',month:'short'})}</span><span class="t">${nm(m.h)} - ${nm(m.a)}</span><span class="k">${m.k?`<b>${m.k}</b>`:`<b class="tbc">${T[lang].tbc}</b>`}<span class="soft">${T[lang].round} ${m.r}</span></span></a></li>`;
// Facing scarves: home team on the left, away team on the right. Betis has one image per side.
const key=(n,i)=>n=='Real Betis'?i?'betis-fuera':'betis':n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ /g,'-');
const TV='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 17H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 5ZM8 20.5h8"/></svg>';
const tv=(m,full)=>`<span class="tv${m.tv?'':' soft'}">${TV}<span>${m.tv?`<span class="vh">${T[lang].tv}</span><b>${m.tv}</b>${full?` <span class="soft">(${T[lang].uk}${m.tvOpen?', '+T[lang].tvch:''})</span>`:''}`:T[lang].tvno}</span></span>`;
const pair=(m,wrap)=>[m.h,m.a].map((n,i)=>`${wrap?`<span class="side" style="--knit:url(assets/punto-${key(n,i)}.png)">`:''}<img src="assets/duelo-${key(n,i)}.png" width="1552" height="288" alt="${n}">${wrap?'</span>':''}`).join('<span class="vh"> - </span>');
const duel=m=>`<li><a href="partido.html?id=${m.id}"><time class="tear" datetime="${m.d}"><span class="vh">${date(m,{weekday:'long',day:'numeric',month:'long'})}</span><span aria-hidden="true">${date(m,{weekday:'short'})}<b>${+m.d.slice(8)}</b></span></time><span class="pair">${pair(m)}</span>${tv(m)}<span class="k">${m.k?`<b>${m.k}</b>`:`<b class="tbc">${T[lang].tbc}</b>`}<span class="soft">${T[lang].round} ${m.r}</span></span></a></li>`;
const cur=M.find(m=>m.id==new URLSearchParams(location.search).get('id'))||M[0];
const draw=()=>{const t=T[lang];document.documentElement.lang=lang;
 $$('[data-i]').forEach(e=>e.textContent=lang=='en'?EN[e.dataset.i]:e.dataset.es);
 $$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang==lang));
 $('#snow').textContent=document.body.classList.contains('nosnow')?t.on:t.off;
 if($('#soon'))$('#soon').innerHTML=M.slice(1,3).map(li).join('');
 if($('#list')){$$('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab==tab));
  const box=(a,b)=>`<div class="empty"><h2>${a}</h2><p class="soft">${b}</p></div>`;
  $('#list').innerHTML=tab=='res'?box(t.nores,t.nores2):page>1?box(t.more,t.nores2):[...new Set(M.map(m=>m.d.slice(0,7)))].map(x=>{const g=M.filter(m=>m.d.startsWith(x));return `<section class="month"><h2>${date(g[0],{month:'long'})} ${x.slice(0,4)}</h2><ul class="duels">${g.map(duel).join('')}</ul></section>`}).join('');
  $('.pager').hidden=tab=='res';$('.pager').style.display=tab=='res'?'none':'';$('#pg').textContent=`${page} / ${PAGES}`;$('#prev').disabled=page==1;$('#next').disabled=page==PAGES}
 if($('#game')){$('#teams').innerHTML=pair(cur,true);$('#tv').innerHTML=tv(cur,true);
  $('#day').textContent=+cur.d.slice(8);$('#month').textContent=lang=='es'?'de '+date(cur,{month:'long'}).toLowerCase():date(cur,{month:'long'});$('#wday').textContent=date(cur,{weekday:'long'});
  $('#round').textContent=`LaLiga, ${t.round.toLowerCase()} ${cur.r}`;$('#stadium').textContent=cur.stadium?`${t.st} ${cur.stadium}`:'';
  $('#time').textContent=cur.k||t.tbc;$('#time').classList.toggle('tbc',!cur.k);$('#tz').textContent=t.sc[0].toUpperCase()+t.sc.slice(1);$('#tz').hidden=!cur.k;
  $('#rest').innerHTML=M.filter(m=>m!=cur).slice(0,3).map(duel).join('');document.title=`${cur.h} - ${cur.a} | Peña Bética Escocesa`}
 const wa=$('#wa');if(wa)wa.href='https://wa.me/?text='+encodeURIComponent(lang=='es'?'Real Betis - Alavés, lunes 4 de enero a las 20:00 (hora de Escocia) en el Polwarth Tavern':'Real Betis - Alavés, Monday 4 January at 20:00 (Scottish time) at the Polwarth Tavern')};
$$('[data-lang]').forEach(b=>b.onclick=()=>{lang=b.dataset.lang;store.set('lang',lang);draw()});
$$('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;page=1;draw()});
if($('#prev')){$('#prev').onclick=()=>{page--;draw()};$('#next').onclick=()=>{page++;draw()}}
if($('#share'))$('#share').onclick=async()=>{const d={title:document.title,url:location.href};try{if(navigator.share)await navigator.share(d);else{await navigator.clipboard.writeText(d.url);$('#said').textContent=T[lang].copied}}catch{}};
if(store.get('snow')=='off')document.body.classList.add('nosnow');
$('#snow').onclick=()=>{store.set('snow',document.body.classList.toggle('nosnow')?'off':'on');draw()};
const c=$('.cloth,.pitch');if(c)for(let i=0;i<22;i++){const f=document.createElement('i'),z=3+i%4*2;f.className='flake';f.style.cssText=`left:${(i*37+6)%100}%;width:${z}px;height:${z}px;animation-duration:${10+i%7}s;animation-delay:${-i*1.4}s`;c.append(f)}
draw();
}

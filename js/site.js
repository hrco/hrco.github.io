{
const $=i=>document.getElementById(i),all=s=>[...document.querySelectorAll(s)],root=document.documentElement;
const mem={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let lang='en',sl=()=>lang==='sl'?1:0;

/* ---------- Content: [English, Slovenian] ---------- */
const projects=[
 ['oldwood','https://oldwood.si','Old Wood',['My first web client: a Slovenian woodcraft maker of vases, bowls and serving boards from reclaimed oak. A shop gallery in six languages.','Moja prva spletna stranka: slovenski mojster, ki iz starega hrasta dela vaze, sklede in deske. Galerija izdelkov v šestih jezikih.']],
 ['qrgen','https://qr.donotpanic.space','qrc-gen',['A free QR code maker. No account, no tracking, PNG and SVG.','Brezplačen generator QR kod. Brez računa in sledenja, PNG in SVG.']],
 ['menumind','https://menumind.donotpanic.online','MenuMind',['Menus for bars, cafes and kiosks: on a phone by QR code and on a TV.','Meniji za bare, kavarne in kioske: na telefonu prek QR kode in na televiziji.']],
 ['sitemind','https://sitemind.donotpanic.online','SiteMind',['A one-page website for a small business. Fill in one form, edit it any time.','Enostranska spletna stran za malo podjetje. Izpolniš en obrazec in jo urejaš, kadar hočeš.']]];
const groups=[['all',['All','Vse']],['fog',['Fog and sunrise','Megla in zora']],['river',['Kolpa','Kolpa']],['winter',['Winter','Zima']],['sea',['Sea and volcanoes','Morje in vulkani']]];
const w=16/9,t=4/3;
const photos=[
 ['k03','fog',w,['Pink fog at dawn. Proof that the atmosphere occasionally produces better colour schemes than any design department.','Rožnata megla ob zori. Dokaz, da atmosfera občasno ustvari boljše barve kot katerikoli oblikovalski oddelek.']],
 ['piran','sea',t,['Piran, Slovenia. A whole town pretending to be a ship.','Piran. Celo mesto, ki se dela, da je ladja.']],
 ['lobos','sea',t,['Lobos island, off Fuerteventura. A volcano, currently off duty.','Otok Lobos pri Fuerteventuri. Vulkan, ki trenutno ne dela.']],
 ['k04','fog',w,['Golden hour meets fog layer. Physics doing what it does best: being consistently photogenic.','Zlata ura sreča meglo. Fizika dela, kar zna najbolje: je dosledno fotogenična.']],
 ['snowriver','winter',w,['The Kolpa under snow, just after seven in the morning. Worth the cold fingers.','Kolpa pod snegom, malo po sedmi zjutraj. Vredno mrzlih prstov.']],
 ['dunes','sea',t,['Corralejo dunes meet the Atlantic. Neither side is backing down.','Sipine Corraleja in Atlantik. Nobeden se ne umakne.']],
 ['k01','river',w,['Rivers meander. Fog settles. The universe continues ignoring our opinions about topology.','Reke vijugajo. Megla se useda. Vesolje še naprej ignorira naša mnenja o topologiji.']],
 ['k24','fog',w,['Sunrise with lens flare included at no extra charge.','Sončni vzhod z odbleskom objektiva brez doplačila.']],
 ['oliva','sea',t,['Hills near La Oliva, Fuerteventura. Mars, but with parking.','Hribi pri La Olivi, Fuerteventura. Mars, samo da lahko parkiraš.']],
 ['k10','river',w,['A small waterfall making a local disturbance in an otherwise calm river. Very relatable.','Majhen slap dela lokalno motnjo v sicer mirni reki. Zelo domače.']],
 ['k12','fog',w,['The valley turned into an ocean of cloud.','Dolina, spremenjena v ocean oblakov.']],
 ['k06','winter',w,['Winter turns the landscape into a study of white versus everything else.','Zima spremeni pokrajino v študijo bele proti vsemu drugemu.']],
 ['k25','fog',w,["The road knows where it's going, which is more than most of us.",'Cesta ve, kam gre, kar je več kot večina od nas.']],
 ['corralejo','sea',t,["Corralejo from the sea side. You can't see the wind, but it's there.",'Corralejo z morske strani. Vetra se ne vidi, je pa tam.']],
 ['k16','river',w,['Camping by the Kolpa. The ancient tradition of sleeping uncomfortably near water continues.','Kampiranje ob Kolpi. Starodavna tradicija neudobnega spanja ob vodi se nadaljuje.']],
 ['k05','fog',w,['Fog trapped between hills like confusion trapped between Monday and coffee.','Megla, ujeta med hribi kot zmeda med ponedeljkom in kavo.']],
 ['k18','river',w,["A river choosing to split. Even water can't always make up its mind.",'Reka se je odločila razcepiti. Tudi voda se včasih ne more odločiti.']],
 ['k08','winter',w,["Winter dusk. Cold doesn't prevent beauty, it just makes photography uncomfortable.",'Zimski mrak. Mraz ne prepreči lepote, samo fotografiranje naredi neudobno.']],
 ['k15','river',w,['Sheep from above, unimpressed by the aerial perspective.','Ovce od zgoraj. Pogled iz zraka jih ne gane.']],
 ['k19','river',w,['A village in the valley. Humans have been building next to water for about as long as they have been building.','Vas v dolini. Ljudje gradijo ob vodi približno tako dolgo, kot sploh gradijo.']],
 ['k22','river',w,['The river from water level. Perspective: changed. Physics: still applies.','Reka z gladine. Perspektiva: spremenjena. Fizika: še vedno velja.']]];
const jobs=[
 [2025,2025.9,['2025','2025'],['Hospitality and activity coordinator','Koordinator gostinstva in aktivnosti'],'Kamp Jankovič, KOLPAS d.o.o.',['Over 50 guests a day on the Kolpa: serving, kayak and SUP trips, river logistics and transport.','Več kot 50 gostov na dan ob Kolpi: strežba, kajaki in supi, logistika na reki in prevozi.']],
 [2023,2026,['2023 to Dec 2025','2023 do dec. 2025'],['Facility and finishing specialist','Zaključna dela in vzdrževanje objektov'],'FM OTiS, Valentin Križan s.p.',['Self-employed floor and wall finishing, from the first talk with the client to the final check.','Samostojna obdelava tal in sten, od prvega pogovora s stranko do končne kontrole.']],
 [2023.33,2023.75,['May to Sep 2023','maj do sep. 2023'],['On-site IT support','IT podpora na lokaciji'],'Microsoft Ljubljana',['Looked after IT inventory and fixed AV conference rooms, without jargon.','Skrb za IT inventar in odprava napak v konferenčnih sobah, brez tehničnega jezika.']],
 [2022,2023.5,['2022 to 2023','2022 do 2023'],['Technical maintenance','Tehnično vzdrževanje'],'LPP Fashion',['Kept more than 20 shops running through a ticketing system and brought in service suppliers.','Vzdrževanje več kot 20 trgovin prek sistema zahtevkov in uvajanje dobaviteljev storitev.']],
 [2020,2023.5,['2020 to 2023','2020 do 2023'],['Computer technician','Računalniški tehnik'],'Valentin Križan s.p.',['Repaired phones and computers, set up small networks and explained every fix in plain words.','Popravila telefonov in računalnikov, manjša omrežja in razlaga v preprostem jeziku.']],
 [2021.92,2022.15,['Dec 2021 to Feb 2022','dec. 2021 do feb. 2022'],['Electrical cabinet assembly','Sestava in vezava elektro omar'],'Elmers d.o.o. / TOBOL GmbH',['Full wiring and assembly from schematics.','Celotna vezava in sestava po shemah.']],
 [2021.33,2021.9,['May to Nov 2021','maj do nov. 2021'],['2D laser operator','Operater 2D laserja'],'Akrapovič d.d.',['Set up and ran the laser, working from technical drawings and G-code.','Nastavitve in upravljanje laserja po tehničnih risbah in G-kodi.']],
 [2013,2020,['2013 to 2020','2013 do 2020'],['Drywall systems and quality control','Suhomontaža in kontrola kakovosti'],'DAMONT d.o.o., Montaža Grabrijan',['Knauf, Armstrong and AMF systems, measuring and quality checks.','Sistemi Knauf, Armstrong in AMF, meritve in kontrola kakovosti.']],
 [2005,2013,['2005 to 2013','2005 do 2013'],['Waiter and shift leader','Natakar in vodja izmene'],'KOLPAS d.o.o., Napoleon Caffe',['Led a team and helped run events for more than 100 guests.','Vodenje ekipe in pomoč pri prireditvah za več kot 100 gostov.']]];

/* ---------- Drawing the lists ---------- */
let group='all',at=0;
const shown=()=>photos.filter(p=>group==='all'||p[1]===group);
const short=s=>s.split(/[.:](?:\s|$)/)[0];
const lists=()=>{const i=sl();
 const cards=projects.map(p=>`<a href="${p[1]}"><img src="img/${p[0]}.webp" width="1200" height="600" alt="${p[2]}" loading="lazy"><div><h3>${p[2]}</h3><p>${p[3][i]}</p></div></a>`).join('');
 $('shots').innerHTML=$('shots2').innerHTML=cards;
 $('filters').innerHTML=groups.map(g=>`<button id="g-${g[0]}" data-g="${g[0]}" aria-pressed="${g[0]===group}">${g[1][i]}</button>`).join('');
 $('gal').innerHTML=shown().map((p,n)=>`<button data-n="${n}" style="--r:${p[2].toFixed(3)}"><img src="img/${p[0]}-s.webp" alt="${p[3][i]}" loading="lazy"><span>${short(p[3][i])}</span></button>`).join('');
 $('jobs').innerHTML=jobs.map(j=>`<div class="job"><div><h3>${j[3][i]}</h3><p class="soft">${j[4]}</p></div><div><div class="when"><span>${j[2][i]}</span></div><div class="bar"><i style="left:${(j[0]-2005)/21*100}%;width:${(j[1]-j[0])/21*100}%"></i></div><p class="soft">${j[5][i]}</p></div></div>`).join('');
};
$('filters').onclick=e=>{const g=e.target.dataset.g;if(g){group=g;lists();$('g-'+g).focus()}};

/* ---------- Full-size photo view ---------- */
const big=$('big'),view=n=>{const s=shown();at=(n+s.length)%s.length;const p=s[at];$('bimg').src=`img/${p[0]}.webp`;$('bimg').alt=$('bcap').textContent=p[3][sl()]};
$('gal').onclick=e=>{const b=e.target.closest('button');if(b){view(+b.dataset.n);big.showModal()}};
$('prev').onclick=()=>view(at-1);$('next').onclick=()=>view(at+1);$('close').onclick=()=>big.close();
big.onkeydown=e=>{if(e.key==='ArrowLeft')view(at-1);if(e.key==='ArrowRight')view(at+1)};
let sx=0;big.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});
big.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)view(at+(d<0?1:-1))});

/* ---------- Pages ---------- */
const pages=['home','photos','work','qr','contact'];
const go=()=>{const h=location.hash.slice(1),p=pages.includes(h)?h:'home';if(big.open)big.close();pages.forEach(x=>$('p-'+x).hidden=x!==p);
 all('nav a').forEach(a=>a.hash==='#'+p?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));scrollTo(0,0)};
addEventListener('hashchange',go);

/* ---------- Reggae, deep space, or drifting between them ---------- */
let timer=0;
const place=()=>$('place').textContent=root.dataset.mode==='space'?['Lobos, Fuerteventura, in space colours','Lobos, Fuerteventura, v barvah vesolja'][sl()]:['Sunrise over the Kolpa, Bela krajina','Zora nad Kolpo, Bela krajina'][sl()];
const tell=()=>$('swarm').contentWindow?.postMessage({to:'swarm',lang,mode:root.dataset.mode},'*');$('swarm').addEventListener('load',tell);
const flip=m=>{root.dataset.mode=m;place();tell()};
const mode=m=>{clearInterval(timer);all('[data-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));
 if(m!=='drift')flip(m);else if(!still)timer=setInterval(()=>flip(root.dataset.mode==='space'?'reggae':'space'),12000);mem.set('mode',m)};
all('[data-m]').forEach(b=>b.onclick=()=>{if(b.dataset.m==='drift')flip(root.dataset.mode==='space'?'reggae':'space');mode(b.dataset.m)});

/* ---------- QR codes ---------- */
// Same engine and shapes as qr.donotpanic.space. Colours come from the mood (--qr, --two).
// The encoder keeps one byte per character, so text goes in as UTF-8 bytes (ž, č, š).
const bytes=s=>String.fromCharCode(...new TextEncoder().encode(s));
const qr=(box,s,shape='rounded',face='')=>{box.replaceChildren();const n=1800;
 new QRCodeStyling({type:'svg',width:n,height:n,margin:face?108:135,data:bytes(s),image:face||undefined,
  qrOptions:{errorCorrectionLevel:face?'Q':'M'},imageOptions:{hideBackgroundDots:true,imageSize:.25,margin:10},
  dotsOptions:{color:'var(--qr)',type:shape},backgroundOptions:{color:'#fff9ee'},
  cornersSquareOptions:{color:'var(--two)',type:shape==='square'?'square':'extra-rounded'},cornersDotOptions:{color:'var(--two)',type:shape==='square'?'square':'dot'}}).append(box);
 const v=box.querySelector('svg');if(v){v.setAttribute('viewBox',`0 0 ${n} ${n}`);v.setAttribute('role','img');v.setAttribute('aria-label',['QR code','QR koda'][sl()])}};
const shapes=[['rounded',['Rounded','Zaobljena']],['dots',['Dots','Pike']],['classy-rounded',['Classy','Elegantna']],['square',['Square','Kvadratna']]];
let shape='rounded';
$('shapes').onclick=e=>{const x=e.target.dataset.s;if(x){shape=x;draw();$('s-'+x).focus()}};
const esc=s=>s.replace(/([\\;,":])/g,'\\$1');
const names={link:['Link or text','Povezava ali besedilo'],wifi:['Wifi name','Ime wifi omrežja'],phone:['Phone number','Telefonska številka']};
const draw=()=>{$('shapes').innerHTML=shapes.map(x=>`<button type="button" id="s-${x[0]}" data-s="${x[0]}" aria-pressed="${x[0]===shape}">${x[1][sl()]}</button>`).join('');const k=$('kind').value,v=$('val').value.trim(),p=$('pass').value;$('pw').hidden=k!=='wifi';$('vl').textContent=names[k][sl()];$('lcap').textContent=$('cap').value;
 if(!v){$('live').textContent=['Type something to see your code.','Nekaj vpiši in koda se pokaže.'][sl()];return}
 qr($('live'),k==='wifi'?`WIFI:T:${p?'WPA':'nopass'};S:${esc(v)};P:${esc(p)};;`:k==='phone'?'tel:'+v.replace(/[^\d+]/g,''):v,shape)};
const put=async(s,o)=>{try{await navigator.clipboard.writeText(s);o.textContent=['Copied','Kopirano'][sl()]}catch{o.textContent=['Copy was blocked by this browser','Brskalnik je preprečil kopiranje'][sl()]}};
$('kind').onchange=()=>{$('val').value='';$('pass').value='';draw();$('val').focus()};
$('f').oninput=draw;
$('f').onsubmit=e=>{e.preventDefault();const s=$('live').querySelector('svg');if(s)put(s.outerHTML.replace(/var\((--\w+)\)/g,(_,n)=>getComputedStyle(root).getPropertyValue(n).trim()),$('said'))};
$('cp').onclick=()=>put('+34631540968',$('cs'));
qr($('q1'),'Sample offer: 10% off today');qr($('q2'),'Sample member card: 0042');
qr($('vc'),'BEGIN:VCARD\r\nVERSION:3.0\r\nN:Križan;Vale\r\nFN:Vale Križan\r\nTEL:+34631540968\r\nEMAIL:valentin.krizan@gmail.com\r\nURL:https://hrco.github.io\r\nEND:VCARD','rounded','img/face.webp');

/* ---------- Language ---------- */
const speak=l=>{lang=l;root.lang=l;all('[data-sl]').forEach(e=>{e.dataset.en??=e.innerHTML;e.innerHTML=l==='sl'?e.dataset.sl:e.dataset.en});
 all('[data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));lists();draw();place();tell();mem.set('language',l)};
all('[data-l]').forEach(b=>b.onclick=()=>speak(b.dataset.l));

/* ---------- The swarm: a flock over the hero that follows the pointer ---------- */
const c=$('flock'),x=c.getContext('2d');let W=0,H=0,raf=0,seen=true,aim=null;
const birds=Array.from({length:70},()=>({x:Math.random(),y:Math.random()*.5,a:Math.random()*6.3,s:.6+Math.random()*.8,p:Math.random()*6.3}));
const size=()=>{const r=Math.min(devicePixelRatio||1,2),nw=c.clientWidth,nh=c.clientHeight;if(!nw)return;if(!W)birds.forEach(b=>{b.x=nw*(.45+b.x*.5);b.y=nh*(.08+b.y*.6);b.vx=1.2;b.vy=0});W=nw;H=nh;c.width=W*r;c.height=H*r;x.setTransform(r,0,0,r,0,0)};
const step=now=>{const T=now/1000,g=aim||{x:W*(.62+.3*Math.sin(T*.21)),y:H*(.3+.16*Math.sin(T*.37))};x.clearRect(0,0,W,H);
 const space=root.dataset.mode==='space';x.strokeStyle='rgba(24,5,14,.85)';x.fillStyle='#ffc08a';x.lineCap='round';
 for(const b of birds){let cx=0,cy=0,ax=0,ay=0,sx=0,sy=0,n=0;
  for(const o of birds){if(o===b)continue;const dx=o.x-b.x,dy=o.y-b.y,d=dx*dx+dy*dy;if(d<4900){n++;cx+=dx;cy+=dy;ax+=o.vx;ay+=o.vy;if(d<420){sx-=dx;sy-=dy}}}
  if(n){b.vx+=cx/n*.0006+(ax/n-b.vx)*.04+sx*.004;b.vy+=cy/n*.0006+(ay/n-b.vy)*.04+sy*.004}
  b.vx+=(g.x-b.x)*.00009;b.vy+=(g.y-b.y)*.00014;const v=Math.hypot(b.vx,b.vy)||1,k=Math.min(Math.max(v,.9),2.2)/v;b.vx*=k;b.vy*=k;b.x+=b.vx;b.y+=b.vy;
  const z=5*b.s;if(space){x.globalAlpha=.55+.45*Math.sin(T*2+b.p);x.beginPath();x.arc(b.x,b.y,1.1+b.s,0,6.3);x.fill()}
  else{const f=Math.sin(T*9*b.s+b.p)*z*.7;x.globalAlpha=1;x.lineWidth=1.2+b.s*.7;x.beginPath();x.moveTo(b.x-z,b.y-f);x.quadraticCurveTo(b.x-z*.4,b.y-z*.25,b.x,b.y);x.quadraticCurveTo(b.x+z*.4,b.y-z*.25,b.x+z,b.y-f);x.stroke()}}
 x.globalAlpha=1};
const run=now=>{raf=0;if(!W)size();if(W)step(now);if(!still&&seen&&!document.hidden)raf=requestAnimationFrame(run)};
const wake=()=>{if(!raf)raf=requestAnimationFrame(run)};
const ro=new ResizeObserver(()=>{size();wake()});ro.observe(c);
const io=new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)wake()});io.observe(c);
document.addEventListener('visibilitychange',wake);
c.parentElement.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();aim={x:e.clientX-r.left,y:e.clientY-r.top}});
c.parentElement.addEventListener('pointerleave',()=>aim=null);

const first=mem.get('language')||((navigator.language||'').startsWith('sl')?'sl':'en');
speak(first==='sl'?'sl':'en');
const m0=mem.get('mode');mode(['reggae','space','drift'].includes(m0)?m0:'drift');
go();
}

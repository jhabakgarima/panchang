const $=q=>document.querySelector(q),get=k=>JSON.parse(localStorage.getItem(k)||'0'),save=(k,v)=>localStorage.setItem(k,JSON.stringify(v)),today=()=>Math.floor((Date.now()+330*60000)/day)*day
let hi=get('hi'),city=get('city'),saved=get('saved')||[],mil=get('mil'),date=today(),month=date,page=0
const tr=(a,b)=>hi?b:a,fmt=(t,o)=>new Date(t).toLocaleDateString(tr('en-IN','hi-IN'),{timeZone:'UTC',...o}),full=t=>fmt(t,{day:'numeric',month:'long',year:'numeric',weekday:'long'})
const paths={pin:'M12 22S4 14 4 9a8 8 0 1 1 16 0q0 5-8 13M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',down:'M6 9l6 6 6-6',prev:'M15 6l-6 6 6 6',next:'M9 6l6 6-6 6',mark:'M6 3h12v18l-6-4-6 4Z',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',cal:'M3 5h18v16H3zM7 3v4M17 3v4M3 10h18M8 15h2M14 15h2',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M4 20l2-2M18 6l2-2',rise:'M2 18h20M5 21h14M6 18a6 6 0 0 1 12 0M2 11l2 2M20 13l2-2M12 9V2M9 5l3-3 3 3',set:'M2 18h20M5 21h14M6 18a6 6 0 0 1 12 0M2 11l2 2M20 13l2-2M12 9V2M9 6l3 3 3-3',lotus:'M12 20Q3 13 12 2Q21 13 12 20ZM12 20Q3 20 3 6L8 9M12 20Q21 20 21 6L16 9M4 13L.6 12Q2 22 12 20Q22 22 23.4 12L20 13M7 23L12 20L17 23'}
function icon(k,f=false){return '<svg aria-hidden="true" viewBox="0 0 24 24"><path stroke-width="'+(k=='lotus'?.95:1.6)+'" fill="'+(f?'currentColor':'none')+'" d="'+paths[k]+'"/></svg>'}
function btn(txt,fn,cls='',alt=''){return '<button class="'+cls+'" onclick="'+fn+'" '+(alt?'aria-label="'+alt+'" title="'+alt+'"':'')+'>'+txt+'</button>'}
const masters=['Adinath (Rishabhdev)','Ajitnath','Sambhavnath','Abhinandan Swami','Sumatinath','Padmaprabha','Suparshvanath','Chandraprabha','Suvidhinath','Shitalnath','Shreyansnath','Vasupujya','Vimalnath','Anantnath','Dharmanath','Shantinath','Kunthunath','Aranath','Mallinath','Munisuvrat Swami','Naminath','Neminath','Parshvanath','Mahavir Swami']
const mastersHi='आदिनाथ (ऋषभदेव)|अजितनाथ|संभवनाथ|अभिनंदन स्वामी|सुमतिनाथ|पद्मप्रभ|सुपार्श्वनाथ|चंद्रप्रभ|सुविधिनाथ|शीतलनाथ|श्रेयांसनाथ|वासुपूज्य|विमलनाथ|अनंतनाथ|धर्मनाथ|शांतिनाथ|कुंथुनाथ|अरनाथ|मल्लिनाथ|मुनिसुव्रत स्वामी|नमिनाथ|नेमिनाथ|पार्श्वनाथ|महावीर स्वामी'.split('|')
function label(i){return tr('Shri '+masters[Math.floor(i/5)],'श्री '+mastersHi[Math.floor(i/5)])}
function rite(i){return tr(['Chyavan','Janma','Diksha','Keval Gyan','Moksha'][i%5]+' Kalyanak',['च्यवन','जन्म','दीक्षा','केवलज्ञान','मोक्ष'][i%5]+' कल्याणक')}
function mas(k,h){return (h?'चैत्र वैशाख ज्येष्ठ आषाढ़ श्रावण भाद्रपद आश्विन कार्तिक मार्गशीर्ष पौष माघ फाल्गुन':'Chaitra Vaishakh Jyeshtha Ashadh Shravan Bhadrapad Ashwin Kartik Margashirsha Paush Magh Phalgun').split(' ')[Math.floor(k/30)]}
function mname(t,h=hi){return (t>=Date.UTC(2026,4,2)&&t<Date.UTC(2026,5,1)?(h?'अधिक ':'Adhik '):'')+mas(lunar(t),h)}
function phase(k,h){return k%30<15?(h?'वदी':'Vadi'):(h?'सुदी':'Sudi')}
function desc(k,h){return phase(k,h)+' '+(k%15+1)}
function name(t,h=hi,short=false){
let k=lunar(t),n=k%15,v=(h?'प्रतिपदा द्वितीया तृतीया चतुर्थी पंचमी षष्ठी सप्तमी अष्टमी नवमी दशमी एकादशी द्वादशी त्रयोदशी चतुर्दशी पूर्णिमा':'Pratipada Dwitiya Tritiya Chaturthi Panchami Shashthi Saptami Ashtami Navami Dashami Ekadashi Dwadashi Trayodashi Chaturdashi Purnima').split(' ')[n]
if(k%30===14)v=h?'अमावस्या':'Amavasya'
return short?desc(k,h):mname(t,h)+' '+phase(k,h)+' '+v
}
function discrepancy(t){
return iso(t)==='2027-04-19'?'<p class=summary>'+tr('Mahavir Janma Kalyanak falls on Sudi 13. On 19 April it ends in the early morning, so the calendar lists Sudi 14.','महावीर जन्म कल्याणक सुदी 13 को है। 19 अप्रैल को यह तिथि प्रातः समाप्त होती है, इसलिए पंचांग में सुदी 14 है।')+' <a target=_blank rel=noopener href="https://www.drikpanchang.com/hindu-saints/mahavir/mahavir-jayanti.html?year=2027">Drik Panchang ↗</a></p>':''
}
function eventList(t){
return discrepancy(t)+events(t).map(i=>'<div class=event>'+icon('lotus')+'<div><b>'+label(i)+'</b><div>'+rite(i)+' · '+mas(rites[i],hi)+' '+desc(rites[i],hi)+'</div></div></div>').join('')
}
function monthTitle(first,end){return [...new Set(Array.from({length:(end-first)/day},(_,i)=>mname(first+i*day,true)))].join(' – ')}
function inspectDate(t){
let el=$('#details'),[r,e]=solar(t,city)
el.innerHTML='<div class=title><b>'+full(t)+'</b>'+btn('×','this.closest(&quot;dialog&quot;).close()','close',tr('Close','बंद करें'))+'</div><h2>'+name(t)+'</h2><p>'+name(t,!hi)+'</p><div class=summary>'+cities[city][+hi]+' · '+tr('Sunrise','सूर्योदय')+' '+time(r)+' · '+tr('Sunset','सूर्यास्त')+' '+time(e)+'<br>'+solarLabel(t)+'</div>'+(eventList(t)||'<p>'+tr('No Kalyanak listed for this date.','इस दिन कोई कल्याणक सूचीबद्ध नहीं है।')+'</p>')+btn(tr('Open daily Panchang','दैनिक पंचांग खोलें'),'openDay('+t+')','solid')
el.showModal()
}
function openDay(t){$('#details').close();choose(t);scrollTo(0,0)}
function upcoming(t){for(let d=t+day;d<t+60*day;d+=day)if(events(d).length)return d}
function focusDay(t){
let next=events(t).length?t:upcoming(t)
if(!next)return ''
return '<article class=focus><div class=row><h2>'+tr(t==next?'Kalyanak':'Next Kalyanak',t==next?'कल्याणक':'अगला कल्याणक')+'</h2>'+btn(fmt(next,{day:'numeric',month:'long',year:'numeric'})+' ›','inspectDate('+next+')','link')+'</div>'+eventList(next)+'</article>'
}
function directory(){
return '<article class=directory><h2>'+tr('24 Tirthankars · Panch Kalyanak','२४ तीर्थंकर · पंच कल्याणक')+'</h2><p>'+tr('Select a Tirthankar to see all five tithis and their 2027 dates.','पाँचों तिथियाँ और 2027 की तारीखें देखने के लिए तीर्थंकर चुनें।')+'</p>'+masters.map((_,n)=>'<details><summary>'+(n+1)+'. '+label(n*5)+'</summary>'+Array.from({length:5},(_,j)=>{
let i=n*5+j,k=rites[i],dates=recorded.get(i).filter(d=>new Date(d).getUTCFullYear()==2027)
return '<div class="row item"><div>'+rite(i)+'<small>'+mas(k,hi)+' '+desc(k,hi)+'</small></div><div>'+dates.map(d=>btn(fmt(d,{day:'numeric',month:'short'})+' ›','inspectDate('+d+')','link')).join('')+'</div></div>'
}).join('')+'</details>').join('')+'</article>'
}
function solarLabel(t){if(table(t))return 'Jain Panchang · Mumbai IST';return published[city][iso(t)]?tr('Published times · Timeanddate','प्रकाशित समय · Timeanddate'):tr('Calculated · Astronomy Engine','गणना · Astronomy Engine')}
function sourceNote(t){
if(page===5)return ''
if(table(t)&&[0,4].includes(page))return '<div class=note><a target=_blank rel=noopener href="'+scheduleLink(t)+'">Jain Panchang · Mumbai ↗</a> · '+tr('Shwetambar dates may differ from the Khartargachh edition.','श्वेतांबर तिथियाँ खरतरगच्छ पंचांग से भिन्न हो सकती हैं।')+'</div>'

let y=new Date(page===1?month:t).getUTCFullYear(),pub=published[city][iso(t)]
return '<div class=note>'+tr('Sunrise & sunset · ','सूर्योदय और सूर्यास्त · ')+(page===0?(pub?tr('Published times','प्रकाशित समय'):tr('Calculated for the city centre with Astronomy Engine','एस्ट्रोनॉमी इंजन द्वारा शहर के केंद्र के लिए गणना')):tr('See individual dates for sources','स्रोत के लिए तारीख चुनें'))+' (IST) · <a href="'+sources[city].replace('/astronomy/','/sun/')+'?month='+(new Date(t).getUTCMonth()+1)+'&year='+y+'" target=_blank rel=noopener>Timeanddate ↗</a><br>'+tr('Vadi first, then Sudi. Shwetambar dates may differ from the Khartargachh edition. Unlisted tithis are calculated.','पहले वदी, फिर सुदी। श्वेतांबर की तिथियाँ खरतरगच्छ पंचांग से भिन्न हो सकती हैं। असूचीबद्ध तिथियाँ गणना पर आधारित हैं।')+' <a href="https://jainpanchang.app/calendar/'+(page==3?2027:y===2026||y===2028?y:2027)+'" target=_blank>Jain Panchang ↗</a> · <a href="https://www.onlinejainpathshala.com/jain-dharshan/jain-panchang" target=_blank>Online Jain Pathshala ↗</a></div>'
}
function time(v){let m=Math.round(v),h=Math.floor(m/60);return String(mil?h:h%12||12).padStart(2,'0')+':'+String(m%60).padStart(2,'0')+(mil?'':h>=12?' PM':' AM')}
function choose(t){month=date=t;if(page!==4&&page!==5)page=0;render()}
function toggle(t){saved=saved.includes(t)?saved.filter(v=>v!=t):saved.concat(t).sort();save('saved',saved);render()}
function move(n){let d=new Date(month);month=Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+n,1);render()}
function view(p){page=p;month=date;render()}
function arrows(fn,body=''){return btn(icon('prev'),fn+'(-1)','',''+tr('Previous','पिछला'))+body+btn(icon('next'),fn+'(1)','',tr('Next','अगला'))}
function shift(n){choose(date+n*day)}
function calendar(){
let d=new Date(month),first=Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),1),start=first-new Date(first).getUTCDay()*day,end=Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,1)
let grid=tr('Sun Mon Tue Wed Thu Fri Sat','रवि सोम मंगल बुध गुरु शुक्र शनि').split(' ').map(v=>'<small>'+v+'</small>').join('')
for(let t=start;t<end||(t-start)%(7*day);t+=day)grid+=btn(new Date(t).getUTCDate()+(page?'<span>'+name(t,hi,true)+'</span>':''),'inspectDate('+t+')',(t==date?'selected':t<first||t>=end?'muted':t==today()?'current':'')+(saved.includes(t)?' has':'')+(events(t).length?' feast':''),full(t)+' • '+name(t)+(events(t).length?' • '+events(t).map(i=>label(i)+' '+rite(i)).join(', '):''))
return '<article class="'+(page?'wide':'')+'"><div class=title><h2>'+icon('cal')+fmt(month,{month:'long',year:'numeric'})+'<small>'+monthTitle(first,end)+'</small></h2><div class=row>'+arrows('move')+'</div></div><div class=grid>'+grid+'</div><div class=legend>✦ '+tr('Kalyanak · Tap a date for details','कल्याणक · विवरण के लिए तारीख चुनें')+'</div></article>'}
function daily(){
let [r,e]=solar(date,city),q=(e-r)/4,labels=tr('Navkarshi Porsi Sadh-Porsi Purimaddh Avadh Sunset','नवकारसी पोरसी साढ़पोरसी पुरिमड्ढ अवढ सूर्यास्त').split(' ')
return '<section class=hero><div class=eyebrow>'+mname(date)+' · '+mname(date,!hi)+'</div><h1>'+name(date).slice(mname(date).length+1)+'</h1><div class=sub>'+name(date,!hi)+'</div><div class=sun>'+icon('rise')+'<div><small>'+tr('Sunrise','सूर्योदय')+'</small>'+time(r)+'</div><span></span>'+icon('set')+'<div><small>'+tr('Sunset','सूर्यास्त')+'</small>'+time(e)+'</div></div><small class=solarSource>'+solarLabel(date)+'</small>'+btn(icon('mark',saved.includes(date)),'toggle(date)','mark',saved.includes(date)?tr('Remove date','हटाएँ'):tr('Save date','सहेजें'))+'</section>'+focusDay(date)+'<div class=panels>'+timings()+calendar()+'</div>'}
function pick(){ $('input').valueAsNumber=date;$('dialog button').textContent=tr('Go to date','तिथि देखें');$('dialog').showModal()}
$('form').onsubmit=()=>choose($('input').valueAsNumber)
function render(){moons.clear();
document.body.classList.toggle('dark',!!get('theme'));document.documentElement.lang=tr('en','hi')
$('header').innerHTML='<div class=prayer><span lang=hi>॥ श्री पार्श्वनाथाय नमः ॥</span><button id=theme onclick="switchTheme()"></button></div><div class=bar><div class=brand>'+icon('lotus')+'<div>'+tr('Khartargachh','खरतरगच्छ')+'<small>'+tr('Jain Panchang','जैन पंचांग')+'</small></div></div><nav>'+[tr('Daily Panchang','दैनिक पंचांग'),tr('Calendar','कैलेंडर'),tr('Saved','सहेजे हुए'),tr('Kalyanak','कल्याणक'),tr('Pachkhan','पच्चक्खाण'),tr('Niyamawali','नियमावली')].map((x,i)=>btn(x,'view('+i+')',page==i?'on':'')).join('')+'</nav><div class=controls><label>'+icon('pin')+'<span>'+cities[city][+hi]+'</span>'+icon('down')+'<select aria-label="'+tr('City','शहर')+'" onchange="city=+this.value;save(\'city\',city);render()">'+cities.map((v,i)=>'<option '+(city==i?'selected':'')+' value='+i+'>'+v[+hi]+'</option>').join('')+'</select></label>'+btn(tr('हिन्दी','English'),'hi=!hi;save(\'hi\',hi);render()','outline')+'</div></div>'
themeTitle();$('main').innerHTML=(page===0?welcome():'')+'<div class="row tools"><div class=row>'+arrows('shift',btn('<strong>'+fmt(date,{weekday:innerWidth<620?'short':'long',day:'numeric',month:innerWidth<620?'short':'long',year:'numeric'})+'</strong>','pick()','date'))+'</div>'+btn(tr('Today','आज'),'choose(today())','today')+'</div>'+(page==0?daily():page==1?calendar():page==3?directory():page==4?pach():page==5?journal():'<article><h2>'+icon('mark')+tr('Saved dates','सहेजी गई तिथियाँ')+'</h2>'+(saved.length?saved.map(t=>'<div class="row saved">'+btn(full(t)+' · '+name(t),'choose('+t+')')+btn(icon('mark',true),'toggle('+t+')','',tr('Remove','हटाएँ'))+'</div>').join(''):'<p>'+tr('Tap the bookmark on a daily Panchang to save that date on this device.','तिथि सहेजने के लिए दैनिक पंचांग पर बुकमार्क दबाएँ।')+'</p>')+'</article>')+sourceNote(date);if(page===5)progress()
}
render()

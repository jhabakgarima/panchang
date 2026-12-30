const mumbaiTimes={"2026-12-30":[432,480,596,678,760,924,1041,1089],"2026-12-31":[432,480,596,678,760,925,1042,1090],"2026-12-29":[431,479,595,678,760,924,1040,1088],"2026-12-27":[430,478,594,676,758,922,1039,1087],"2026-12-28":[431,479,595,677,759,924,1040,1088],"2027-01-01":[432,480,597,679,761,925,1042,1090],"2027-01-02":[433,481,597,679,762,926,1043,1091],"2027-01-05":[434,482,598,681,763,928,1045,1093],"2027-01-04":[433,481,598,680,762,927,1044,1092],"2027-01-03":[433,481,597,680,762,926,1043,1091],"2027-01-07":[434,482,599,681,764,928,1046,1094],"2027-01-09":[434,482,599,682,764,929,1047,1095],"2027-01-06":[434,482,599,681,763,928,1045,1093],"2027-01-10":[435,483,600,683,765,930,1048,1096],"2027-01-08":[434,482,599,682,764,929,1047,1095]}
function table(t){return city==0&&mumbaiTimes[iso(t)]}
function schedule(t){
 if(table(t))return table(t)
 let [r,e]=solar(t,city),q=(e-r)/4
 return [r,r+48,r+q,r+1.5*q,r+2*q,r+3*q,e-48,e]
}
function scheduleLink(t){return 'https://jainpanchang.app/tithi/'+iso(t)}
const gurus=['guru1.webp','guru2.webp','guru3.jpeg']
function showGuru(i){
 let el=$('#details')
 el.innerHTML='<div class=photo>'+btn('×','this.closest(&quot;dialog&quot;).close()','close',tr('Close','बंद करें'))+'<img alt="गुरुदेव '+(i+1)+'" src="'+gurus[i]+'"></div>'
 el.showModal()
}
function welcome(){
 return '<section class=welcome><div><h2>Jai Jinendra Garima</h2><div class=shortcuts>'+btn(tr('Pachkhan','पच्चक्खाण'),'view(4)','outline')+btn(tr('Daily Niyamawali','दैनिक नियमावली'),'view(5)','solid')+'</div></div><div class=portraits>'+gurus.map((src,i)=>btn('<img alt="गुरु '+(i+1)+'" src="'+src+'">','showGuru('+i+')')).join('')+'</div></section>'
}
function switchTheme(){
 let dark=document.body.classList.toggle('dark');save('theme',dark);themeTitle()
}
function themeTitle(){
 let b=$('#theme'),dark=document.body.classList.contains('dark')
 b.innerHTML=(dark?icon('sun'):'<svg viewBox="0 0 24 24"><path d="M21 14A9 9 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z"/></svg>')+(dark?tr('Light','लाइट'):tr('Dark','डार्क'))
 b.setAttribute('aria-pressed',dark)
}
const taps=['नवकारसी','पोरसी','पुरिमड्ढ','बियासणा','एकासणा','नीवि','आयंबिल','उपवास']
const groups=[
['धार्मिक आराधना एवं स्वाध्याय',['राई / देवसी प्रतिक्रमण','राई','देवसी'],['तपश्चर्या (1–8)','tap'],['प्रभु दर्शन','प्रातः','सायं'],['ध्यान – संख्या (प्रति 10 मिनट)','count'],['मौन साधना','hours'],'ज्ञान के उपकरण नीचे रखना',['नवीन गाथाओं का अभ्यास','count'],['प्रवचन / स्वाध्याय श्रवण','hours'],['स्वाध्याय क्लास के नोट्स','hours'],'सूत्रों का पुनरावर्तन',['माला जाप','mins']],
['आचरण एवं विवेक','नीचे देखकर चलना','फ्रिज की वस्तु निर्धारित समय से पूर्व वापरना','फलादि 48 मिनट से पूर्व वापरना','बोलकर विशेष भिक्षा बनवाना','वस्तु को घसीटकर / फेंककर देना','बड़ों के प्रति आदरभाव नहीं रखना','छोटों के प्रति स्नेहभाव नहीं रखना'],
['आहार संबंधी विवेक','अभक्ष्य आहार वापरना','भोजन करते समय बातचीत करना','भोजन में संयोजना करना','भोजन की निंदा / प्रशंसा करना'],
['दैनिक चर्या एवं संयम',['सामायिक','count'],['दिन में सोना','hours'],'रात्रि में 8:30 बजे से पूर्व सोना','टेका लेकर बैठना',['Screen time','time'],['Calls','time'],['जैनेतर पुस्तकों का पठन','time'],'राजकथा / देशकथा']]
const key=()=> 'niyam-v1-'+iso(date)
let records={},dirty=false
const unit={count:'संख्या',hours:'घंटे',mins:'मिनट'}
function yesno(id,title){
 return '<div class=yn role=group aria-label="'+title+'">'+tr(['Yes','No','Partially'],['हाँ','नहीं','आंशिक']).map((x,j)=>'<button type=button data-choice="'+j+'" aria-pressed="'+(records[id]===String(j))+'" onclick="selectStatus(this,\''+id+'\')">'+x+'</button>').join('')+'</div>'
}
function selectStatus(b,id){
 let val=b.getAttribute('aria-pressed')==='true'?'':b.dataset.choice
 for(let el of b.parentNode.children)el.setAttribute('aria-pressed',el.dataset.choice===val)
 update(id,val)
}
function update(id,value){
 if(value==='')delete records[id];else records[id]=value
 try{save(key(),records);dirty=false}catch{dirty=true}
 progress()
}
function progress(){
 let n=Object.keys(records).filter(k=>!k.endsWith('v')).length
 $('#status').textContent=dirty?'सेव नहीं हुआ · ब्राउज़र स्टोरेज जाँचें':n+' / 32 दर्ज · '+(n?'इस ब्राउज़र में सहेजा गया':'इस ब्राउज़र में स्वतः सेव होगा')
 $('#done').value=n
}
function track(input,id){
 let valid=input.validity.valid
 if(valid)update(id,input.value)
 else {input.reportValidity();$('#status').textContent='अमान्य संख्या · बदलाव सेव नहीं हुआ'}
}
function field(id,title,kind){
 let v=records[id]??''
 if(kind==='tap')return '<select aria-label="तपश्चर्या" onchange="update(\''+id+'\',this.value)">'+['— चुनें —','कोई नहीं',...taps.map((t,i)=>(i+1)+'. '+t)].map((t,i)=>'<option value="'+(i?i-1:'')+'" '+(i&&v==String(i-1)?'selected':'')+'>'+t+'</option>').join('')+'</select>'
 if(kind==='time')return '<div class=duration>'+['घंटे','मिनट'].map((u,i)=>'<div><input type=number inputmode=numeric min=0 max='+(i?59:24)+' placeholder="—" aria-label="'+title+' '+u+'" value="'+(v===''?'':i?v%60:Math.floor(v/60))+'" oninput="duration(this,\''+id+'\')">'+u+'</div>').join('')+'</div>'
 if(kind)return '<div class=number><input type=number min=0 '+(kind=='hours'?'max=24 step=any inputmode=decimal':(kind=='mins'?'max=1440 ':'')+'inputmode=numeric')+' placeholder="—" aria-label="'+title+' '+unit[kind]+'" value="'+v+'" oninput="track(this,\''+id+'\')">'+unit[kind]+'</div>'
 return yesno(id,title)
}
function duration(input,id){
 let [a,b]=input.closest('.duration').querySelectorAll('input')
 let n=Number(a.value)*60+Number(b.value)
 for(let f of [a,b])f.setCustomValidity(n>1440?'अधिकतम 24 घंटे':'')
 for(let f of [a,b])if(!f.validity.valid){f.reportValidity();$('#status').textContent='समय जाँचें · बदलाव सेव नहीं हुआ';return}
 update(id,a.value===''&&b.value===''?'':String(n))
}
function journal(){
 records=get(key())||{};dirty=false
 return '<article class=journal lang=hi><h2>दैनिक नियम एवं आत्मनिरीक्षण</h2><p>'+name(date,true)+' · '+fmt(date,{day:'numeric',month:'long',year:'numeric'})+'</p><p>'+tr('Answer each statement as written. Tap again to clear. Amounts and durations are recorded separately.','हर कथन का उत्तर जैसा लिखा है वैसा दें। दोबारा दबाकर चयन हटाएँ। संख्या और समय अलग दर्ज होते हैं।')+'</p><div class=meter><div id=status aria-live=polite></div><progress id=done max=32></progress></div>'+groups.map(([heading,...rows],g)=>'<section><h3>'+heading+'</h3>'+rows.map((r,i)=>{
 let [title,k,k2]=typeof r==='string'?[r]:r,id=g+'-'+i
 return '<div class=entry><span>'+title+'</span>'+(k2?'<div>'+[k,k2].map((txt,n)=>'<div class=pair>'+txt+yesno(id+n,title+' '+txt)+'</div>').join('')+'</div>':'<div class=answer>'+yesno(id,title)+(k?field(id+'v',title,k):'')+'</div>')+'</div>'
 }).join('')+'</section>').join('')+'<p>राई / देवसी और प्रातः / सायं की प्रविष्टियाँ अलग-अलग गिनी जाती हैं।</p></article>'
}
const pachUrl='https://jainpanchang.app/pachakkhan'
function timings(){
 let values=schedule(date).slice(1),items=tr(['Navkarsi','Porsi','Sadh Porsi','Purimaddh','Avadh','Chovihar','Sunset'],['नवकारसी','पोरसी','साढ़पोरसी','पुरिमड्ढ','अवड्ढ','चौविहार','सूर्यास्त'])
 return '<article class=timings><div class=title><h2>'+icon('clock')+tr('Pachkhan Timings','पच्चक्खाण समय')+'</h2>'+btn(mil?'24 h':'12 h','mil=!mil;save(\'mil\',mil);render()','clock')+'</div>'+items.map((x,i)=>'<div class="row time"><div>'+icon(i===0?'rise':i>=4?'set':'sun')+x+'</div><b>'+time(values[i])+'</b></div>').join('')+'<div class=legend>'+(table(date)?'<a target=_blank rel=noopener href="'+scheduleLink(date)+'">Jain Panchang · Mumbai IST ↗</a>':tr('Local calculation · Navkarsi is 48 minutes after sunrise. Porsi is one quarter of daylight after sunrise.','स्थानीय गणना · सूर्योदय के 48 मिनट बाद नवकारसी और दिन के एक चौथाई भाग के बाद पोरसी।'))+'</div>'+(page===0?btn(tr('Pachkhan text & audio','पच्चक्खाण पाठ और ऑडियो')+' ›','view(4)','link'):'')+'</article>'
}
function pach(){
 const sections=[
 ['प्रभात','नवकारशी-पोरसी-साद्धपोरसी-पुरिमद्ध-अवद्ध','आयंबिल-निवि-एकासणु-बियासणु','चौविहार-तिविहार उपवास'],
 ['संध्या','पाणहार','देसावगासियं','मुट्ठिसहिअं अभिग्गहं','चउविहार-तिविहार-दुविहार']]
 return '<div class="panels pach"><article><h2>'+tr('Pachkhan','पच्चक्खाण')+'</h2><p>'+tr('Choose a sutra to read the original on Jain Panchang.','जैन पंचांग पर मूल पाठ पढ़ने के लिए सूत्र चुनें।')+'</p>'+sections.map(([h,...texts])=>'<h3>'+h+'</h3>'+texts.map(x=>'<a target=_blank rel="noopener noreferrer" href="'+pachUrl+'#:~:text='+encodeURIComponent(x)+'">'+x.replaceAll('-',' · ')+' ↗</a>').join('')).join('')+'<a class=solid target=_blank rel=noopener href="'+pachUrl+'#:~:text='+encodeURIComponent('ऑडियो पच्चक्खाण')+'">'+tr('Listen to morning & evening Pachkhans','प्रातः और संध्या के पच्चक्खाण सुनें')+' ↗</a><details><summary>'+tr('Read here · Jain Panchang','यहीं पढ़ें · जैन पंचांग')+'</summary><iframe loading=lazy title="पच्चक्खाण" referrerpolicy=no-referrer src="'+pachUrl+'"></iframe></details></article>'+timings()+'</div>'
}

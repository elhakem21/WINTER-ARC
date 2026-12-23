'use strict';
const KEY = 'winter-arc-arabic-v3';
const plan = {
  A: [
    ['العقلة','٣ × ٣','للظهر والذراعين؛ لا تؤدِّها إلا على عارضة مثبتة وآمنة تماماً.'],
    ['الضغط العادي','٣ × ١٠–١٢','حافظ على استقامة الجسم وتحكم في النزول.'],
    ['ضغط الكتف المائل','٣ × ٦','لا تدع الرأس يهبط بعنف، وتوقف عند فقدان التحكم.'],
    ['القرفصاء','٣ × ١٥','انزل بقدر ما تسمح به حركتك المريحة.'],
    ['رفع الركبتين مستلقياً','٣ × ١٢','ارفع الركبتين بتحكم ومن دون تأرجح.'],
    ['الثبات الأمامي','٢ × ٣٠ ثانية','حافظ على الحوض والجذع في خط واحد.']
  ],
  B: [
    ['العقلة','٤ × ٢','للظهر والقبضة؛ على عارضة آمنة ومعتمدة فقط.'],
    ['الضغط الضيق','٢ × ٨','حافظ على الرسغين في وضع مريح.'],
    ['الضغط الواسع','٢ × ٨','استخدم مدى حركة مريحاً وتحكماً كاملاً.'],
    ['الاندفاع الخلفي','٢ × ١٠ لكل ساق','حافظ على التوازن وثبات الركبة.'],
    ['رفع الحوض','٢ × ١٢','ارفع الحوض واضغط العضلات لحظة في الأعلى.'],
    ['رفع السمانة','٣ × ١٥','توقف لحظة في الأعلى ثم انزل ببطء.'],
    ['الثبات بوضعية الجسم المجوف','٢ × ٢٠ ثانية','قرّب أسفل الظهر من الأرض.']
  ],
  S: [
    ['تحكم لوح الكتف','٢ × ٦','على عارضة آمنة فقط؛ تخطَّ التمرين إن لم تتأكد من ثباتها.'],
    ['ثبات وضعية الضغط المائل','٣ × ٢٠ ثانية','تهيئة تدريجية لتوازن اليدين.'],
    ['ثبات الجسم بوضعية الثنية','٣ × ٥–١٠ ثوانٍ','على الأرض، ومن دون ألم في الرسغ.'],
    ['مرونة الرسغ والكتفين','٣–٥ دقائق','حركة لطيفة دون إجبار المفاصل.']
  ],
  R: []
};
const weekdays = [['اليوم الأول','قوة أ'],['اليوم الثاني','مهارات'],['اليوم الثالث','قوة ب'],['اليوم الرابع','راحة'],['اليوم الخامس','قوة أ أو ب بالتناوب'],['اليوم السادس','مهارات'],['اليوم السابع','راحة']];
const taunts = [
  'هل جئت لتتغير، أم لتجمع أعذاراً جديدة؟',
  'عضلاتك لا تقرأ نواياك. إنها ترى ما تفعله فقط.',
  'توقفت اليوم؟ لا بأس. فقط لا تكذب على نفسك وتسمّه تقدماً.',
  'المرآة لا تهتم بخططك. أعطها دليلاً.',
  'تريد هيئة المقاتل؟ ابدأ بالتوقف عن التفاوض مع المنبّه.',
  'الكسل بارع في كتابة الأعذار. كن أبرع منه في إغلاق فمه.'
];
const $ = id => document.getElementById(id);
function todayString(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function validDate(s){return typeof s==='string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(new Date(`${s}T00:00:00`).getTime());}
function blankState(){return {startDate:todayString(),completed:{},measurements:[]};}
function loadState(){try{const raw=localStorage.getItem(KEY);if(!raw)return blankState();const x=JSON.parse(raw);if(!x||typeof x!=='object')return blankState();return {startDate:validDate(x.startDate)?x.startDate:todayString(),completed:x.completed&&typeof x.completed==='object'?x.completed:{},measurements:Array.isArray(x.measurements)?x.measurements.filter(m=>m&&validDate(m.date)):[]};}catch{return blankState();}}
let state=loadState();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));return true;}catch{toast('تعذر الحفظ. تحقق من مساحة التخزين في المتصفح.');return false;}}
function dateOnly(s){const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d);}
function dayNumber(){const diff=Math.floor((dateOnly(todayString())-dateOnly(state.startDate))/86400000);return Math.max(1,Math.min(100,diff+1));}
function completedDays(){return Object.entries(state.completed).filter(([k,v])=>/^\d+$/.test(k)&&v===true&&Number(k)>=1&&Number(k)<=100).length;}
function sessionFor(day){const slot=((day-1)%7)+1,week=Math.floor((day-1)/7);if(slot===1)return week%2===0?'A':'B';if(slot===2||slot===6)return 'S';if(slot===3)return week%2===0?'B':'A';if(slot===5)return week%2===0?'A':'B';return 'R';}
function sessionName(code){return ({A:'قوة أ',B:'قوة ب',S:'مهارات الكاليسثينكس',R:'استشفاء وراحة'})[code];}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function exercisesHTML(code){const arr=plan[code];if(!arr.length)return '<div class="rest-message"><strong>اليوم للاستشفاء.</strong><p>اكتفِ بالمشي الخفيف أو الحركة اللطيفة الاختيارية. لا توجد حصة قوة اليوم.</p></div>';return arr.map((x,i)=>`<div class="exercise"><span class="exercise-no">${String(i+1).padStart(2,'0')}</span><div><span class="exercise-name">${x[0]}</span><span class="exercise-note">${x[2]}</span></div><span class="exercise-dose">${x[1]}</span></div>`).join('');}
function streak(){let n=0,d=dayNumber();if(!state.completed[d])return 0;for(let i=d;i>=1&&state.completed[i];i--)n++;return n;}
function renderHome(){const d=dayNumber(),code=sessionFor(d),done=completedDays(),pct=Math.round(done);$('tauntText').textContent=taunts[(d-1)%taunts.length];$('heroDay').textContent=`${String(d).padStart(2,'0')} / ١٠٠`;$('heroProgress').style.width=`${pct}%`;$('heroPercent').textContent=`${pct}٪`;$('todayTitle').textContent=sessionName(code);$('todayTag').textContent=code==='R'?'استشفاء':sessionName(code);$('todayCard').innerHTML=`<div class="session-top"><strong>${code==='R'?'استعد ليومك التالي':'تمارين الحصة'}</strong><span>اليوم ${String(d).padStart(2,'0')} / ١٠٠</span></div>${exercisesHTML(code)}<div class="complete-row"><input type="checkbox" id="doneToday" ${state.completed[d]?'checked':''}><label for="doneToday">${code==='R'?'تسجيل يوم الراحة':'تسجيل إتمام الحصة'}</label></div>`;$('doneToday').addEventListener('change',e=>{if(e.target.checked)state.completed[d]=true;else delete state.completed[d];if(save()){renderAll();toast(e.target.checked?'تم تسجيل إنجاز اليوم':'تم إلغاء تسجيل اليوم');}});$('completedCount').textContent=done;$('remainingCount').textContent=Math.max(0,100-done);$('streakCount').textContent=streak();}
function renderPlan(){$('phaseStrip').innerHTML=[['٠١–٢٥','التأسيس'],['٢٦–٥٠','القوة'],['٥١–٧٥','التحكم'],['٧٦–١٠٠','التطور']].map(p=>`<div class="phase"><b>${p[0]}</b><span>${p[1]}</span></div>`).join('');$('weekList').innerHTML=weekdays.map(w=>`<div class="week-row"><strong>${w[0]}</strong><span>${w[1]}</span></div>`).join('');const blocks=[['A','القوة أ — الجزء العلوي والجذع والساقان'],['B','القوة ب — الذراعان والصدر والظهر والساقان'],['S','مهارات الكاليسثينكس — حصتان أسبوعياً']];$('workoutLibrary').innerHTML=blocks.map(([code,title])=>`<article class="workout-block panel"><h3>${title}</h3>${exercisesHTML(code)}<p>ابدأ بإحماء من ٥ إلى ٨ دقائق. استرح من ٩٠ إلى ١٥٠ ثانية بين المجموعات، أو أكثر عند الحاجة للحفاظ على جودة الأداء.</p></article>`).join('');}
function renderProgress(){const done=completedDays(),pct=done;$('progressBig').textContent=`${pct}٪`;$('progressBar').style.width=`${pct}%`;$('progressDone').textContent=`${done} يوم مكتمل`;
 const ranks=[{n:0,name:'المبتدئ',next:10},{n:10,name:'المتمرّس',next:25},{n:25,name:'المقاتل',next:50},{n:50,name:'النخبة',next:75},{n:75,name:'الأسطورة',next:100}];const rank=[...ranks].reverse().find(r=>done>=r.n)||ranks[0];$('rankName').textContent=rank.name;$('rankBar').style.width=`${Math.min(100,Math.max(0,(done-rank.n)/(rank.next-rank.n)*100))}%`;$('rankNote').textContent=done>=100?'أنهيت البرنامج. الآن اختبر نفسك بخطة جديدة.':`الرتبة التالية عند ${rank.next} يوماً مكتملاً. لا تنتظر تصفيقاً؛ أكمل عملك.`;$('milestones').innerHTML=[['البداية','١٠',10],['الثبات','٢٥',25],['القوة','٥٠',50],['المحارب','٧٥',75],['الأسطورة','١٠٠',100]].map(([name,label,threshold])=>`<div class="milestone ${done>=threshold?'unlocked':''}"><b>${done>=threshold?'♛':'◇'}</b><span>${name}<br>${label} يوم</span></div>`).join('');
 $('measurementList').innerHTML=state.measurements.slice().reverse().map(m=>`<div class="measurement-entry"><strong>${escapeHTML(m.date)} <button class="delete-measurement" type="button" data-id="${escapeHTML(m.id)}" aria-label="حذف القياس">حذف</button></strong><span>${m.weight!==''&&m.weight!=null?`الوزن: ${escapeHTML(m.weight)} كجم · `:''}${m.waist!==''&&m.waist!=null?`الخصر: ${escapeHTML(m.waist)} سم · `:''}${m.arm!==''&&m.arm!=null?`الذراع: ${escapeHTML(m.arm)} سم · `:''}${m.pushups!==''&&m.pushups!=null?`الضغط: ${escapeHTML(m.pushups)} · `:''}${m.pullups!==''&&m.pullups!=null?`العقلة: ${escapeHTML(m.pullups)} · `:''}${m.plank!==''&&m.plank!=null?`الثبات: ${escapeHTML(m.plank)} ث` :''}</span></div>`).join('')||'<div class="measurement-entry"><span>لا توجد قياسات مسجلة بعد.</span></div>';
 document.querySelectorAll('.delete-measurement').forEach(b=>b.addEventListener('click',()=>{state.measurements=state.measurements.filter(m=>m.id!==b.dataset.id);if(save()){renderProgress();toast('تم حذف القياس');}}));}
function renderSettings(){ $('startDate').value=state.startDate;const online=navigator.onLine;$('networkStatus').textContent=online?'متصل بالإنترنت':'غير متصل — وضع العمل المحلي';$('networkPill').textContent=online?'متصل':'دون اتصال';}
function renderAll(){renderHome();renderPlan();renderProgress();renderSettings();}
let toastTimer;function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2600);}
function showView(v){const ids={home:'main',plan:'planView',progress:'progressView',settings:'settingsView'};Object.entries(ids).forEach(([key,id])=>$(id).hidden=key!==v);document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===v));window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('.nav-item').forEach(b=>b.addEventListener('click',()=>showView(b.dataset.view)));
$('measurementForm').addEventListener('submit',e=>{e.preventDefault();const ids=['weight','waist','arm','pushups','pullups','plank'];const values={date:$('measureDate').value,id:`${Date.now()}-${Math.random().toString(16).slice(2)}`};if(!validDate(values.date)){toast('اختر تاريخاً صحيحاً للقياس.');return;}for(const id of ids){const v=$(id).value;if(v!==''&&(!Number.isFinite(Number(v))||Number(v)<0)){toast('تحقق من قيم القياس المدخلة.');return;}values[id]=v;}if(ids.every(id=>values[id]==='')){toast('أدخل قيمة واحدة على الأقل قبل الحفظ.');return;}state.measurements.push(values);if(save()){e.target.reset();$('measureDate').value=todayString();renderProgress();toast('تم حفظ القياسات على جهازك');}});
$('measureDate').value=todayString();
$('saveStart').addEventListener('click',()=>{const v=$('startDate').value;if(!validDate(v)){toast('اختر تاريخ بداية صحيحاً.');return;}if(dateOnly(v)>dateOnly(todayString())){toast('لا يمكن اختيار تاريخ في المستقبل.');return;}state.startDate=v;if(save()){renderAll();toast('تم تحديث تاريخ البداية');}});
$('exportBtn').addEventListener('click',()=>{try{const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='نسخة-قوس-الشتاء-الاحتياطية.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('تم تجهيز النسخة الاحتياطية');}catch{toast('تعذر إنشاء النسخة الاحتياطية.');}});
$('importFile').addEventListener('change',async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;try{const x=JSON.parse(await f.text());if(!x||!validDate(x.startDate)||!x.completed||typeof x.completed!=='object'||!Array.isArray(x.measurements))throw new Error('invalid');const clean={startDate:x.startDate,completed:{},measurements:[]};for(const [k,v] of Object.entries(x.completed)){const n=Number(k);if(Number.isInteger(n)&&n>=1&&n<=100&&v===true)clean.completed[n]=true;}for(const m of x.measurements){if(!m||!validDate(m.date))continue;const row={date:m.date,id:typeof m.id==='string'?m.id:`${Date.now()}-${Math.random()}`};for(const key of ['weight','waist','arm','pushups','pullups','plank']){const v=m[key]??'';if(v!==''&&(!Number.isFinite(Number(v))||Number(v)<0))throw new Error('invalid');row[key]=String(v);}clean.measurements.push(row);}state=clean;if(save()){renderAll();toast('تمت استعادة النسخة الاحتياطية');}}catch{toast('ملف النسخة الاحتياطية غير صالح.');}finally{e.target.value='';}});
window.addEventListener('online',renderSettings);window.addEventListener('offline',renderSettings);
let installPrompt=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;$('installBtn').hidden=false;});$('installBtn').addEventListener('click',async()=>{if(!installPrompt){toast('استخدم قائمة المتصفح ثم اختر إضافة إلى الشاشة الرئيسية.');return;}installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$('installBtn').hidden=true;});
if('serviceWorker'in navigator&&location.protocol!=='file:'){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').then(()=>{}).catch(()=>toast('تعذر تفعيل العمل دون اتصال؛ تحقق من استضافة الموقع عبر HTTPS.')));}
renderAll();

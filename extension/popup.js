const DATA_URL='https://raw.githubusercontent.com/mizan42047/bd-govt-job-circulars/main/data.json';
const $=id=>document.getElementById(id);
let items=[],updated='';
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function daysLeft(i){return i.deadlineMs?Math.ceil((i.deadlineMs-Date.now())/864e5):null}
function render(){
 let term=$('q').value.trim().toLowerCase();const edu=$('edu').value,when=+$('when').value||0;
 const alias={'post office':'ডাক','postal':'ডাক','forest':'বন','army':'সেনাবাহিনী','police':'পুলিশ','bank':'ব্যাংক','university':'বিশ্ববিদ্যালয়','hospital':'হাসপাতাল','customs':'কাস্টমস','tax':'কর','railway':'রেল','bpsc':'কর্ম কমিশন','bcs':'বিসিএস'};
 for(const [en,bn] of Object.entries(alias)) if(term.includes(en)) term=term.replace(en,bn);
 let shown=items.filter(i=>{
   const d=daysLeft(i);
   return (!term||JSON.stringify(i).toLowerCase().includes(term))
     &&(!edu||(i.educationShort+' '+i.eligibility).includes(edu))
     &&(!when||(d!==null&&d<=when))
     &&(!$('allDistrict').checked||!i.districtNote);
 });
 const sort=$('sort').value;
 shown.sort((a,b)=>sort==='vacancies'?(b.vacancies||0)-(a.vacancies||0):sort==='fee'?(a.feeHeadline||9999)-(b.feeHeadline||9999):(a.deadlineMs||9e15)-(b.deadlineMs||9e15));
 $('list').innerHTML=shown.map(i=>{const d=daysLeft(i);return `<div class="card">
  <div class="top"><div class="title">${esc(i.institution)}</div>${d!==null?`<span class="badge ${d<=3?'urgent':''}">${d<=0?'আজই শেষ':'আর '+d+' দিন'}</span>`:''}</div>
  <div class="posts">${esc(i.postsTitle)}</div>
  <div class="grid">
   <div class="cell"><b>মোট পদ</b>${i.vacancies??'—'} জন</div>
   <div class="cell"><b>আবেদনের শেষ সময়</b>${esc(i.deadlineText)}</div>
   <div class="cell"><b>যোগ্যতা</b>${esc(i.educationShort||'বিস্তারিত দেখুন')}</div>
   <div class="cell"><b>বয়স</b>${esc(i.ageLimit||'—')}</div>
   <div class="cell"><b>সরকারি ফি</b>${esc(i.feeText)}</div>
   <div class="cell"><b>বেতন</b>${esc(i.salaryText||'—')}</div>
  </div>
  ${i.districtNote?`<div class="warn">⚠ জেলার শর্ত: ${esc(i.districtNote)}</div>`:''}
  <details><summary>Requirement ও আবেদনের নিয়ম দেখুন</summary>
   <div class="req"><b>যোগ্যতা বিস্তারিত:</b>\n${esc(i.eligibility)}\n\n<b>কী কী লাগবে / কীভাবে আবেদন:</b>\n${esc(i.howToApply)}\n\n<b>সারসংক্ষেপ:</b>\n${esc(i.summary)}${i.verifiedNote?'\n\n'+esc(i.verifiedNote):''}</div>
  </details>
  ${i.applyUrl?`<a class="btn" href="${esc(i.applyUrl)}" target="_blank">আবেদন করুন</a>`:''}
  ${i.officialPdfUrl?`<a class="btn alt" href="${esc(i.officialPdfUrl)}" target="_blank">মূল বিজ্ঞপ্তি PDF</a>`:''}
 </div>`}).join('')||'<div class="card">এই শর্তে কোনো বিজ্ঞপ্তি নেই। Filter বদলে দেখুন।</div>';
 $('status').textContent=`${shown.length}টি দেখাচ্ছে · মোট ${items.length}টি চলমান · data update: ${updated}`;
}
['q','edu','when','sort','allDistrict'].forEach(id=>$(id).addEventListener('input',render));
fetch(DATA_URL+'?t='+Date.now()).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()})
.then(d=>{items=(d.circulars||[]).filter(i=>!i.deadlineMs||i.deadlineMs>Date.now());updated=d.updatedAt?new Date(d.updatedAt).toLocaleString('bn-BD'):'';render();})
.catch(e=>{$('status').textContent='data লোড করা যায়নি: '+e.message;});

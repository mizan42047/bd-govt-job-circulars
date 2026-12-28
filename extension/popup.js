const DATA_URL='https://raw.githubusercontent.com/mizan42047/bd-govt-job-circulars/main/data.json';
const list=document.getElementById('list'),status=document.getElementById('status'),q=document.getElementById('q');
let items=[],updated='';
function esc(s){return String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function render(){
 const term=q.value.trim().toLowerCase();
 const shown=items.filter(i=>!term||JSON.stringify(i).toLowerCase().includes(term));
 list.innerHTML=shown.map(i=>`<div class="card"><div class="title">${esc(i.institution)}</div>
 <div class="meta">${esc(i.postsTitle)}${i.vacancies?'\nপদ: '+i.vacancies:''}\nশেষ: ${esc(i.deadlineText)}\nযোগ্যতা: ${esc(i.educationShort||i.eligibility)}\nফি: ${esc(i.feeText)}</div>
 ${i.districtNote?`<div class="warn">⚠ ${esc(i.districtNote)}</div>`:''}
 ${i.applyUrl?`<a class="btn" href="${esc(i.applyUrl)}" target="_blank">আবেদন করুন</a>`:''}
 ${i.officialPdfUrl?`<a class="btn alt" href="${esc(i.officialPdfUrl)}" target="_blank">মূল বিজ্ঞপ্তি</a>`:''}</div>`).join('')||'<div class="meta">কিছু পাওয়া যায়নি</div>';
 status.textContent=`${shown.length}টি চলমান · data update: ${updated}`;
}
q.addEventListener('input',render);
fetch(DATA_URL+'?t='+Date.now()).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()})
.then(d=>{items=(d.circulars||[]).filter(i=>!i.deadlineMs||i.deadlineMs>Date.now());updated=d.updatedAt?new Date(d.updatedAt).toLocaleString('bn-BD'):'';render();})
.catch(e=>{status.textContent='data লোড করা যায়নি: '+e.message;});

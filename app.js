const G=["A+","A-","B+","B-","AB+","AB-","O+","O-"];
const COMPAT={"A+":["A+","A-","O+","O-"],"A-":["A-","O-"],"B+":["B+","B-","O+","O-"],"B-":["B-","O-"],"AB+":G,"AB-":["A-","B-","AB-","O-"],"O+":["O+","O-"],"O-":["O-"]};
const K="bc_db_v1",uid=()=>Math.random().toString(36).slice(2,9),today=()=>new Date().toISOString().slice(0,10);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const days=d=>d?Math.floor((Date.now()-new Date(d))/864e5):9999;
let mem=null;
function seed(){return{donors:[
{id:"d1",name:"Aarav Sharma",age:27,phone:"9876500011",email:"aarav@example.com",group:"O+",city:"Jaipur",address:"C-Scheme",last:"2026-06-10",avail:true,hist:["2026-06-10","2026-02-02"]},
{id:"d2",name:"Priya Mehta",age:31,phone:"9876500022",email:"priya@example.com",group:"A+",city:"Jaipur",address:"Vaishali Nagar",last:"2026-03-15",avail:true,hist:["2026-03-15"]},
{id:"d3",name:"Rohan Verma",age:35,phone:"9876500033",email:"",group:"B+",city:"Delhi",address:"Dwarka",last:"2026-10-20",avail:false,hist:["2026-10-20"]},
{id:"d4",name:"Sana Khan",age:24,phone:"9876500044",email:"sana@example.com",group:"O-",city:"Jaipur",address:"Malviya Nagar",last:"",avail:true,hist:[]},
{id:"d5",name:"Vikram Singh",age:40,phone:"9876500055",email:"",group:"AB+",city:"Jodhpur",address:"Ratanada",last:"2026-01-05",avail:true,hist:["2026-01-05"]}],
requests:[
{id:"r1",patient:"Meena Devi",group:"B+",hospital:"SMS Hospital",city:"Jaipur",units:2,prio:"Emergency",contact:"9811100000",status:"Pending",date:"2026-11-24"},
{id:"r2",patient:"Rahul Jain",group:"O-",hospital:"Fortis Escorts",city:"Jaipur",units:1,prio:"Normal",contact:"9811100001",status:"Approved",date:"2026-11-20"}],
users:[{id:"u0",name:"Administrator",email:"admin@bloodconnect.org",pw:"admin123",role:"admin"},{id:"u1",name:"Aarav Sharma",email:"aarav@example.com",pw:"donor123",role:"donor"}],
feedback:[],inv:{"A+":14,"A-":3,"B+":11,"B-":2,"AB+":6,"AB-":1,"O+":18,"O-":4},
camps:[{t:"Community Blood Drive",d:"2026-12-06",p:"Town Hall, Jaipur",o:"Red Cross Society"},{t:"University Donation Camp",d:"2026-12-14",p:"Rajasthan University",o:"NSS Unit"},{t:"Corporate CSR Camp",d:"2026-12-21",p:"Mansarovar, Jaipur",o:"BloodConnect Volunteers"}],session:null}}
function load(){try{const r=localStorage.getItem(K);if(r)return JSON.parse(r)}catch(e){}return mem||seed()}
let db=load();mem=db;
function save(){mem=db;try{localStorage.setItem(K,JSON.stringify(db))}catch(e){}}
function toast(m){const t=document.getElementById("toast");t.textContent=m;t.style.display="block";clearTimeout(toast.t);toast.t=setTimeout(()=>t.style.display="none",4500)}
const me=()=>db.users.find(u=>u.id===db.session);
const myDonor=()=>{const u=me();return u&&db.donors.find(d=>d.email&&d.email===u.email)};
const eligible=d=>d.avail&&days(d.last)>=90&&d.age>=18&&d.age<=65;
const opts=(sel)=>G.map(g=>`<option ${g===sel?"selected":""}>${g}</option>`).join("");

/* ---------- pages ---------- */
const P={};
P.home=()=>{const av=db.donors.filter(eligible).length,units=Object.values(db.inv).reduce((a,b)=>a+b,0);
return`<section class="hero"><div class="wrap"><h1>Every drop counts.<br>Find a blood donor in minutes.</h1><p>BloodConnect brings donors, patients and hospitals onto one platform so emergency blood is never a search through phone books.</p><p><a class="btn" href="#request">Request blood</a> <a class="btn o" href="#register">Become a donor</a> <a class="btn o" href="#find">Find donors</a></p></div></section>
<main><div class="wrap"><div class="grid">
<div class="card stat"><b>${db.donors.length}</b><span>Registered donors</span></div>
<div class="card stat"><b>${av}</b><span>Eligible right now</span></div>
<div class="card stat"><b>${db.requests.length}</b><span>Blood requests</span></div>
<div class="card stat"><b>${units}</b><span>Units in inventory</span></div></div>
<h2 style="margin-top:32px">How it works</h2><p class="sub">Three steps from need to donor.</p>
<div class="grid"><div class="card"><h3>1 · Register</h3>Donors sign up with blood group, city and availability.</div>
<div class="card"><h3>2 · Request or search</h3>Patients’ families search donors or raise a prioritized request.</div>
<div class="card"><h3>3 · Connect</h3>Matching donors are alerted and contact is made directly.</div></div>
<h2 style="margin-top:32px">Quick actions</h2><div class="grid">
<a class="card" href="#eligibility" style="text-decoration:none;color:inherit"><b>✅ Eligibility checker</b><br>Can you donate today?</a>
<a class="card" href="#availability" style="text-decoration:none;color:inherit"><b>📦 Blood availability</b><br>Live stock by group.</a>
<a class="card" href="#camps" style="text-decoration:none;color:inherit"><b>📅 Donation camps</b><br>Upcoming drives near you.</a></div></div></main>`};
P.about=()=>`<main><div class="wrap"><h2>About BloodConnect</h2><p class="sub">A centralized blood donation management system.</p><div class="grid">
<div class="card"><h3>Mission</h3>Make finding safe blood fast and stress-free by keeping verified donor information in one searchable place.</div>
<div class="card"><h3>Vision</h3>A country where no patient waits for blood because a willing donor could not be reached.</div>
<div class="card"><h3>Objectives</h3>Centralize donor data · Speed up emergency matching · Track donations · Give admins clear statistics.</div></div></div></main>`;
P.register=()=>{const d=myDonor();return`<main><div class="wrap" style="max-width:640px"><h2>Register as donor</h2><p class="sub">${me()?"Your profile will be linked to your account.":"Tip: log in first to manage your profile later."}</p><form class="card" onsubmit="return regDonor(event)">
<div class="row"><div><label>Full name</label><input name="name" required value="${esc(me()?.name||"")}"></div><div><label>Age</label><input name="age" type="number" min="18" max="65" required></div></div>
<div class="row"><div><label>Phone</label><input name="phone" pattern="[0-9]{10}" title="10-digit number" required></div><div><label>Email (for alerts)</label><input name="email" type="email" value="${esc(me()?.email||"")}"></div></div>
<div class="row"><div><label>Blood group</label><select name="group">${opts()}</select></div><div><label>City</label><input name="city" required></div></div>
<label>Address</label><input name="address" required><div class="row"><div><label>Last donation date</label><input name="last" type="date" max="${today()}"></div>
<div><label>Availability</label><select name="avail"><option value="1">Available</option><option value="0">Not available</option></select></div></div>
<p><button class="btn">Register</button></p></form></div></main>`};
P.find=()=>`<main><div class="wrap"><h2>Find blood donors</h2><p class="sub">Search by group and city, and show only donors who are eligible today.</p>
<div class="card row"><div><label>Blood group</label><select id="fg" onchange="drawDonors()"><option value="">Any</option>${opts()}</select></div><div><label>City</label><input id="fc" placeholder="e.g. Jaipur" oninput="drawDonors()"></div><div><label class="chk" style="margin-top:34px"><input type="checkbox" id="fa" checked onchange="drawDonors()"> Available donors only</label></div></div>
<div id="dres" class="grid" style="margin-top:16px"></div></div></main>`;
P.request=()=>`<main><div class="wrap" style="max-width:640px"><h2>Request blood</h2><p class="sub">Emergency requests alert matching donors straight away.</p><form class="card" onsubmit="return sendReq(event)">
<div class="row"><div><label>Patient name</label><input name="patient" required></div><div><label>Contact phone</label><input name="contact" pattern="[0-9]{10}" required></div></div>
<div class="row"><div><label>Blood group needed</label><select name="group">${opts()}</select></div><div><label>Units required</label><input name="units" type="number" min="1" max="10" value="1" required></div></div>
<div class="row"><div><label>Hospital</label><input name="hospital" required></div><div><label>City</label><input name="city" required></div></div>
<label>Priority</label><select name="prio"><option>Normal</option><option>Urgent</option><option>Emergency</option></select>
<p><button class="btn">Submit request</button></p><div id="match"></div></form></div></main>`;
P.availability=()=>{const mx=Math.max(...Object.values(db.inv),1);return`<main><div class="wrap"><h2>Blood availability</h2><p class="sub">Units currently in stock by blood group.</p><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(120px,1fr))">${G.map(g=>{const n=db.inv[g]||0;return`<div class="card inv"><span class="badge">${g}</span><b>${n}</b>units<div class="bar2"><i style="width:${n/mx*100}%"></i></div><small class="${n<5?"":"ok"}" style="color:${n<5?"var(--rd)":"var(--ok)"}">${n<5?"Low stock":"Healthy"}</small></div>`}).join("")}</div></div></main>`};
P.camps=()=>`<main><div class="wrap"><h2>Donation camps</h2><p class="sub">Upcoming drives. Bring a photo ID.</p><div class="grid">${db.camps.map(c=>`<div class="card"><span class="badge">${esc(c.d)}</span><h3>${esc(c.t)}</h3>📍 ${esc(c.p)}<br>🏢 ${esc(c.o)}<p><a class="btn s o" target="_blank" rel="noopener" href="https://www.google.com/maps/search/${encodeURIComponent(c.p)}">View on map</a></p></div>`).join("")}</div></div></main>`;
P.eligibility=()=>`<main><div class="wrap" style="max-width:560px"><h2>Eligibility checker</h2><p class="sub">Preliminary guidance only. Final screening is done by medical staff.</p><div class="card">
<label>Age</label><input id="ea" type="number"><label>Weight (kg)</label><input id="ew" type="number"><label>Days since last donation</label><input id="ed" type="number" placeholder="0 if never">
<label class="chk"><input type="checkbox" id="e1"> I feel healthy today (no fever, cold or infection)</label>
<label class="chk"><input type="checkbox" id="e2"> I am pregnant, breastfeeding or had surgery in the last 6 months</label>
<label class="chk"><input type="checkbox" id="e3"> I had a tattoo or piercing in the last 6 months</label>
<p><button class="btn" onclick="chkElig()">Check</button></p><div id="eres"></div></div></div></main>`;
P.login=()=>`<main><div class="wrap" style="max-width:440px"><div class="tabs"><button class="btn" id="tl" onclick="authTab(0)">Login</button><button class="btn o" id="ts" onclick="authTab(1)">Sign up</button></div>
<form class="card" id="fl" onsubmit="return doLogin(event)"><label>Email</label><input name="email" type="email" required><label>Password</label><input name="pw" type="password" required><p><button class="btn">Login</button></p>
<small style="color:var(--mu)">Demo admin: admin@bloodconnect.org / admin123<br>Demo donor: aarav@example.com / donor123</small></form>
<form class="card" id="fs" style="display:none" onsubmit="return doSignup(event)"><label>Name</label><input name="name" required><label>Email</label><input name="email" type="email" required><label>Password (min 6)</label><input name="pw" type="password" minlength="6" required>
<label>Mobile number</label><div style="display:flex;gap:8px"><input name="phone" pattern="[0-9]{10}" required><button type="button" class="btn s o" onclick="sendOtp()">Send OTP</button></div><label>OTP</label><input name="otp" required placeholder="6-digit code"><p><button class="btn">Create donor account</button></p></form></div></main>`;
P.donor=()=>{const u=me();if(!u||u.role!=="donor")return gate("donor");const d=myDonor();
if(!d)return`<main><div class="wrap"><h2>Donor dashboard</h2><div class="card">You have not completed your donor profile yet. <a href="#register">Register as donor</a></div></div></main>`;
return`<main><div class="wrap"><h2>Welcome, ${esc(d.name)}</h2><p class="sub">Your donor profile and donation history.</p><div class="grid">
<div class="card"><div class="dn"><span class="bg">${d.group}</span><div><b>${esc(d.name)}</b><br>${esc(d.city)} · ${d.phone}</div></div><p>Status: ${eligible(d)?'<span class="badge ok">Eligible</span>':'<span class="badge wn">Not eligible yet</span>'}</p><p>Last donation: ${d.last||"Never"}</p>
<button class="btn s o" onclick="togAvail('${d.id}')">${d.avail?"Mark unavailable":"Mark available"}</button> <button class="btn s g" onclick="addDon('${d.id}')">Record donation today</button></div>
<div class="card"><h3>Donation history</h3>${d.hist.length?d.hist.map(h=>`<div>🩸 ${h}</div>`).join(""):"No donations recorded yet."}<p>Total: <b>${d.hist.length}</b> · Lives helped: up to <b>${d.hist.length*3}</b></p></div></div></div></main>`};
P.contact=()=>`<main><div class="wrap" style="max-width:560px"><h2>Contact us</h2><p class="sub">Feedback and support. Helpline: 1800-000-0000 · help@bloodconnect.org</p><form class="card" onsubmit="return sendFb(event)"><label>Name</label><input name="name" required><label>Email</label><input name="email" type="email" required>
<label>Rating</label><select name="rate"><option>5 – Excellent</option><option>4 – Good</option><option>3 – Average</option><option>2 – Poor</option><option>1 – Very poor</option></select><label>Message</label><textarea name="msg" rows="4" required></textarea><p><button class="btn">Send feedback</button></p></form></div></main>`;
function gate(r){return`<main><div class="wrap"><div class="card">Please <a href="#login">log in</a> with a ${r} account to view this page.</div></div></main>`}
P.admin=()=>{const u=me();if(!u||u.role!=="admin")return gate("admin");const R=db.requests;
return`<main><div class="wrap"><h2>Admin dashboard</h2><p class="sub">Manage donors, requests, stock and feedback.</p><div class="grid">
<div class="card stat"><b>${db.donors.length}</b><span>Total donors</span></div><div class="card stat"><b>${R.length}</b><span>Total requests</span></div>
<div class="card stat"><b>${R.filter(r=>r.status==="Pending").length}</b><span>Pending approval</span></div><div class="card stat"><b>${db.users.length}</b><span>User accounts</span></div></div>
<div class="grid" style="margin-top:14px"><div class="card"><b>Donors by blood group</b><div class="cv"><canvas id="c1"></canvas></div></div><div class="card"><b>Request status</b><div class="cv"><canvas id="c2"></canvas></div></div></div>
<p style="margin-top:16px"><button class="btn s" onclick="report('donors')">⬇ Donor report (PDF)</button> <button class="btn s" onclick="report('requests')">⬇ Request report (PDF)</button></p>
<h3>Blood requests</h3><div class="card tw"><table><tr><th>Patient</th><th>Group</th><th>Units</th><th>Hospital</th><th>Priority</th><th>Status</th><th>Action</th></tr>${R.map(r=>`<tr><td>${esc(r.patient)}</td><td>${r.group}</td><td>${r.units}</td><td>${esc(r.hospital)}, ${esc(r.city)}</td><td>${r.prio}</td><td><span class="badge ${r.status==="Approved"?"ok":r.status==="Pending"?"wn":""}">${r.status}</span></td><td><button class="btn s g" onclick="setReq('${r.id}','Approved')">Approve</button> <button class="btn s" onclick="setReq('${r.id}','Rejected')">Reject</button></td></tr>`).join("")||"<tr><td>No requests</td></tr>"}</table></div>
<h3>Donor records</h3><div class="card tw"><table><tr><th>Name</th><th>Group</th><th>City</th><th>Phone</th><th>Last donation</th><th>Available</th><th></th></tr>${db.donors.map(d=>`<tr><td>${esc(d.name)}</td><td>${d.group}</td><td>${esc(d.city)}</td><td>${d.phone}</td><td>${d.last||"–"}</td><td>${d.avail?"Yes":"No"}</td><td><button class="btn s o" onclick="delDonor('${d.id}')">Delete</button></td></tr>`).join("")}</table></div>
<h3>Blood inventory</h3><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(110px,1fr))">${G.map(g=>`<div class="card inv"><span class="badge">${g}</span><b>${db.inv[g]}</b><button class="btn s o" onclick="inv('${g}',-1)">−</button> <button class="btn s" onclick="inv('${g}',1)">+</button></div>`).join("")}</div>
<h3>Feedback</h3><div class="card">${db.feedback.map(f=>`<p><b>${esc(f.name)}</b> (${esc(f.rate)}): ${esc(f.msg)}</p>`).join("")||"No feedback yet."}</div></div></main>`};

/* ---------- actions ---------- */
function regDonor(e){e.preventDefault();const f=new FormData(e.target),d=Object.fromEntries(f);
const rec={id:uid(),name:d.name.trim(),age:+d.age,phone:d.phone,email:d.email.trim(),group:d.group,city:d.city.trim(),address:d.address.trim(),last:d.last,avail:d.avail==="1",hist:d.last?[d.last]:[]};
db.donors.push(rec);save();toast("Thank you for registering as a donor!");location.hash=me()?"donor":"find";return false}
function drawDonors(){const g=fg.value,c=fc.value.trim().toLowerCase(),a=fa.checked;
const l=db.donors.filter(d=>(!g||d.group===g)&&(!c||d.city.toLowerCase().includes(c))&&(!a||eligible(d)));
dres.innerHTML=l.map(d=>`<div class="card"><div class="dn"><span class="bg">${d.group}</span><div><b>${esc(d.name)}</b><br><small>${esc(d.city)} · ${esc(d.address)}</small></div></div><p>${eligible(d)?'<span class="badge ok">Available</span>':'<span class="badge wn">Unavailable</span>'} <small>Last: ${d.last||"Never"}</small></p><a class="btn s" href="tel:${d.phone}">📞 ${d.phone}</a></div>`).join("")||'<div class="card">No donors match your search.</div>'}
function sendReq(e){e.preventDefault();const d=Object.fromEntries(new FormData(e.target));
const r={id:uid(),patient:d.patient,group:d.group,hospital:d.hospital,city:d.city,units:+d.units,prio:d.prio,contact:d.contact,status:"Pending",date:today()};db.requests.unshift(r);save();
const m=db.donors.filter(x=>COMPAT[r.group].includes(x.group)&&x.city.toLowerCase()===r.city.toLowerCase()&&eligible(x));
const mails=m.filter(x=>x.email).map(x=>x.email).join(",");
const body=encodeURIComponent(`Urgent: ${r.units} unit(s) of ${r.group} needed for ${r.patient} at ${r.hospital}, ${r.city}. Contact: ${r.contact}`);
document.getElementById("match").innerHTML=`<div class="card" style="margin-top:12px"><b>✅ Request submitted.</b> ${r.prio==="Emergency"?"Emergency alert sent to":"Matching donors in "+esc(r.city)+":"} <b>${m.length}</b> compatible donor(s).${m.map(x=>`<div>🩸 ${esc(x.name)} (${x.group}) – <a href="tel:${x.phone}">${x.phone}</a></div>`).join("")}${mails?`<p><a class="btn s" href="mailto:?bcc=${mails}&subject=Blood%20needed%20(${r.group})&body=${body}">✉ Email these donors</a></p>`:""}<p><a class="btn s o" target="_blank" rel="noopener" href="https://www.google.com/maps/search/hospitals+near+${encodeURIComponent(r.hospital+" "+r.city)}">📍 Nearby hospitals map</a></p></div>`;
if(r.prio==="Emergency")toast(`Emergency alert sent to ${m.length} donor(s).`);e.target.reset();return false}
function setReq(id,s){db.requests.find(r=>r.id===id).status=s;save();toast("Request "+s.toLowerCase());render()}
function delDonor(id){if(!confirm("Delete this donor record?"))return;db.donors=db.donors.filter(d=>d.id!==id);save();render()}
function inv(g,n){db.inv[g]=Math.max(0,db.inv[g]+n);save();render()}
function togAvail(id){const d=db.donors.find(x=>x.id===id);d.avail=!d.avail;save();render()}
function addDon(id){const d=db.donors.find(x=>x.id===id);d.last=today();d.hist.unshift(today());d.avail=false;save();toast("Donation recorded. Thank you!");render()}
function sendFb(e){e.preventDefault();db.feedback.unshift(Object.fromEntries(new FormData(e.target)));save();e.target.reset();toast("Thanks for your feedback!");return false}
function chkElig(){const a=+ea.value,w=+ew.value,d=ed.value===""?999:+ed.value,bad=[];
if(a<18||a>65)bad.push("Age should be 18–65.");if(w<50)bad.push("Weight should be at least 50 kg.");if(d<90)bad.push("Wait at least 90 days between donations.");
if(!e1.checked)bad.push("You should feel healthy on the day.");if(e2.checked)bad.push("Pregnancy, breastfeeding or recent surgery usually defers donation.");if(e3.checked)bad.push("A tattoo or piercing in the last 6 months usually defers donation.");
eres.innerHTML=bad.length?`<div class="card"><span class="badge wn">Not eligible right now</span>${bad.map(b=>`<div>• ${b}</div>`).join("")}</div>`:`<div class="card"><span class="badge ok">You may be eligible!</span><br>Find a <a href="#camps">donation camp</a> or <a href="#register">register as a donor</a>.</div>`}
let otp=null;
function sendOtp(){const p=fs.phone.value;if(!/^\d{10}$/.test(p))return toast("Enter a valid 10-digit mobile number first.");otp=String(Math.floor(1e5+Math.random()*9e5));toast(`Demo OTP for ${p}: ${otp} (a real SMS gateway would send this)`)}
function authTab(s){fl.style.display=s?"none":"block";fs.style.display=s?"block":"none";tl.className="btn"+(s?" o":"");ts.className="btn"+(s?"":" o")}
function doLogin(e){e.preventDefault();const d=Object.fromEntries(new FormData(e.target)),u=db.users.find(x=>x.email.toLowerCase()===d.email.toLowerCase()&&x.pw===d.pw);
if(!u){toast("Incorrect email or password.");return false}db.session=u.id;save();toast("Welcome, "+u.name);location.hash=u.role==="admin"?"admin":"donor";return false}
function doSignup(e){e.preventDefault();const d=Object.fromEntries(new FormData(e.target));
if(!otp||d.otp!==otp){toast("Invalid OTP. Tap “Send OTP” and enter the code.");return false}
if(db.users.some(x=>x.email.toLowerCase()===d.email.toLowerCase())){toast("An account with this email already exists.");return false}
const u={id:uid(),name:d.name,email:d.email,pw:d.pw,role:"donor"};db.users.push(u);db.session=u.id;save();otp=null;toast("Account created and phone verified!");location.hash="register";return false}
function logout(){db.session=null;save();location.hash="home";render()}
function report(t){const rows=t==="donors"?db.donors.map(d=>[d.name,d.group,d.city,d.phone,d.last||"–",d.avail?"Yes":"No"]):db.requests.map(r=>[r.patient,r.group,r.units,r.hospital+", "+r.city,r.prio,r.status]);
const h=t==="donors"?["Name","Group","City","Phone","Last donation","Available"]:["Patient","Group","Units","Hospital","Priority","Status"];
document.getElementById("rep").innerHTML=`<h1>BloodConnect – ${t==="donors"?"Donor":"Blood request"} report</h1><p>Generated ${today()}</p><table border="1" cellpadding="6" style="border-collapse:collapse;width:100%"><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table>`;
toast("Choose “Save as PDF” in the print dialog.");setTimeout(()=>window.print(),400)}
let charts=[];
function drawCharts(){if(typeof Chart==="undefined")return;charts.forEach(c=>c.destroy());charts=[];
const c1=document.getElementById("c1"),c2=document.getElementById("c2");if(!c1)return;
charts.push(new Chart(c1,{type:"bar",data:{labels:G,datasets:[{label:"Donors",data:G.map(g=>db.donors.filter(d=>d.group===g).length),backgroundColor:"#c4122f"}]},options:{maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true,ticks:{stepSize:1}}}}}));
const st=["Pending","Approved","Rejected"];
charts.push(new Chart(c2,{type:"doughnut",data:{labels:st,datasets:[{data:st.map(s=>db.requests.filter(r=>r.status===s).length),backgroundColor:["#e5b04f","#1b7f4b","#c4122f"]}]},options:{maintainAspectRatio:false}}))}

/* ---------- router ---------- */
const NAV=[["home","Home"],["about","About"],["register","Register"],["find","Find Donors"],["request","Request Blood"],["availability","Availability"],["camps","Camps"],["eligibility","Eligibility"],["contact","Contact"]];
function render(){const h=(location.hash||"#home").slice(1),pg=P[h]?h:"home",u=me();
document.getElementById("nav").innerHTML=NAV.map(([k,l])=>`<a href="#${k}" class="${k===pg?"on":""}">${l}</a>`).join("");
document.getElementById("auth").innerHTML=u?`<a class="btn s o" href="#${u.role==="admin"?"admin":"donor"}">${u.role==="admin"?"Admin":"Dashboard"}</a> <button class="btn s" onclick="logout()">Logout</button>`:`<a class="btn s" href="#login">Login / Signup</a>`;
document.getElementById("view").innerHTML=P[pg]();window.scrollTo(0,0);
if(pg==="find")drawDonors();if(pg==="admin")drawCharts()}
window.addEventListener("hashchange",render);render();

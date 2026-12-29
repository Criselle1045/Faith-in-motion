import "./style.css";

const initial = {
  name: "",
  goal: "Build strength",
  level: "Beginner",
  days: "3 days",
  journal: [],
  completed: [],
  activeTab: "home",
  onboardingDone: false
};

function loadState() {
  try { return { ...initial, ...JSON.parse(localStorage.getItem("fim-state") || "{}") }; }
  catch { return { ...initial }; }
}
let state = loadState();
const save = () => localStorage.setItem("fim-state", JSON.stringify(state));
const app = document.querySelector("#app");

const workouts = [
  { id:"foundation", title:"Full Body Foundations", category:"Strength", level:"Beginner", duration:"30 min", equipment:"Dumbbells or bodyweight", description:"Build confidence with foundational movement patterns.", scripture:"Colossians 3:23", moves:[["Chair or box squat","2 sets × 8 reps"],["Wall or incline push-up","2 sets × 8 reps"],["Supported dumbbell row","2 sets × 10 reps"],["Glute bridge","2 sets × 10 reps"],["Dead bug","2 sets × 6 each side"]] },
  { id:"mobility", title:"Move with Ease", category:"Mobility", level:"Beginner", duration:"15 min", equipment:"Mat or sturdy chair", description:"Gentle mobility for comfortable everyday movement.", scripture:"Psalm 18:32", moves:[["Seated thoracic rotation","2 sets × 6 each side"],["Ankle rocks","2 sets × 10 each side"],["Supported hip hinge","2 sets × 8 reps"],["Wall slides","2 sets × 8 reps"],["Calf stretch","2 holds × 20 sec"]] },
  { id:"balance", title:"Steady Steps", category:"Balance", level:"Beginner", duration:"20 min", equipment:"Sturdy chair or counter", description:"Practice balance and control with stable support nearby.", scripture:"Isaiah 40:31", moves:[["Supported weight shifts","2 sets × 10"],["Supported heel raises","2 sets × 10"],["Marching in place","2 sets × 20 steps"],["Tandem stance near support","2 holds × 15 sec each"],["Sit-to-stand from chair","2 sets × 6"]] },
  { id:"strengthplus", title:"Strength in Season", category:"Strength", level:"Intermediate", duration:"40 min", equipment:"Dumbbells and mat", description:"Progressive full-body strength for experienced movers.", scripture:"1 Corinthians 16:13", moves:[["Dumbbell Romanian deadlift","3 sets × 10"],["Reverse lunge or supported split squat","3 sets × 8 each"],["Dumbbell floor press","3 sets × 10"],["One-arm dumbbell row","3 sets × 10 each"],["Bird dog","2 sets × 8 each"]] },
  { id:"engine", title:"Endurance with Purpose", category:"Cardio", level:"Beginner", duration:"25 min", equipment:"Walking shoes", description:"A conversational-pace walk with gentle intervals.", scripture:"Hebrews 12:1", moves:[["Easy warm-up walk","5 min"],["Brisk walk","2 min"],["Comfortable walk","2 min"],["Repeat brisk/easy intervals","12 min"],["Cool-down walk","4 min"]] },
  { id:"athlete", title:"Athletic Foundations", category:"Performance", level:"Advanced", duration:"35 min", equipment:"Open space and light dumbbells", description:"Controlled strength, coordination and low-impact power prep.", scripture:"2 Timothy 1:7", moves:[["Dynamic march","2 sets × 20 steps"],["Lateral step and stick","3 sets × 5 each"],["Dumbbell push press","3 sets × 6"],["Single-leg hinge reach","2 sets × 6 each"],["Bear plank shoulder tap","2 sets × 8"]] }
];

const devotionals = [
  { ref:"1 Corinthians 10:31", title:"A different reason to grow stronger", text:"Your worth is not measured by a number, a mirror, or a personal record. Caring for your body can be an act of gratitude and stewardship. Let your effort flow from love for God, not pressure to prove yourself.", question:"What is one practical way you can care for the body God has entrusted to you today?", prayer:"Lord, help me approach my health with gratitude, wisdom, and humility. Teach me to honor You in my choices and to remember that my worth is found in Christ. Amen." },
  { ref:"Galatians 6:9", title:"Faithful in the small things", text:"Lasting change is often built through ordinary choices repeated over time. A short walk, a thoughtful meal, a moment in Scripture, or a return after a difficult week can all be meaningful steps. Do not despise steady progress.", question:"What small, faithful step can you take today without comparing your journey to someone else's?", prayer:"Father, give me patience to keep showing up and grace when progress feels slow. Help me choose faithfulness over comparison. Amen." },
  { ref:"Isaiah 40:31", title:"Strength for the season you're in", text:"Every season looks different. Some days invite challenge; others call for rest, adaptation, or asking for help. Wisdom means responding honestly to the season you are in while trusting God for strength.", question:"Where might you need to exchange pressure for patience today?", prayer:"God, meet me in the season I am in. Give me strength for what is mine to do, and wisdom to recognize when I need rest. Amen." }
];

function esc(s="") { return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c])); }
function todayKey() { return new Date().toISOString().slice(0,10); }
function dailyDevotional() { return devotionals[new Date().getDate() % devotionals.length]; }
function tabButton(id, icon, label) {
  return `<button class="nav-item ${state.activeTab===id?"active":""}" data-tab="${id}"><span class="nav-icon">${icon}</span><span>${label}</span></button>`;
}
function header() {
  return `<header class="topbar"><a class="brand" href="#" data-tab="home"><span class="brand-mark">✳</span><span>FAITH <i>IN</i> MOTION</span></a><button class="avatar" data-tab="profile" aria-label="Profile">${esc((state.name||"F").slice(0,1).toUpperCase())}</button></header>`;
}
function shell(content) {
  app.innerHTML = `${header()}<main>${content}</main><nav class="bottom-nav">${tabButton("home","⌂","Home")}${tabButton("faith","✧","Faith")}${tabButton("workouts","↗","Workouts")}${tabButton("progress","▥","Progress")}${tabButton("profile","○","Profile")}</nav>`;
  bindNav();
}
function bindNav() {
  document.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",e=>{e.preventDefault();state.activeTab=b.dataset.tab;save();render();}));
}
function home() {
  const d=dailyDevotional(), done=state.completed.filter(x=>x.date===todayKey()).length;
  return `<section class="hero"><div class="eyebrow">YOUR DAILY RHYTHM</div><h1>Faith first.<br><em>Move with purpose.</em></h1><p class="muted">Welcome${state.name?", "+esc(state.name):""}. Take a breath, meet with God, and care for the body He has entrusted to you.</p><div class="verse-card"><div class="eyebrow light">TODAY'S SCRIPTURE</div><blockquote>“Whatever you do, do it all for the glory of God.”</blockquote><span>1 Corinthians 10:31</span></div></section>
  <section class="section"><div class="section-head"><div><div class="eyebrow">A MOMENT WITH GOD</div><h2>${d.title}</h2></div><span class="pill">3 MIN READ</span></div><p>${d.text}</p><button class="text-link" data-tab="faith">Read today's devotional <span>→</span></button></section>
  <section class="section"><div class="section-head"><div><div class="eyebrow">CARE FOR YOUR BODY</div><h2>Your next faithful step</h2></div></div><div class="workout-feature"><div class="feature-art"><span>✳</span><small>MOVE WITH PURPOSE</small></div><div class="feature-copy"><span class="pill">BEGINNER · 30 MIN</span><h3>Full Body Foundations</h3><p class="muted">Build confidence with simple, adaptable strength work.</p><button class="button primary" data-start="foundation">View workout</button></div></div></section>
  <section class="stats-row"><div class="stat"><strong>${done}</strong><span>Workouts today</span></div><div class="stat"><strong>${state.completed.length}</strong><span>Workouts completed</span></div><div class="stat"><strong>${state.journal.length}</strong><span>Journal entries</span></div></section>
  <section class="quote-strip"><span>“Let all that you do be done in love.”</span><small>1 Corinthians 16:14</small></section>`;
}
function faith() {
  const d=dailyDevotional();
  return `<section class="page-intro"><div class="eyebrow">FAITH & FORMATION</div><h1>Rooted in <em>the Word.</em></h1><p class="muted">Make room for Scripture, prayer, and reflection before the noise of the day.</p></section>
  <section class="devotional-card"><div class="eyebrow">TODAY'S DEVOTIONAL · ${d.ref}</div><h2>${d.title}</h2><p>${d.text}</p><div class="reflection"><strong>Reflect</strong><p>${d.question}</p></div><div class="reflection"><strong>A prayer</strong><p>${d.prayer}</p></div></section>
  <section class="section"><div class="section-head"><div><div class="eyebrow">YOUR PRIVATE SPACE</div><h2>Prayer journal</h2></div></div><p class="muted">Write honestly. Your entries stay on this device in this first version.</p><textarea id="prayerText" placeholder="What is on your heart today?"></textarea><button class="button primary" id="savePrayer">Save journal entry</button><div class="journal-list">${state.journal.slice().reverse().map(j=>`<article class="journal-entry"><small>${esc(j.date)}</small><p>${esc(j.text)}</p></article>`).join("") || `<p class="muted small">Your journal entries will appear here.</p>`}</div></section>`;
}
function workoutsPage() {
  return `<section class="page-intro"><div class="eyebrow">MOVEMENT LIBRARY</div><h1>Move with <em>intention.</em></h1><p class="muted">Choose a session that fits your goals, experience, energy, and season of life.</p></section>
  <div class="filter-row"><select id="goalFilter" aria-label="Filter category"><option value="All">All goals</option>${["Strength","Mobility","Balance","Cardio","Performance"].map(x=>`<option>${x}</option>`).join("")}</select><select id="levelFilter" aria-label="Filter level"><option value="All">All levels</option>${["Beginner","Intermediate","Advanced"].map(x=>`<option>${x}</option>`).join("")}</select></div>
  <div id="workoutList" class="workout-list">${workouts.map(workoutCard).join("")}</div>
  <section class="safety-note"><strong>A note on safe movement</strong><p>Choose a level and variation that feels appropriate. Stop if you experience pain, dizziness, chest discomfort, or unusual shortness of breath. If you have a health condition, injury, or concerns about exercise, consult a qualified healthcare professional.</p></section>`;
}
function workoutCard(w) {
  return `<article class="workout-card"><div class="workout-symbol">${w.category==="Balance"?"◉":w.category==="Mobility"?"〰":w.category==="Cardio"?"↗":"✳"}</div><div class="workout-info"><div class="eyebrow">${w.category.toUpperCase()} · ${w.level.toUpperCase()}</div><h3>${w.title}</h3><p class="muted small">${w.duration} · ${w.equipment}</p><p>${w.description}</p><button class="text-link" data-start="${w.id}">View session →</button></div></article>`;
}
function progress() {
  const total=state.completed.length, week=state.completed.filter(x=>(Date.now()-new Date(x.date).getTime())<7*86400000).length;
  return `<section class="page-intro"><div class="eyebrow">PROGRESS WITH GRACE</div><h1>Faithful steps.<br><em>Meaningful growth.</em></h1><p class="muted">Track your consistency without comparison. Your progress is personal.</p></section>
  <div class="progress-grid"><div class="progress-tile"><strong>${total}</strong><span>Total sessions</span></div><div class="progress-tile"><strong>${week}</strong><span>Last 7 days</span></div><div class="progress-tile"><strong>${state.journal.length}</strong><span>Journal entries</span></div></div>
  <section class="section"><div class="eyebrow">RECENT ACTIVITY</div><h2>Your completed workouts</h2>${total?state.completed.slice().reverse().map(x=>`<div class="activity-row"><span class="check">✓</span><div><strong>${esc(x.title)}</strong><small>${esc(x.date)}</small></div></div>`).join(""):`<p class="muted">Your completed sessions will appear here. Start with one small step.</p>`}</section>
  <div class="quote-strip"><span>Progress is not perfection. Keep showing up with grace.</span><small>Galatians 6:9</small></div>`;
}
function profile() {
  return `<section class="page-intro"><div class="eyebrow">YOUR SPACE</div><h1>Made for <em>your season.</em></h1><p class="muted">Set your preferences. You can update them as your needs change.</p></section>
  <section class="form-card"><label>Your first name<input id="nameInput" value="${esc(state.name)}" placeholder="What should we call you?"></label><label>Primary goal<select id="goalInput">${["Build strength","Improve mobility","Improve balance","Build endurance","Improve athletic performance","Create healthy habits"].map(x=>`<option ${state.goal===x?"selected":""}>${x}</option>`).join("")}</select></label><label>Experience level<select id="levelInput">${["Beginner","Intermediate","Advanced"].map(x=>`<option ${state.level===x?"selected":""}>${x}</option>`).join("")}</select></label><label>Preferred training frequency<select id="daysInput">${["2 days","3 days","4 days","5 days","Flexible"].map(x=>`<option ${state.days===x?"selected":""}>${x}</option>`).join("")}</select></label><button class="button primary" id="saveProfile">Save preferences</button></section>
  <section class="safety-note"><strong>Our foundation</strong><p>Faith in Motion is Jesus-centered and grounded in Scripture. Fitness is approached as stewardship—not a measure of worth. Rest, adaptation, and asking for help are part of a wise journey.</p></section>`;
}
function startWorkout(id) {
  const w=workouts.find(x=>x.id===id); if(!w)return;
  let checked=new Set();
  app.innerHTML=`<header class="topbar"><button class="back-button" id="backWorkouts">← Back</button><span class="brand">FAITH <i>IN</i> MOTION</span><span></span></header><main class="session-page"><div class="eyebrow">${w.category.toUpperCase()} · ${w.level.toUpperCase()}</div><h1>${w.title}</h1><p class="muted">${w.duration} · ${w.equipment}</p><div class="verse-card"><div class="eyebrow light">MOVE WITH PURPOSE</div><blockquote>“${w.scripture}”</blockquote><span>Take a moment to set your intention before you begin.</span></div><p>${w.description}</p><div class="section-head"><h2>Your movements</h2><span class="pill" id="countProgress">0 / ${w.moves.length} done</span></div><div class="move-list">${w.moves.map((m,i)=>`<label class="move-row"><input type="checkbox" data-move="${i}"><span class="move-check"></span><span><strong>${m[0]}</strong><small>${m[1]}</small></span></label>`).join("")}</div><div class="safety-note"><strong>Move at your pace</strong><p>Warm up first, use controlled movements, and rest as needed. Use a stable support for balance exercises. Skip any movement that causes pain or feels unsafe.</p></div><button class="button primary full" id="finishWorkout">Complete session</button></main>`;
  document.querySelector("#backWorkouts").onclick=()=>{state.activeTab="workouts";render();};
  document.querySelectorAll("[data-move]").forEach(el=>el.addEventListener("change",()=>{if(el.checked)checked.add(el.dataset.move);else checked.delete(el.dataset.move);document.querySelector("#countProgress").textContent=`${checked.size} / ${w.moves.length} done`;}));
  document.querySelector("#finishWorkout").onclick=()=>{
    if(checked.size===0){alert("Check off at least one movement before completing your session.");return;}
    state.completed.push({id:w.id,title:w.title,date:todayKey(),moves:checked.size});save();state.activeTab="progress";render();
  };
  window.scrollTo(0,0);
}
function render() {
  const views={home,faith,workouts:workoutsPage,progress,profile};
  shell((views[state.activeTab]||home)());
  document.querySelectorAll("[data-start]").forEach(b=>b.addEventListener("click",()=>startWorkout(b.dataset.start)));
  if(state.activeTab==="faith"){
    document.querySelector("#savePrayer").onclick=()=>{const t=document.querySelector("#prayerText").value.trim();if(!t)return;state.journal.push({date:todayKey(),text:t});save();render();};
  }
  if(state.activeTab==="profile"){
    document.querySelector("#saveProfile").onclick=()=>{state.name=document.querySelector("#nameInput").value.trim();state.goal=document.querySelector("#goalInput").value;state.level=document.querySelector("#levelInput").value;state.days=document.querySelector("#daysInput").value;save();render();};
  }
  if(state.activeTab==="workouts"){
    const apply=()=>{const c=document.querySelector("#goalFilter").value,l=document.querySelector("#levelFilter").value;document.querySelector("#workoutList").innerHTML=workouts.filter(w=>(c==="All"||w.category===c)&&(l==="All"||w.level===l)).map(workoutCard).join("")||`<p class="muted">No sessions match those filters.</p>`;document.querySelectorAll("[data-start]").forEach(b=>b.addEventListener("click",()=>startWorkout(b.dataset.start)));};
    document.querySelector("#goalFilter").onchange=apply;document.querySelector("#levelFilter").onchange=apply;
  }
  window.scrollTo(0,0);
}
function onboarding() {
  app.innerHTML=`<main class="onboarding"><div class="brand"><span class="brand-mark">✳</span> FAITH <i>IN</i> MOTION</div><div class="onboard-art"><span>✳</span><small>FAITH FIRST · FITNESS AS STEWARDSHIP</small></div><div class="eyebrow">WELCOME</div><h1>Move with purpose.<br><em>Live rooted in Christ.</em></h1><p class="muted">A place to grow in faith and care for the body God has entrusted to you. Start where you are. There is room for you here.</p><label>Your first name<input id="welcomeName" placeholder="First name (optional)"></label><button class="button primary full" id="begin">Begin your journey</button><small class="muted">Your information stays on this device in this preview.</small></main>`;
  document.querySelector("#begin").onclick=()=>{state.name=document.querySelector("#welcomeName").value.trim();state.onboardingDone=true;state.activeTab="home";save();render();};
}
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(()=>{}));}
if(!state.onboardingDone) onboarding(); else render();

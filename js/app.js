"use strict";
const C=window.Core;
let lang=localStorage.getItem("chili-lang")||"en";
let tab="guide";
let favs=new Set(JSON.parse(localStorage.getItem("chili-favs")||"[]"));
let log=JSON.parse(localStorage.getItem("chili-log")||"[]");
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num=v=>lang==="bn"?C.bnDigits(v):String(v);
const STR={
en:{sub:"Morich in Bangladesh — BBS totals, BARI varieties, Bogura dried, Halda, naga heat, planners, pantry log and quiz. Offline, no tracking.",
tabs:{guide:"Guide",types:"Varieties",planner:"Planner",quality:"Quality",log:"Pantry log",quiz:"Quiz"},
foot:"MUSE Project Factory Ω run #718 · Figures are dated and source-labelled; release yields are not farm averages.",
search:"Search varieties…",all:"All",bari:"BARI",local:"Local / landrace",heat:"Heat",yield:"Yield band (t/ha, green unless noted)",fav:"Favourite",
kitchen:"Kitchen heat planner",serv:"Servings",level:"Heat level",mild:"Mild",med:"Medium",hot:"Hot",form:"Form",green:"Green",dried:"Dried whole",powder:"Powder",naga:"Naga (tiny!)",calc:"Calculate",
kNote:"Planning bands only — taste varies by variety and season. Naga: start with a sliver.",
dry:"Fresh → dried estimator",freshKg:"Fresh ripe chilli (kg)",dryNote:"Scenario 15–25% of fresh weight (Halda survey: 1.98/7.94 ≈ 25%). Actual recovery varies with variety and drying.",
field:"Field planner",dec:"Land (decimal / শতক)",variety:"Variety",price:"Your price (Tk/kg, green)",fNote:"Uses the variety yield band shown in Varieties — station/release bands overstate typical farms (national average ≈7.5 t/ha).",
errServ:"Enter servings between 1 and 200.",errFresh:"Enter fresh kg above 0.",errField:"Check land, variety and price.",
grams:"grams total",perServ:"g per serving",pods:"approx. pods",driedOut:"kg dried (scenario band)",ha:"hectares",kgBand:"kg green (band)",value:"Tk value at your price (band)",
logKind:"Kind",buy:"Buy",harvest:"Harvest",dryK:"Dry",sell:"Sell",use:"Use",kg:"kg",date:"Date",note:"Note (optional)",add:"Add entry",empty:"No entries yet — your log stays in this browser only.",
totals:"Totals (kg)",exp:"Export JSON",imp:"Import JSON",erase:"Erase all",eraseHint:"Type DELETE to erase",del:"Delete",
errLog:"Check kind, form, kg and date (no future dates).",errImp:"Import failed: invalid file.",impOk:"Imported.",erased:"Erased.",
check:"Check answers",best:"Best score",score:"Score",qualityNote:"Six checks before you buy, dry or grind."},
bn:{sub:"বাংলাদেশের মরিচ — বিবিএসের হিসাব, বারি জাত, বগুড়ার শুকনো, হালদা, নাগার ঝাল, পরিকল্পনা, প্যান্ট্রি লগ ও কুইজ। অফলাইন, ট্র্যাকিং নেই।",
tabs:{guide:"গাইড",types:"জাত",planner:"পরিকল্পনা",quality:"মান যাচাই",log:"প্যান্ট্রি লগ",quiz:"কুইজ"},
foot:"MUSE Project Factory Ω রান #718 · সংখ্যাগুলো তারিখ ও উৎসসহ; অবমুক্তির ফলন খামারের গড় নয়।",
search:"জাত খুঁজুন…",all:"সব",bari:"বারি",local:"স্থানীয় জাত",heat:"ঝাল",yield:"ফলন-পরিসর (টন/হেক্টর, উল্লেখ না থাকলে কাঁচা)",fav:"প্রিয়",
kitchen:"রান্নাঘরের ঝাল-পরিকল্পনা",serv:"পরিবেশন সংখ্যা",level:"ঝালের মাত্রা",mild:"হালকা",med:"মাঝারি",hot:"ঝাল",form:"রূপ",green:"কাঁচা",dried:"শুকনো আস্ত",powder:"গুঁড়ো",naga:"নাগা (সামান্য!)",calc:"হিসাব করুন",
kNote:"শুধু পরিকল্পনার পরিসর — জাত ও মৌসুমে স্বাদ বদলায়। নাগা: এক টুকরো দিয়ে শুরু করুন।",
dry:"কাঁচা → শুকনো অনুমান",freshKg:"পাকা কাঁচা মরিচ (কেজি)",dryNote:"দৃশ্যকল্প: কাঁচা ওজনের ১৫–২৫% (হালদা জরিপ: ১.৯৮/৭.৯৪ ≈ ২৫%)। আসল পুনরুদ্ধার জাত ও শুকানোভেদে বদলায়।",
field:"মাঠ-পরিকল্পনা",dec:"জমি (শতক / decimal)",variety:"জাত",price:"আপনার দাম (টাকা/কেজি, কাঁচা)",fNote:"জাতের ফলন-পরিসর ব্যবহার করে — কেন্দ্র/অবমুক্তির পরিসর সাধারণ খামারের চেয়ে বেশি (জাতীয় গড় ≈৭.৫ টন/হেক্টর)।",
errServ:"পরিবেশন ১ থেকে ২০০-এর মধ্যে দিন।",errFresh:"কাঁচা কেজি ০-এর বেশি দিন।",errField:"জমি, জাত ও দাম যাচাই করুন।",
grams:"গ্রাম মোট",perServ:"গ্রাম প্রতি পরিবেশন",pods:"প্রায় ফল",driedOut:"কেজি শুকনো (দৃশ্যকল্প পরিসর)",ha:"হেক্টর",kgBand:"কেজি কাঁচা (পরিসর)",value:"আপনার দামে টাকার মূল্য (পরিসর)",
logKind:"ধরন",buy:"কেনা",harvest:"ফসল তোলা",dryK:"শুকানো",sell:"বিক্রি",use:"ব্যবহার",kg:"কেজি",date:"তারিখ",note:"নোট (ঐচ্ছিক)",add:"যোগ করুন",empty:"এখনো কোনো এন্ট্রি নেই — লগ শুধু এই ব্রাউজারেই থাকে।",
totals:"মোট (কেজি)",exp:"JSON রপ্তানি",imp:"JSON আমদানি",erase:"সব মুছুন",eraseHint:"মুছতে DELETE লিখুন",del:"মুছুন",
errLog:"ধরন, রূপ, কেজি ও তারিখ যাচাই করুন (ভবিষ্যৎ তারিখ নয়)।",errImp:"আমদানি ব্যর্থ: অবৈধ ফাইল।",impOk:"আমদানি হয়েছে।",erased:"মুছে ফেলা হয়েছে।",
check:"উত্তর যাচাই",best:"সেরা স্কোর",score:"স্কোর",qualityNote:"কেনা, শুকানো বা গুঁড়ো করার আগে ছয়টি যাচাই।"}};
const t=()=>STR[lang];
function renderChrome(){
  document.documentElement.lang=lang==="bn"?"bn":"en";
  $("subtitle").textContent=t().sub;$("foot").textContent=t().foot;
  $("langBtn").textContent=lang==="bn"?"English":"বাংলা";
  $("tabs").innerHTML=Object.keys(t().tabs).map(k=>`<button type="button" role="tab" data-tab="${k}" class="${k===tab?"active":""}">${t().tabs[k]}</button>`).join("");
  document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});
}
function card(x){return `<article class="card"><h3>${esc(x.t)}</h3><p>${esc(x.b)}</p><p class="src">${esc(x.s)}</p></article>`;}
function renderGuide(){$("app").innerHTML=`<div class="grid">${C.FACTS.map(f=>card(f[lang])).join("")}</div>`;}
function renderTypes(){
  $("app").innerHTML=`<div class="row"><input id="q" type="search" placeholder="${t().search}" aria-label="${t().search}">
  <select id="cat" aria-label="category"><option value="">${t().all}</option><option value="bari">${t().bari}</option><option value="local">${t().local}</option></select></div><div id="list" class="grid" style="margin-top:1rem"></div>`;
  const draw=()=>{
    const q=$("q").value.toLowerCase(),cat=$("cat").value;
    const items=C.TYPES.filter(x=>(!cat||x.cat===cat)&&(!q||(x.en.n+" "+x.bn.n+" "+x.en.d).toLowerCase().includes(q)));
    $("list").innerHTML=items.length?items.map(x=>`<article class="card"><button class="fav" data-fav="${x.id}" aria-label="${t().fav}">${favs.has(x.id)?"★":"☆"}</button>
      <h3>${esc(x[lang].n)}</h3><p>${esc(x[lang].d)}</p>
      <p>${t().heat}: ${"●".repeat(x.heat)}${"○".repeat(5-x.heat)} (${num(x.heat)}/5)<br>${t().yield}: ${num(x.yield[0])}–${num(x.yield[1])}</p>
      <p class="src">${esc(x[lang].s)}</p></article>`).join(""):`<p class="empty">${t().empty}</p>`;
    document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{favs.has(b.dataset.fav)?favs.delete(b.dataset.fav):favs.add(b.dataset.fav);
      localStorage.setItem("chili-favs",JSON.stringify([...favs]));draw();});
  };
  $("q").oninput=draw;$("cat").onchange=draw;draw();
}
function renderPlanner(){
  $("app").innerHTML=`
  <section class="card"><h3>${t().kitchen}</h3>
  <label>${t().serv}<input id="serv" type="number" value="4" min="1"></label>
  <label>${t().level}<select id="level"><option value="1">${t().mild}</option><option value="2" selected>${t().med}</option><option value="3">${t().hot}</option></select></label>
  <label>${t().form}<select id="form"><option value="green">${t().green}</option><option value="dried">${t().dried}</option><option value="powder">${t().powder}</option><option value="naga">${t().naga}</option></select></label>
  <p><button id="kcalc" class="primary" type="button">${t().calc}</button></p><div id="kout" class="out"></div><p class="src">${t().kNote}</p></section>
  <section class="card" style="margin-top:1rem"><h3>${t().dry}</h3>
  <label>${t().freshKg}<input id="fresh" type="number" value="10" min="0" step="any"></label>
  <p><button id="dcalc" class="primary" type="button">${t().calc}</button></p><div id="dout" class="out"></div><p class="src">${t().dryNote}</p></section>
  <section class="card" style="margin-top:1rem"><h3>${t().field}</h3>
  <label>${t().dec}<input id="dec" type="number" value="33" min="0" step="any"></label>
  <label>${t().variety}<select id="variety">${C.TYPES.map(x=>`<option value="${x.id}">${esc(x[lang].n)}</option>`).join("")}</select></label>
  <label>${t().price}<input id="price" type="number" value="80" min="0" step="any"></label>
  <p><button id="fcalc" class="primary" type="button">${t().calc}</button></p><div id="fout" class="out"></div><p class="src">${t().fNote}</p></section>`;
  $("kcalc").onclick=()=>{const r=C.kitchenHeat(Number($("serv").value),Number($("level").value),$("form").value);
    $("kout").innerHTML=r.ok?`${num(r.grams)} ${t().grams} (${num(r.perServing)} ${t().perServ})${r.pods?` · ${num(r.pods[0])}–${num(r.pods[1])} ${t().pods}`:""}`:`<span class="err">${t().errServ}</span>`;};
  $("dcalc").onclick=()=>{const r=C.dryYield(Number($("fresh").value));
    $("dout").innerHTML=r.ok?`${num(r.low)}–${num(r.high)} ${t().driedOut}`:`<span class="err">${t().errFresh}</span>`;};
  $("fcalc").onclick=()=>{const r=C.fieldPlan(Number($("dec").value),$("variety").value,Number($("price").value));
    $("fout").innerHTML=r.ok?`${num(r.ha)} ${t().ha} · ${num(r.lowKg)}–${num(r.highKg)} ${t().kgBand} · ${num(r.lowValue)}–${num(r.highValue)} ${t().value}`:`<span class="err">${t().errField}</span>`;};
}
function renderQuality(){$("app").innerHTML=`<p>${t().qualityNote}</p><div class="grid">${C.QUALITY.map(q=>card({...q[lang],s:""})).join("")}</div>`;}
function saveLog(){localStorage.setItem("chili-log",JSON.stringify(log));}
function renderLog(){
  const today=new Date().toISOString().slice(0,10),tot=C.logTotals(log);
  $("app").innerHTML=`<section class="card"><div class="row">
  <label>${t().logKind}<select id="kind">${C.LOG_KINDS.map(k=>`<option value="${k}">${t()[k==="dry"?"dryK":k]}</option>`).join("")}</select></label>
  <label>${t().form}<select id="lform"><option value="green">${t().green}</option><option value="dried">${t().dried}</option><option value="powder">${t().powder}</option></select></label>
  <label>${t().kg}<input id="lkg" type="number" value="1" min="0" step="any"></label>
  <label>${t().date}<input id="ldate" type="date" value="${today}"></label></div>
  <label>${t().note}<input id="lnote" type="text" maxlength="200"></label>
  <p><button id="add" class="primary" type="button">${t().add}</button></p><div id="lmsg"></div></section>
  <p>${t().totals}: ${C.LOG_KINDS.map(k=>`${t()[k==="dry"?"dryK":k]} ${num(tot[k])}`).join(" · ")}</p>
  ${log.length?log.map((e,i)=>`<div class="card" style="margin-bottom:.6rem">${num(e.date)} · ${t()[e.kind==="dry"?"dryK":e.kind]} · ${esc(e.form)} · ${num(e.kg)} ${t().kg} ${esc(e.note||"")}
    <button data-del="${i}" type="button">${t().del}</button></div>`).join(""):`<p class="empty">${t().empty}</p>`}
  <div class="row"><button id="exp" type="button">${t().exp}</button>
  <label>${t().imp}<input id="imp" type="file" accept="application/json"></label></div>
  <label>${t().eraseHint}<input id="eraseTxt" type="text"></label>
  <p><button id="erase" type="button">${t().erase}</button></p>`;
  $("add").onclick=()=>{const e={kind:$("kind").value,form:$("lform").value,kg:Number($("lkg").value),date:$("ldate").value,note:$("lnote").value};
    const v=C.validateLog(e,today);
    if(!v.ok){$("lmsg").innerHTML=`<span class="err">${t().errLog}</span>`;return;}
    log.push(e);saveLog();renderLog();};
  document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{log.splice(Number(b.dataset.del),1);saveLog();renderLog();});
  $("exp").onclick=()=>{const a=document.createElement("a");
    a.href=URL.createObjectURL(new Blob([JSON.stringify(log,null,2)],{type:"application/json"}));
    a.download="chili-bd-log.json";a.click();URL.revokeObjectURL(a.href);};
  $("imp").onchange=async()=>{try{const data=JSON.parse(await $("imp").files[0].text());
    const v=C.validateImport(data,today);
    if(!v.ok)throw new Error(v.err);
    log=v.entries;saveLog();renderLog();}catch{$("lmsg").innerHTML=`<span class="err">${t().errImp}</span>`;}};
  $("erase").onclick=()=>{if($("eraseTxt").value==="DELETE"){log=[];saveLog();renderLog();}};
}
function renderQuiz(){
  const best=localStorage.getItem("chili-quiz-best");
  $("app").innerHTML=C.QUIZ.map((q,i)=>`<fieldset><legend>${num(i+1)}. ${esc(q.q[lang])}</legend>
    ${q.o.map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}"> ${esc(o[lang])}</label>`).join("")}
    <p class="src" id="e${i}"></p></fieldset>`).join("")+
    `<p><button id="check" class="primary" type="button">${t().check}</button></p>
     <div id="score" class="out">${best?`${t().best}: ${num(best)}/${num(C.QUIZ.length)}`:""}</div>`;
  $("check").onclick=()=>{let s=0;
    C.QUIZ.forEach((q,i)=>{const sel=document.querySelector(`input[name="q${i}"]:checked`);
      if(sel&&Number(sel.value)===q.a)s++;$("e"+i).textContent=q.e[lang];});
    const prev=Number(localStorage.getItem("chili-quiz-best")||0);
    if(s>prev)localStorage.setItem("chili-quiz-best",String(s));
    $("score").textContent=`${t().score}: ${num(s)}/${num(C.QUIZ.length)} · ${t().best}: ${num(Math.max(s,prev))}/${num(C.QUIZ.length)}`;};
}
function render(){renderChrome();
  ({guide:renderGuide,types:renderTypes,planner:renderPlanner,quality:renderQuality,log:renderLog,quiz:renderQuiz})[tab]();}
$("langBtn").onclick=()=>{lang=lang==="bn"?"en":"bn";localStorage.setItem("chili-lang",lang);render();};
render();

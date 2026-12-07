// Generated from engine.mjs and app.mjs; do not edit directly.
(function(){
'use strict';
function start(scenario, seed=Math.random()) {
  const people=["Ellis","Bennett","Clarke","Reed","Foster","Morgan"];
  const surn=people[Math.floor(seed*people.length)%people.length];
  const email="placements."+surn.toLowerCase()+"@example.com";
  return {scenario, role:"Receptionist",name:"Alex "+surn,email, available:seed<.55, generic:seed>.8, done:false, turns:0, seen:{}, pending:"", next:"", last:"Good morning, Westbridge Exports. How can I help you?", questions:0};
}

function turn(s, input) {
  if(s.done)return {text:"The call has ended.",role:"Coach"};
  const t=input.toLowerCase().replace(/’/g,"'").trim();
  if(!t)return {text:"Sorry, could you repeat that, please?",role:s.role};
  const reply=(text,role=s.role)=>{s.last=text;return {text,role}};
  const close=/^(end call|goodbye|bye)[.! ]*$|(?:thanks|thank you).*\b(?:goodbye|bye)\b|\bhave a (?:nice|great|lovely) day\b/.test(t);
  if(close){s.done=true;s.seen.closed=true;return reply("Thank you for calling. Goodbye.")}
  if(/^(repeat(?:,? please)?|sorry,? could you repeat that(?:,? please)?)\W*$/.test(t))return reply(s.last);
  s.turns++;
  if(/\b(?:my name is|this is|i am called|i'm called)\b/.test(t))s.seen.intro=true;
  const purpose=/\b(?:internship|work placement|placement|intern|application|apply)\b/.test(t);
  if(purpose)s.seen.purpose=true;
  const askName=/\b(?:who|whose|name|whom)\b/.test(t)&&/\b(?:contact|send|responsible|manager|application|recruit|name|placement|address)\w*/.test(t);
  const askEmail=/\b(?:e-?mail|mail address)\b/.test(t)&&/\b(?:what|which|give|tell|have|get|address|send|could|can|may)\b/.test(t);
  const spelling=/\bspell\b/.test(t);
  const callback=/\b(?:call back|ring back|call again|appointment|arrange a call|available|speak again)\b/.test(t);
  const transfer=/\b(?:speak|talk|put me through|transfer)\b/.test(t)&&/\b(?:manager|recruit|person|them|him|her|alex)\b/.test(t);
  const status=/\b(?:status|follow up|following up|feedback|heard|received|review|decision|update|application)\b/.test(t);
  const readName=t.replace(/[^a-z]/g,"").includes(s.name.split(" ").pop().toLowerCase());
  const readEmail=t.replace(/\s+at\s+/g,"@").replace(/\s+dot\s+/g,".").replace(/\s/g,"").includes(s.email);
  if((s.seen.name&&readName&&!askName)||(s.seen.email&&readEmail&&!askEmail)){s.seen.checked=true;return reply("Yes, that's correct.")}
  if(spelling&&s.seen.name){s.seen.spelled=true;return reply(s.name.split("").map(c=>c===" "?", ":c.toUpperCase()).join(" ")+".")}
  if(callback){s.seen.next=true;s.next="Call back Thursday after 10 am (fictional).";return reply("Thursday after ten would be a good time to call back.")}
  if(s.role==="Receptionist"){
    if(transfer){if(!s.available){s.pending="unavailable";return reply("I'm afraid the manager is in a meeting. Would you like to leave a message?")}s.role="Manager";s.pending="introduce";s.seen.manager=true;return reply("Certainly. I'll put you through. ... Good morning, "+s.name+" speaking. How can I help you?","Transfer / Manager")}
    if(/\b(?:leave|take|pass on)\b.*\bmessage\b/.test(t)||s.pending==="unavailable"&&/^(yes|certainly|please)\b/.test(t)){s.pending="message";return reply("Certainly. What message would you like me to pass on?")}
    if(s.pending==="message"){s.pending="";s.seen.next=true;s.next="Reception will pass on your fictional message.";return reply("Thank you. I'll pass that message on.")}
    if(askName||askEmail){const a=[];if(askName){s.seen.name=true;a.push("The person to contact is "+s.name+".")}if(askEmail){s.seen.email=true; if(s.generic)s.email="enquiries@example.com";a.push((s.generic?"Please use our general email address: ":"You can send it to ")+s.email+".")}return reply(a.join(" "))}
    if(s.scenario===2&&status){if(!s.seen.date){if(/\b(?:week|day|monday|tuesday|wednesday|thursday|friday|ago|yesterday)\b/.test(t))s.seen.date=true;else{s.pending="date";return reply("When did you send your application?")}}if(!s.seen.recipient){s.pending="recipient";return reply("Who did you address it to?")}s.seen.status=true;return reply("Your application is still being reviewed.")}
    if(s.scenario===2&&s.pending==="date"&&/\b(?:week|day|ago|monday|tuesday|wednesday|thursday|friday|yesterday)\b/.test(t)){s.seen.date=true;s.pending="recipient";return reply("Who did you address it to?")}
    if(s.scenario===2&&s.pending==="recipient"&&t.length>2){s.seen.recipient=true;s.seen.status=true;s.pending="";return reply("Thank you. Your application is still being reviewed.")}
    if(purpose)return reply("I see. What would you like to know?");
    return reply("Sorry, could you explain what you're calling about?");
  }
  if(/\b(?:send|resend|forward)\b.*\b(?:application|cv|email)\b/.test(t)){s.seen.next=true;s.next="Send a fictional application.";return reply("Please send your application to "+s.email+". I'll have a look at it.")}
  if(s.pending==="introduce"){s.pending="course";s.questions++;return reply("Could you tell me a little about your course?")}
  if(s.pending==="course"){s.pending="tasks";s.questions++;return reply("What kind of tasks could you help us with?")}
  if(s.pending==="tasks"){s.pending="duration";s.questions++;return reply("How long would your placement last?")}
  if(s.pending==="duration"){s.pending="concern";return reply("We're a small team and have limited time to supervise a placement.")}
  if(s.pending==="concern"){s.pending="";return reply("Thank you for explaining. We'd need to discuss this internally.")}
  if(/\b(?:next step|hear back|decision|what happens|when)\b/.test(t)){s.seen.next=true;s.next="Check back next week (fictional).";return reply("Please check back next week. I can't promise a placement at this stage.")}
  return reply("I see. Is there anything else you'd like to ask?");
}

function report(s){
  const target=s.scenario===1?(s.seen.name&&s.seen.email):!!(s.seen.status||s.seen.manager);
  const full=target&&(s.scenario===1?!!s.seen.checked:!!s.seen.next);
  const strength=s.seen.checked?"You checked contact information.":s.seen.purpose?"You mentioned the purpose of the call.":s.seen.next?"You arranged a next step.":"You completed a practice attempt.";
  const improve=s.scenario===1&&!target?"Ask for both the contact name and email address.":s.scenario===1&&!s.seen.checked?"Read back the contact details to confirm them.":!s.seen.next?"Confirm the next step before ending.":"Practise a concise introduction and closing.";
  return `BTS CI Phone Coach — Practice report\nScenario ${s.scenario} | Rules-based practice\nObjective: ${full?"achieved":target||s.seen.next?"partly achieved":"not yet observed"}\n${strength}\nNext practice: ${improve}\n${s.next?"Next step: "+s.next+"\n":""}Useful expressions:\nCould you confirm that for me, please?\n${s.scenario===1?"Who should I send my application to?":"When could I expect to hear back from you?"}\nIndicative feedback; not authenticated or a language assessment.`;
}
const $=id=>document.getElementById(id);
let state=null, recognition=null, generation=0, voiceOn=false;
const log=$('dialogue'), input=$('reply'), status=$('speech-status');
function append(role,message){const p=document.createElement('p'), b=document.createElement('strong');b.textContent=role+': ';p.append(b,document.createTextNode(message));log.append(p);log.scrollTop=log.scrollHeight;}
function stopAudio(){generation++;if(recognition){try{recognition.abort()}catch{}recognition=null}window.speechSynthesis?.cancel();$('mic').textContent='Speak / Parler';}
function speak(message){if(!voiceOn||!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;const voices=speechSynthesis.getVoices().filter(v=>v.localService&&/^en(-|$)/i.test(v.lang));const voice=voices.find(v=>v.lang==='en-GB')||voices[0];if(!voice){status.textContent='No local English voice available. Read the reply on screen.';return;}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(message);u.voice=voice;u.lang=voice.lang;u.rate=.88;speechSynthesis.speak(u);}
function launch(n){stopAudio();state=start(n);input.value='';status.textContent='Microphone is optional and requires local English recognition support.';log.replaceChildren();$('practice').hidden=false;$('summary').hidden=true;$('reply').disabled=false;$('send').disabled=false;$('end').disabled=false;$('mic').disabled=false;append('Receptionist',state.last);speak(state.last);$('practice').scrollIntoView({block:'start'});input.focus({preventScroll:true});}
function finish(){if(!state||!state.done)return;stopAudio();$('report').textContent=report(state);$('summary').hidden=false;input.disabled=true;$('send').disabled=true;$('end').disabled=true;$('mic').disabled=true;$('summary').scrollIntoView({block:'nearest'});}
function submit(value){if(!state||state.done||!value.trim())return;stopAudio();append('You',value);const result=turn(state,value);append(result.role,result.text);input.value='';if(state.done){finish();speak(result.text)}else{speak(result.text);input.focus()}}
document.querySelectorAll('[data-scenario]').forEach(b=>b.addEventListener('click',()=>launch(Number(b.dataset.scenario))));
$('call-form').addEventListener('submit',e=>{e.preventDefault();submit(input.value)});
$('end').addEventListener('click',()=>submit('End call'));
$('listen').addEventListener('change',e=>{voiceOn=e.target.checked;if(!voiceOn)window.speechSynthesis?.cancel();else if(state&&!state.done)speak(state.last)});
$('mic').addEventListener('click',async()=>{if(!state||state.done)return;if(recognition){try{recognition.stop()}catch{}return}stopAudio();const token=generation;const R=window.SpeechRecognition||window.webkitSpeechRecognition;try{if(!window.isSecureContext||!R||typeof R.available!=='function'||!('processLocally' in new R()))throw Error('Local recognition is not supported on this browser. Type your reply instead.');if(await R.available({langs:['en-GB'],processLocally:true})!=='available')throw Error('The local English speech pack is not installed. Type your reply instead.');if(token!==generation||state.done)return;const r=new R();r.processLocally=true;if(r.processLocally!==true)throw Error('Local recognition unavailable.');r.lang='en-GB';r.continuous=false;r.interimResults=false;recognition=r;let words=[];r.onresult=e=>{if(token!==generation)return;for(let i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal)words.push(e.results[i][0].transcript)};r.onerror=()=>{if(token!==generation)return;status.textContent='Microphone unavailable. Type your reply instead.'};r.onend=()=>{if(token!==generation)return;recognition=null;$('mic').textContent='Speak / Parler';if(words.length){input.value=words.join(' ');status.textContent='Check your transcript, then send.';input.focus()}};r.start();$('mic').textContent='Stop listening';status.textContent='Listening locally…';}catch(e){if(token===generation){recognition=null;status.textContent=e.message;}}});
$('download').addEventListener('click',()=>{if(!state?.done)return;const url=URL.createObjectURL(new Blob([report(state)],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='phone-coach-practice.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
$('reset').addEventListener('click',()=>{stopAudio();state=null;log.replaceChildren();input.value='';$('practice').hidden=true;$('summary').hidden=true;document.querySelector('[data-scenario]').focus()});
const ready=document.getElementById('engine-status');
ready.textContent='Ready. Choose First call or Follow-up call. / Prêt : choisis un scénario.';
document.querySelectorAll('[data-scenario]').forEach(b=>{b.disabled=false;});
})();

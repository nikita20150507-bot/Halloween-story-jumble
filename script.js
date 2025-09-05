/* ===== DOM ===== */
const $ = s => document.querySelector(s);
const html = document.documentElement;
const levelScreen = $('#levelScreen');
const gameScreen  = $('#gameScreen');
const rowsWrap    = $('#rows');
const backBtn     = $('#backBtn');
const bwBtn       = $('#bwBtn');
const genBtn      = $('#genBtn');
const startBtn    = $('#startBtn');
const ideaText    = $('#ideaText');
const guideBtn    = $('#guideBtn');
const guideModal  = $('#guideModal');
const guideOk     = $('#guideOk');

/* ===== Emoji rain ===== */
const EMOJIS = ["🎃","🧛‍♂️","🧟‍♀️","🧙‍♀️","🕸️","🕷️","🦇","👻","🕯️","🪄","🧪","💀","🧹"];
function buildRain(){
  const layer = $('#emojiRain'); layer.innerHTML="";
  const count = 28;
  for(let i=0;i<count;i++){
    const span = document.createElement('span');
    span.className='drop';
    span.textContent = EMOJIS[Math.floor(Math.random()*EMOJIS.length)];
    span.style.setProperty('--x', Math.floor(Math.random()*100)+'%');
    span.style.setProperty('--dur', (8+Math.random()*12)+'s');
    span.style.fontSize = (18+Math.random()*28)+'px';
    span.style.animationDelay = (-Math.random()*10)+'s';
    layer.appendChild(span);
  }
}
buildRain();

/* ===== Ideas ===== */
const KIDS_CORE_25 = [
 "Make a story about a friendly 👻 who wants a new friend.",
 "Tell us about the witch’s busy day 🧙‍♀️.",
 "A pumpkin 🎃 gets lost on Halloween night.",
 "Write about a shy vampire 🧛‍♂️ at a birthday party.",
 "Describe a school haunted by a silly ghost 👻.",
 "Two bats 🦇 start a band.",
 "The candy shop runs out of candy 🍬 — what happens?",
 "A skeleton 💀 learns to dance.",
 "A black cat 🐈‍⬛ brings good luck.",
 "A brave kid helps a ghost find home.",
 "A tiny witch loses her hat.",
 "A monster wants to say sorry.",
 "The jack‑o’‑lanterns throw a picnic.",
 "Spiders 🕷️ make a web city.",
 "A magic broom 🧹 goes on a trip.",
 "A mummy likes to skateboard.",
 "A zombie wants healthy food 🥗.",
 "A rainy Halloween saves the day.",
 "A flashlight adventure in a dark garden.",
 "Write about trick‑or‑treat with a surprise.",
 "The friendly haunted house 🏚️.",
 "A potion 🧪 that makes you laugh.",
 "A costume contest at school.",
 "A cat and an owl solve a puzzle.",
 "The moon loses its light 🌕."
];
const KIDS_A1_25 = [
 "There is a witch in the park. What happens?",
 "There are two pumpkins on the table. Tell the story.",
 "It is a rainy night. A cat is hiding. What do you do?",
 "A ghost is in your room. You are not scared. Why?",
 "You and a friend are carving a pumpkin. Describe it.",
 "The vampire is hungry. What can he eat instead of blood?",
 "The skeleton is dancing at school. Who is watching?",
 "A bat is flying over your house. Where is it going?",
 "There is a spider in the kitchen. What do you say?",
 "You are wearing a costume. Where are you going?",
 "The moon is very bright. What are people doing?",
 "There are candles in the window. Who put them there?",
 "A witch is cooking soup. What is in the pot?",
 "Your family is making decorations. Describe the colors.",
 "A zombie is walking slowly. How can you help?",
 "There is a party tonight. What food do you bring?",
 "You are knocking on doors. What do people give you?",
 "The street is dark. You have a flashlight. What do you see?",
 "There are strange footprints in the garden. Who made them?",
 "You are painting a mask. What color is it? Why?",
 "There is music outside. Who is singing?",
 "You are drawing a haunted house. Describe it.",
 "There is a big hat on the floor. Who lost it?",
 "You are helping a ghost find a home. Where is it?",
 "There are jack‑o’‑lanterns on the stairs. Who made them?"
];
const KIDS_IDEAS = shuffle([...KIDS_CORE_25, ...KIDS_A1_25]); // 50

const TEENS_IDEAS = [
  "Write a suspenseful night walk where you hear footsteps behind you.",
  "A ‘haunted’ rumor spreads online — is it real or a prank?",
  "A skeptical teen spends a night in a haunted house 🏚️.",
  "The new student might be a witch — or just very smart.",
  "Describe a Halloween that goes wrong and how you fix it.",
  "Your town bans trick‑or‑treat — write a protest story.",
  "A family secret is revealed during a power outage.",
  "A vampire 🧛‍♂️ chooses not to drink blood — what then?",
  "You receive texts from your future self.",
  "A potion backfires and swaps two characters’ skills.",
  "A black cat crosses your path again and again — why?",
  "You hear music from an empty graveyard.",
  "Rewrite a fairy tale as a Halloween thriller.",
  "A streaming challenge at an abandoned school.",
  "Neighbors vanish on Halloween — follow the clues.",
  "A non‑magical friend in a school of magic.",
  "Your costume becomes your real identity overnight.",
  "A ghost wants you to deliver a message.",
  "Write about the ethics of witchcraft in modern life.",
  "A bat 🦇 viewpoint: what humans look like tonight.",
  "A skeleton 💀 detective solves a candy‑heist case.",
  "The moon refuses to rise — negotiate with it.",
  "Haunted AI: your phone starts finishing your thoughts.",
  "A graveyard caretaker tells the truth.",
  "A witch loses magic for one day — and learns.",
  "An apology between a monster and a hero.",
  "A prank becomes dangerous — choose courage.",
  "Write a friendship story across worlds.",
  "A cursed object on a yard sale.",
  "A time loop that resets every 31st.",
  "A ghost roommate with strong opinions.",
  "An urban legend you create tonight.",
  "A mysterious map appears on candy wrappers.",
  "You must host peace talks among monsters.",
  "The last candle 🕯️ protects the city.",
  "A skeptic records evidence — or thinks so.",
  "A historical diary found in the attic.",
  "An immigrant’s first Halloween in your city.",
  "A healer witch versus fear and rumors.",
  "A mascot costume that won’t come off.",
  "A storm brings creatures from the lake.",
  "A pact with a pumpkin spirit 🎃.",
  "A gamer trapped inside a horror level.",
  "School hallway after hours — who’s there?",
  "A haunted playlist that changes itself.",
  "A familiar becomes human for one night.",
  "A museum exhibit wakes up.",
  "A dream that keeps continuing each night.",
  "Write the origin of a local legend.",
  "Your best/worst Halloween — and why."
];

/* ===== Word banks ===== */
const w = (emo, txt)=>({emo, w:txt});
const pick30 = (hCore, genPool)=> shuffle([...hCore, ...genPool]).slice(0,30);

const KIDS = {
  nouns: pick30(
    [w("🎃","pumpkin"),w("👻","ghost"),w("🧙‍♀️","witch"),w("🦇","bat"),w("🕷️","spider"),
     w("🕸️","web"),w("💀","skeleton"),w("🧛‍♂️","vampire"),w("🧟‍♂️","zombie"),w("🕯️","candle"),
     w("🏚️","house"),w("🐈‍⬛","black cat"),w("🍬","candy"),w("🧪","potion"),w("🧹","broom")],
    [w("🌕","moon"),w("⭐","star"),w("🎒","bag"),w("🏫","school"),w("🧁","cupcake"),
     w("🪄","magic wand"),w("🚪","door"),w("🌧️","rain"),w("🌳","tree"),w("🪙","coin"),
     w("🕰️","clock"),w("📚","book"),w("🛤️","road"),w("🧸","toy"),w("🖍️","crayon")]
  ),
  verbs: pick30(
    [w("🏃","run"),w("🪄","cast"),w("🧹","fly"),w("🔮","mix"),w("😱","scare"),w("👀","see"),
     w("🎃","carve"),w("🍬","share"),w("👂","hear"),w("📣","call"),w("👣","follow"),w("😄","smile")],
    [w("🧒","help"),w("✋","stop"),w("🤝","meet"),w("🚶","walk"),w("🕺","dance"),w("🛏️","sleep"),
     w("⚽","play"),w("🍽️","eat"),w("💡","think"),w("📦","find"),w("🏠","come"),w("📝","write")]
  ),
  adjectives: pick30(
    [w("✨","magic"),w("😱","scary"),w("😊","friendly"),w("🙈","shy"),w("🕯️","dark"),
     w("🌟","bright"),w("😂","funny"),w("🧊","cold"),w("🔥","hot")],
    [w("🧒","young"),w("🏋️","strong"),w("🐢","slow"),w("⚡","fast"),w("🌧️","rainy"),
     w("🍬","sweet"),w("📢","loud"),w("🤫","quiet"),w("🆕","new")]
  ),
  helpers: [
    "first","then","after that","finally","because","but","and","so",
    "in the beginning","at night","in the morning","suddenly","next","later",
    "at last","in the end","near the house","on Halloween","with friends",
    "for a while","after school","at home","in the garden","under the moon",
    "behind the tree","before dinner","a moment later","right away","at once","of course"
  ]
};

const TEENS = {
  nouns: pick30(
    [w("🎃","jack‑o’‑lantern"),w("👻","spirit"),w("🧙‍♀️","witch"),w("🧛‍♂️","vampire"),
     w("💀","skeleton"),w("🕯️","candlelight"),w("🧪","potion"),w("🏚️","mansion"),
     w("🕸️","cobweb"),w("🦇","bat"),w("🐈‍⬛","black cat"),w("🧟‍♂️","zombie")],
    [w("📜","diary"),w("🔑","key"),w("🪞","mirror"),w("📱","phone"),w("🎭","costume"),
     w("⌛","time loop"),w("🧠","memory"),w("🗺️","map"),w("🔦","flashlight"),
     w("🏙️","city"),w("🚪","threshold"),w("🌫️","fog")]
  ),
  verbs: pick30(
    [w("👻","haunt"),w("🪄","enchant"),w("🕯️","summon"),w("👣","stalk"),w("👂","overhear"),
     w("🕵️","investigate"),w("🤫","whisper"),w("🔁","repeat"),w("📸","record")],
    [w("🧠","realize"),w("🧭","discover"),w("🪤","avoid"),w("🤝","forgive"),w("🧰","fix"),
     w("🪤","trap"),w("🎭","pretend"),w("📩","receive"),w("🗣️","confess"),
     w("🧩","connect"),w("📵","ban"),w("🛡️","protect")]
  ),
  adjectives: pick30(
    [w("🌘","eerie"),w("🕯️","dim"),w("🌫️","foggy"),w("🧊","chilling"),w("🧠","clever"),
     w("⚡","sudden"),w("🖤","gothic"),w("🔮","mystic")],
    [w("🧭","curious"),w("🧱","brave"),w("🧩","complex"),w("📢","loud"),w("🤫","silent"),
     w("🪶","light"),w("🧪","experimental"),w("💬","persuasive")]
  ),
  adverbs: pick30(
    [w("🌙","quietly"),w("⚡","suddenly"),w("👣","slowly"),w("🔥","boldly"),w("🧠","carefully"),
     w("🌫️","barely"),w("🕯️","softly")],
    [w("🕰️","finally"),w("🎯","exactly"),w("🤔","perhaps"),w("🚫","hardly"),w("🎭","secretly"),
     w("💨","quickly"),w("🧭","nearby"),w("🧪","strangely"),w("✅","surely")]
  ),
  helpers: [
    "first","then","afterwards","meanwhile","however","because","although","therefore",
    "in the beginning","at midnight","by the river","in the attic","at last","in the end",
    "to be honest","for a moment","after school","during the storm","under the moonlight",
    "on Halloween night","suddenly","from nowhere","as a result","in fact","in short",
    "for example","on the other hand","in the distance","by the gate","later on","eventually"
  ],
  tenses: [
    "Use Past Simple","Use Past Continuous","Use Past Perfect","Use Present Simple",
    "Mix Past Simple & Continuous","Use Present Perfect","Use ‘going to’ future",
    "Use First Conditional","Use Reported Speech","Use Passive for 1 sentence"
  ]
};

/* ===== Categories ===== */
const CATS_KIDS = [
  {key:'nouns', label:'Nouns', emoji:true},
  {key:'verbs', label:'Verbs', emoji:true},
  {key:'adjectives', label:'Adjectives', emoji:true},
  {key:'helpers', label:'Helper Words', emoji:false}
];
const CATS_TEENS = [
  {key:'nouns', label:'Nouns', emoji:true},
  {key:'verbs', label:'Verbs', emoji:true},
  {key:'adjectives', label:'Adjectives', emoji:true},
  {key:'adverbs', label:'Adverbs', emoji:true},
  {key:'helpers', label:'Helper Words', emoji:false},
  {key:'tenses', label:'Tense hint', emoji:false}
];

let level=null, started=false;

/* ===== Utils ===== */
function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
const getVal = it => (typeof it==='string'? it : it.w);
function randomFrom(pool, avoidVal){
  const arr = pool.filter(it => getVal(it) !== avoidVal);
  return arr[Math.floor(Math.random()*arr.length)];
}
function randomUniqueFrom(pool, usedSet){
  const candidates = pool.filter(it => !usedSet.has(getVal(it)));
  if(candidates.length===0) return pool[Math.floor(Math.random()*pool.length)];
  return candidates[Math.floor(Math.random()*candidates.length)];
}

/* ===== UI Builders ===== */
function makeChip(item, emojiOn=true){
  const btn=document.createElement('button');
  btn.className='chip'+(emojiOn?'':' helper');
  if(emojiOn && item.emo){
    btn.innerHTML=`<span class="emo">${item.emo}</span><span class="txt">${item.w}</span>`;
    btn.dataset.val=item.w;
  }else{
    const val=(typeof item==='string')?item:item.w;
    btn.innerHTML=`<span class="txt">${val}</span>`;
    btn.dataset.val=val;
  }
  return btn;
}

function buildRows(){
  rowsWrap.innerHTML='';
  const model=(level==='kids')?KIDS:TEENS;
  const cats=(level==='kids')?CATS_KIDS:CATS_TEENS;

  cats.forEach(cat=>{
    const row=document.createElement('div'); row.className='row card3d';
    const label=document.createElement('div'); label.className='rowLabel'; label.textContent=cat.label;
    const strip=document.createElement('div'); strip.className='strip'; strip.dataset.key=cat.key;
    const ctrls=document.createElement('div'); ctrls.className='controls';

    const plus=document.createElement('button'); plus.className='btnMini pill3d'; plus.textContent='+';
    const minus=document.createElement('button'); minus.className='btnMini pill3d'; minus.textContent='–';

    const pool=model[cat.key];

    // === УНИКАЛЬНОЕ ДОБАВЛЕНИЕ ПЕРВИЧНОГО НАБОРА ===
    plus.onclick=()=>{
      if(started) return;
      if(strip.children.length>=10) return;

      // собрать уже стоящие значения в этой строке
      const existing = new Set([...strip.children].map(ch => ch.dataset.val));
      // выбрать слово, которого ещё нет в этой строке
      const picked = randomUniqueFrom(pool, existing);

      const chip=makeChip(picked,cat.emoji);

      // обработчик тапа по чипу
      chip.onclick=()=>{
        if(started){
          chip.classList.toggle('used');
        }else{
          // при редактировании можно менять на любое (дубликаты разрешены)
          const cur=chip.dataset.val;
          const next=randomFrom(pool,cur);
          if(!next) return;
          if(cat.emoji && next.emo){
            chip.innerHTML=`<span class="emo">${next.emo}</span><span class="txt">${next.w}</span>`;
            chip.dataset.val=next.w;
          }else{
            const v=(typeof next==='string')?next:next.w;
            chip.innerHTML=`<span class="txt">${v}</span>`;
            chip.dataset.val=v;
          }
        }
      };

      strip.appendChild(chip);
    };

    minus.onclick=()=>{ if(started) return; strip.lastElementChild?.remove(); };

    ctrls.append(plus,minus);
    row.append(label,strip,ctrls);
    rowsWrap.appendChild(row);
  });
}

/* ===== Navigation ===== */
levelScreen.addEventListener('click',e=>{
  const btn=e.target.closest('.levelCard'); if(!btn) return;
  level=btn.dataset.level; started=false;
  ideaText.textContent='Tap “Generate” to get an idea 💡';
  startBtn.textContent='Start'; genBtn.disabled=false;
  buildRows();
  levelScreen.hidden=true; gameScreen.hidden=false; backBtn.hidden=false;
  showGuide(true);
});

backBtn.onclick=()=>{
  gameScreen.hidden=true; levelScreen.hidden=false; backBtn.hidden=true;
  started=false; hideGuide();
};

/* ===== B/W ===== */
bwBtn.onclick=()=>{
  html.classList.toggle('bw');
  $('#emojiRain').style.display=html.classList.contains('bw')?'none':'block';
  if(!html.classList.contains('bw')) buildRain();
};

/* ===== Idea & Start ===== */
genBtn.onclick=()=>{
  if(!level) return;
  const pool=(level==='kids')?KIDS_IDEAS:TEENS_IDEAS;
  ideaText.textContent=pool[Math.floor(Math.random()*pool.length)];
};

startBtn.onclick=()=>{
  started=!started;
  startBtn.textContent = started? 'Editing' : 'Start';
  document.querySelectorAll('.controls').forEach(c=> c.style.visibility = started? 'hidden' : 'visible');
  if(!started){ document.querySelectorAll('.chip.used').forEach(ch=> ch.classList.remove('used')); }
};

/* ===== Guide modal ===== */
function showGuide(auto=false){ guideModal.classList.remove('hidden'); if(auto) guideBtn.classList.add('active'); }
function hideGuide(){ guideModal.classList.add('hidden'); guideBtn.classList.remove('active'); }
guideBtn.onclick=()=> guideModal.classList.contains('hidden')?showGuide():hideGuide();
guideOk.onclick=hideGuide;
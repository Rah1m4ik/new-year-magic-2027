// NEW YEAR MAGIC 2027 — интерактивность сайта
const $ = (id) => document.getElementById(id);
let toastTimer;
function toast(message) {
  const el = $("toast"); el.textContent = message; el.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 2300);
}

// Меню на телефоне
$("menuToggle").addEventListener("click", () => $("nav").classList.toggle("open"));
document.querySelectorAll("nav a").forEach(a => a.addEventListener("click", () => $("nav").classList.remove("open")));

// Таймер и живые часы — время берётся с устройства пользователя
const targetDate = new Date(2027, 0, 1, 0, 0, 0).getTime();
function updateTime() {
  const now = Date.now(), left = targetDate - now;
  $("clock").textContent = new Date().toLocaleTimeString("ru-RU");
  if (left <= 0) {
    ["days","hours","minutes","seconds"].forEach(id => $(id).textContent = "00");
    $("timerMessage").textContent = "🎉 С Новым 2027 годом! Пусть год будет прекрасным!";
    return;
  }
  $("days").textContent = String(Math.floor(left / 86400000)).padStart(2,"0");
  $("hours").textContent = String(Math.floor(left / 3600000) % 24).padStart(2,"0");
  $("minutes").textContent = String(Math.floor(left / 60000) % 60).padStart(2,"0");
  $("seconds").textContent = String(Math.floor(left / 1000) % 60).padStart(2,"0");
}
updateTime(); setInterval(updateTime, 1000);

// Смена светлой и тёмной темы
$("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("light");
  $("themeBtn").textContent = document.body.classList.contains("light") ? "🌙" : "☀️";
});

// Снег на canvas
const canvas = $("snow"), ctx = canvas.getContext("2d");
let flakes = [];
function resizeSnow() { canvas.width = innerWidth; canvas.height = innerHeight; }
function resetFlakes() { flakes = Array.from({length: 115}, () => ({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:Math.random()*2.4+.7,s:Math.random()*1.1+.45,w:Math.random()*.5-.25})); }
resizeSnow(); resetFlakes(); addEventListener("resize", () => {resizeSnow();resetFlakes();});
function drawSnow() {
  ctx.clearRect(0,0,canvas.width,canvas.height); ctx.fillStyle = "rgba(255,255,255,.85)";
  flakes.forEach(f => {ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fill();f.y+=f.s;f.x+=f.w;if(f.y>canvas.height+5){f.y=-5;f.x=Math.random()*canvas.width;}});
  requestAnimationFrame(drawSnow);
}
drawSnow();

// Украшение ёлки
const ornaments = $("ornaments"), colors = ["#f3c969","#e94b65","#4da6e8","#b68bea","#64d5a2","#ffffff"];
function addOrnament() {
  const ball = document.createElement("span"); ball.className = "ornament";
  const color = $("ornamentColor").value || colors[Math.floor(Math.random()*colors.length)];
  ball.style.background = color; ball.style.color = color;
  ball.style.left = (25 + Math.random()*78) + "%"; ball.style.top = (24 + Math.random()*62) + "%";
  ornaments.appendChild(ball);
}
$("addOrnament").addEventListener("click", addOrnament);
$("treeStage").addEventListener("click", e => {if(e.target.id !== "addOrnament") addOrnament();});
$("clearTree").addEventListener("click", () => {ornaments.innerHTML="";toast("Ёлка снова готова к украшению!");});

// Подарок с разными пожеланиями
const wishes = ["Пусть сбудется то, о чём ты давно мечтаешь!","Желаю здоровья, любви и верных друзей!","Пусть каждый день приносит хорошие новости!","Пусть удача сопровождает тебя во всех начинаниях!","Побольше ярких моментов и поводов улыбаться!"];
function newGiftWish(){ $("giftWish").textContent = wishes[Math.floor(Math.random()*wishes.length)]; }
$("giftBox").addEventListener("click", () => {$("surprise").classList.remove("hidden");$("giftBox").textContent="🎉";newGiftWish();fireworks();});
$("anotherWish").addEventListener("click", newGiftWish);

// Салют — частицы без сторонних библиотек
function fireworks() {
  const emojis = ["✦","✧","✨","❄"];
  for(let i=0;i<55;i++){
    const p=document.createElement("span");p.textContent=emojis[Math.floor(Math.random()*emojis.length)];
    p.style.cssText=`position:fixed;left:${Math.random()*100}vw;top:${Math.random()*75+10}vh;color:${["#ffdb75","#ff6688","#7ce5ff","#b69aff"][i%4]};font-size:${12+Math.random()*20}px;z-index:40;pointer-events:none`;
    document.body.appendChild(p);p.animate([{transform:"translateY(0) scale(.3)",opacity:1},{transform:`translate(${Math.random()*160-80}px,-${60+Math.random()*180}px) scale(1.5)`,opacity:0}],{duration:1200+Math.random()*900,easing:"ease-out"});
    setTimeout(()=>p.remove(),2200);
  }
}
$("fireworkBtn").addEventListener("click", fireworks);

// Дед Мороз пролетает по зимнему небу
$("santaBtn").addEventListener("click", () => {
  const s=$("santa");s.classList.remove("fly");void s.offsetWidth;s.classList.add("fly");toast("Дед Мороз уже в пути! 🎅");
});

// Музыкальная мелодия, синтезируется Web Audio API
let audioCtx=null, musicTimer=null, playing=false, note=0;
const melody=[523.25,659.25,783.99,659.25,587.33,698.46,880,698.46,523.25,659.25,783.99,1046.5];
function playTone(freq){
  if(!audioCtx)return;const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();
  osc.type="sine";osc.frequency.value=freq;gain.gain.setValueAtTime(.0001,audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(.07,audioCtx.currentTime+.04);
  gain.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+.42);
  osc.connect(gain);gain.connect(audioCtx.destination);osc.start();osc.stop(audioCtx.currentTime+.45);
}
$("musicBtn").addEventListener("click",async()=>{
  if(!audioCtx)audioCtx=new (window.AudioContext||window.webkitAudioContext)();
  if(audioCtx.state==="suspended")await audioCtx.resume();
  if(!playing){playing=true;$("musicBtn").textContent="Ⅱ Выключить мелодию";musicTimer=setInterval(()=>{playTone(melody[note++%melody.length]);},480);}
  else{playing=false;clearInterval(musicTimer);$("musicBtn").textContent="▶ Включить мелодию";}
});

// Колесо пожеланий
const predictions=["Тебя ждёт приятный сюрприз! 🎁","Год принесёт новые возможности! 🌟","Одна из твоих мечт станет ближе! 💫","Впереди много радостных встреч! ❤️","Удача будет на твоей стороне! 🍀","Самое время начать что-то новое! 🚀"];
$("spinBtn").addEventListener("click",()=>{
  $("spinResult").textContent="Колесо крутится... 🎡";$("spinBtn").disabled=true;
  setTimeout(()=>{$("spinResult").textContent=predictions[Math.floor(Math.random()*predictions.length)];$("spinBtn").disabled=false;},1100);
});

// Игра «Поймай снежинку»
let score=0, catchTimer=null;
$("startCatch").addEventListener("click",()=>{
  score=0;$("score").textContent=score;$("catchArea").innerHTML="";clearInterval(catchTimer);
  $("startCatch").textContent="Играй ещё!";
  catchTimer=setInterval(()=>{
    const flake=document.createElement("button");flake.className="catch-flake";flake.textContent="❄️";
    flake.style.left=Math.random()*85+"%";$("catchArea").appendChild(flake);
    flake.addEventListener("click",()=>{score++;$("score").textContent=score;flake.remove();});
    setTimeout(()=>flake.remove(),2800);
  },650);
  setTimeout(()=>{clearInterval(catchTimer);toast("Игра окончена! Твой счёт: "+score);},15000);
});

// Три секретные коробки
document.querySelectorAll(".box-choice").forEach((box,i)=>box.addEventListener("click",()=>{
  const prizes=["✨ Тебе досталась удача!","💛 Тебе досталось много счастья!","🎉 Тебя ждёт приятное приключение!"];
  document.querySelectorAll(".box-choice").forEach(b=>b.disabled=true);
  box.textContent="🎊";$("boxResult").textContent=prizes[Math.floor(Math.random()*prizes.length)];
  setTimeout(()=>{document.querySelectorAll(".box-choice").forEach(b=>{b.disabled=false;b.textContent="🎁";});},1800);
}));

// Стена пожеланий — карточки живут в текущем открытом окне, без сервера
$("addWish").addEventListener("click",()=>{
  const name=$("wishName").value.trim()||"Аноним";
  const message=$("wishText").value.trim();
  if(!message){toast("Сначала напиши пожелание 🙂");return;}
  const card=document.createElement("article");card.className="wish-note";
  const strong=document.createElement("strong");strong.textContent=name+" ✨";
  const p=document.createElement("p");p.textContent=message;
  card.append(strong,p);$("wishWall").prepend(card);$("wishText").value="";toast("Пожелание добавлено!");
});

// Поделиться и скопировать адрес
$("shareBtn").addEventListener("click",async()=>{
  if(navigator.share){try{await navigator.share({title:"New Year Magic 2027",text:"Загляни в мою новогоднюю сказку!",url:location.href});}catch(e){}}
  else{try{await navigator.clipboard.writeText(location.href);toast("Адрес сайта скопирован!");}catch(e){toast("Скопируй адрес из браузера.");}}
});
$("copyLink").addEventListener("click",async()=>{
  try{await navigator.clipboard.writeText(location.href);toast("Адрес скопирован!");}
  catch(e){toast("Скопируй адрес из адресной строки браузера.");}
});

// Секретная комната: 5 нажатий на логотип
let logoClicks=0,logoReset;
$("brand").addEventListener("click",e=>{
  e.preventDefault();logoClicks++;clearTimeout(logoReset);logoReset=setTimeout(()=>logoClicks=0,1800);
  if(logoClicks>=5){$("secretModal").classList.remove("hidden");logoClicks=0;}
});
$("closeSecret").addEventListener("click",()=>$("secretModal").classList.add("hidden"));
$("secretModal").addEventListener("click",e=>{if(e.target.id==="secretModal")$("secretModal").classList.add("hidden");});

// Плавное появление секций при прокрутке
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}
  }),{threshold:.08});
  document.querySelectorAll(".section").forEach(section=>{section.classList.add("reveal");observer.observe(section);});
}
console.log("✨ New Year Magic 2027 загружен!");

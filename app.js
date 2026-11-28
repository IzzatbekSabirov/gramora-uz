const tg=window.Telegram?.WebApp;
if(tg){tg.ready();tg.expand();
       const u=tg.initDataUnsafe?.user;
       if(u)document.querySelector('#username').textContent=u.first_name||'O‘yinchi'}
let coins=Number(localStorage.getItem('guzcoins')||0);document.querySelector('#coins').textContent=coins;
const home=document.querySelector('#home'),sub=document.querySelector('#sub'),title=document.querySelector('#title'),content=document.querySelector('#content');
function open(t,txt){home.hidden=true;
                     sub.hidden=false;title.textContent=t;content.textContent=txt}document.querySelector('#back').onclick=()=>{sub.hidden=true;home.hidden=false};
document.querySelectorAll('[data-game]').forEach(b=>b.onclick=()=>{
  if(b.dataset.game==="Mafia"){
    window.location.href="mafia.html";
    return;
  }
  open(b.dataset.game,'Bu o‘yin rejimi tayyorlanmoqda...'); });
document.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>{const p=b.dataset.page;
  const data={tasks:['Vazifalar','Har kuni kirish — +10 coin (demo)'],rating:['Reyting','Reyting server ulangandan keyin yangilanadi.'],shop:['Do‘kon','Profil bezaklari va bonuslar keyingi versiyada.'],friends:['Do‘stlar','Do‘stlarni taklif qilish keyingi versiyada.']};
open(data[p][0],data[p][1])});

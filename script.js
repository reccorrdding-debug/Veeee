const s=new Date(2026,8,19),n=new Date(),d=Math.floor((new Date(n.getFullYear(),n.getMonth(),n.getDate())-s)/864e5);
document.getElementById('d').textContent=d;
document.getElementById('h').textContent='и это только начало';
document.getElementById('t').onclick=()=>{const r=document.documentElement,l=getComputedStyle(r).getPropertyValue('--bg').trim()==='#fff3f7';r.dataset.theme=l?'dark':'light'};

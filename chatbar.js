setInterval(function(){
var o=[...document.querySelectorAll('input,textarea')].find(function(i){return (i.placeholder||'').toLowerCase().includes('english')});
var bar=document.getElementById('nexaBar2');
if(!o){if(bar)bar.remove();return;}
if(bar)return;
bar=document.createElement('div');bar.id='nexaBar2';
bar.style.cssText='position:fixed;bottom:92px;left:12px;right:12px;z-index:99999;display:flex;align-items:center;gap:6px;background:#0d4a3a;border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:6px 8px';
bar.innerHTML='<input id="nci2" placeholder="اكتب رسالتك..." style="flex:1;min-width:0;background:transparent;border:none;outline:none;color:#fff;font-size:16px;padding:10px 8px"><button id="nmic2" style="width:42px;height:42px;border-radius:50%;border:none;background:transparent;font-size:19px">🎤</button><button id="nsend2" style="width:42px;height:42px;border-radius:50%;border:none;background:#00e5a0;font-size:19px;font-weight:bold">↑</button>';
document.body.appendChild(bar);
var mi=document.getElementById('nci2');
function send(){
var v=mi.value.trim();if(!v)return;
var oo=[...document.querySelectorAll('input,textarea')].find(function(i){return (i.placeholder||'').toLowerCase().includes('english')});
if(!oo)return;
oo.value=v;oo.dispatchEvent(new Event('input',{bubbles:true}));
mi.value='';
var b=oo.parentElement.querySelector('button');
if(b)b.click();
}
document.getElementById('nsend2').onclick=send;
mi.onkeydown=function(e){if(e.key==='Enter')send();};
document.getElementById('nmic2').onclick=function(){
var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
if(!SR)return alert('جرّب Chrome');
var r=new SR();r.lang='en-US';mi.placeholder='🎧 بسمعك...';
r.onresult=function(e){mi.value=e.results[0][0].transcript;mi.placeholder='اكتب رسالتك...';};
r.onerror=function(){mi.placeholder='اكتب رسالتك...';};
r.start();
};
},700);
function findOrig2(){
return [...document.querySelectorAll('input,textarea')].find(function(i){
if(i.id==='nci3')return false;
var ph=(i.placeholder||'').toLowerCase();
return ph.includes('english')||ph.includes('type')||ph.includes('اكتب');
});
}
setInterval(function(){
var o=findOrig2();
var bar=document.getElementById('nexaBar3');
if(!o){if(bar)bar.remove();return;}
if(bar)return;
bar=document.createElement('div');bar.id='nexaBar3';
bar.style.cssText='position:fixed;bottom:92px;left:12px;right:12px;z-index:99999;display:flex;align-items:center;gap:6px;background:#0d4a3a;border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:6px 8px';
bar.innerHTML='<input id="nci3" placeholder="اكتب رسالتك..." style="flex:1;min-width:0;background:transparent;border:none;outline:none;color:#fff;font-size:16px;padding:10px 8px"><button id="nmic3" style="width:42px;height:42px;border-radius:50%;border:none;background:transparent;font-size:19px">🎤</button><button id="nsend3" style="width:42px;height:42px;border-radius:50%;border:none;background:#00e5a0;font-size:19px;font-weight:bold">↑</button>';
document.body.appendChild(bar);
var mi=document.getElementById('nci3');
function send(){
var v=mi.value.trim();if(!v)return;
var oo=findOrig2();if(!oo)return;
oo.value=v;oo.dispatchEvent(new Event('input',{bubbles:true}));
mi.value='';
var b=oo.parentElement.querySelector('button');
if(b)b.click();
}
document.getElementById('nsend3').onclick=send;
mi.onkeydown=function(e){if(e.key==='Enter')send();};
document.getElementById('nmic3').onclick=function(){
var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
if(!SR)return alert('جرّب Chrome');
var r=new SR();r.lang='en-US';mi.placeholder='🎧 بسمعك...';
r.onresult=function(e){mi.value=e.results[0][0].transcript;mi.placeholder='اكتب رسالتك...';};
r.onerror=function(){mi.placeholder='اكتب رسالتك...';};
r.start();
};
},700);

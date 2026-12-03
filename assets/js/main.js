(function(){
  document.documentElement.classList.remove('no-js');
  var menu = document.querySelector('.menu');
  if (menu) menu.addEventListener('click', function(e){ if (e.target.tagName === 'A') menu.removeAttribute('open'); });

  var box = document.getElementById('consent');
  if (!box) return;
  var id = Number(box.getAttribute('data-metrika'));
  var KEY = 'oz_consent';
  function get(){ try { return localStorage.getItem(KEY); } catch(e){ return null; } }
  function set(v){ try { localStorage.setItem(KEY, v); } catch(e){} }
  function loadMetrika(){
    (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();
      for (var j=0;j<document.scripts.length;j++){ if (document.scripts[j].src===r) return; }
      k=e.createElement(t);a=e.getElementsByTagName(t)[0];k.async=1;k.src=r;a.parentNode.insertBefore(k,a);
    })(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id='+id,'ym');
    window.ym(id,'init',{webvisor:true,clickmap:true,referrer:document.referrer,url:location.href,accurateTrackBounce:true,trackLinks:true});
  }
  document.addEventListener('click', function(e){
    var a = e.target.closest ? e.target.closest('[data-goal]') : null;
    if (a && window.ym) window.ym(id,'reachGoal','contact_' + a.getAttribute('data-goal'));
  });
  var c = get();
  if (c === 'yes') { loadMetrika(); return; }
  if (c === 'no') return;
  box.hidden = false;
  box.addEventListener('click', function(e){
    var v = e.target.getAttribute && e.target.getAttribute('data-consent');
    if (!v) return;
    set(v); box.hidden = true;
    if (v === 'yes') loadMetrika();
  });
})();

(function(){
  'use strict';
  // copy buttons
  document.addEventListener('click', function(e){
    var b = e.target.closest('.copy');
    if(!b) return;
    var box = b.parentElement.querySelector('code');
    if(!box) return;
    var txt = box.innerText;
    var done = function(){ b.textContent = 'تم النسخ'; b.classList.add('done');
      setTimeout(function(){ b.textContent = 'نسخ'; b.classList.remove('done'); }, 1400); };
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(txt).then(done, function(){ fallback(box, done); });
    } else { fallback(box, done); }
  });
  function fallback(box, done){
    var r = document.createRange(); r.selectNodeContents(box);
    var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
    try{ document.execCommand('copy'); done(); }catch(err){}
  }
  // chips filter (catalog index)
  var activeCat = 'all';
  function apply(){
    var q = (document.getElementById('q') || {}).value || '';
    q = q.trim().toLowerCase();
    var groups = document.querySelectorAll('.group');
    var cards = document.querySelectorAll('.card');
    var shown = 0;
    if(groups.length){
      groups.forEach(function(g){
        var catOk = (activeCat === 'all' || g.dataset.cat === activeCat);
        var any = 0;
        g.querySelectorAll('.card').forEach(function(c){
          var ok = catOk && (!q || c.dataset.name.indexOf(q) > -1);
          c.style.display = ok ? '' : 'none';
          if(ok) any++;
        });
        g.style.display = any ? '' : 'none';
        shown += any;
      });
    } else {
      cards.forEach(function(c){
        var ok = !q || c.dataset.name.indexOf(q) > -1;
        c.style.display = ok ? '' : 'none';
        if(ok) shown++;
      });
    }
    var em = document.getElementById('empty');
    if(em) em.style.display = shown ? 'none' : 'block';
  }
  document.addEventListener('click', function(e){
    var chip = e.target.closest('.chip');
    if(!chip || !chip.dataset.cat) return;
    document.querySelectorAll('.chip').forEach(function(x){ x.classList.toggle('on', x === chip); });
    activeCat = chip.dataset.cat;
    apply();
  });
  var q = document.getElementById('q');
  if(q) q.addEventListener('input', apply);
  if(document.querySelector('.card')) apply();
})();

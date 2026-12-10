/* 官网语言切换：en / zh，默认 en（与 App 一致），localStorage 记忆 */
(function(){
  var KEY='crossnew_site_lang';
  var saved=null;
  try{saved=localStorage.getItem(KEY)}catch(e){}
  var lang=(saved==='zh'||saved==='en')?saved:'en';

  function apply(l){
    lang=(l==='zh')?'zh':'en';
    try{localStorage.setItem(KEY,lang)}catch(e){}
    document.documentElement.lang=(lang==='zh')?'zh-CN':'en';
    document.querySelectorAll('.lang-block').forEach(function(el){
      el.hidden=(el.getAttribute('data-lang')!==lang);
    });
    document.querySelectorAll('.lang button').forEach(function(b){
      b.classList.toggle('on',b.dataset.lang===lang);
    });
  }
  window.__siteLang=function(){return lang};
  document.querySelectorAll('.lang button').forEach(function(b){
    b.addEventListener('click',function(){apply(b.dataset.lang)});
  });
  apply(lang);
})();

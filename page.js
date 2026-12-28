/* data-for on a button = its device (android, windows, iphone, web): the visitor's own device comes first.
   data-on on a .steps box = the device it opens for by itself. */
{
const ua=navigator.userAgent;
const mine=/Android/i.test(ua)?'android':/Windows/i.test(ua)?'windows':/iPhone|iPad|iPod/.test(ua)||(/Mac/.test(ua)&&navigator.maxTouchPoints>1)?'iphone':'web';
for(const a of document.querySelectorAll('.get a[data-for]'))a.classList.toggle('mine',a.dataset.for===mine);
for(const p of document.querySelectorAll('.steps'))p.classList.toggle('open',p.dataset.on===mine);
// one box of steps at a time
for(const a of document.querySelectorAll('.get a[href^="#"]'))a.addEventListener('click',()=>{for(const p of document.querySelectorAll('.steps'))p.classList.toggle('open','#'+p.id===a.hash)});
for(const el of document.querySelectorAll('[data-version]'))
 fetch(el.dataset.version,{cache:'no-cache'}).then(r=>r.ok?r.json():{}).then(j=>{
  if(j.versionName)el.querySelector('.ver').textContent=' גרסת אנדרואיד '+j.versionName+'.';
 }).catch(()=>{});
// one anonymous number per day for each app: which app, for which device
for(const a of document.querySelectorAll('[data-app] a[data-for=android],[data-app] a[data-for=windows]'))a.addEventListener('click',()=>{
 fetch('https://media-center-alerts.ravigdor1.workers.dev/download',{method:'POST',keepalive:true,body:JSON.stringify({app:a.closest('[data-app]').dataset.app,platform:a.dataset.for})}).catch(()=>{});
});
const b=document.getElementById('share'),url=location.origin+location.pathname.replace(/index\.html$/,'');
b.onclick=async()=>{
 try{
  if(navigator.share)return await navigator.share({title:document.title,url});
  await navigator.clipboard.writeText(url);b.textContent='הקישור הועתק';
 }catch(e){if(e.name!=='AbortError')b.textContent=url.replace(/^https?:\/\//,'')}
};
}

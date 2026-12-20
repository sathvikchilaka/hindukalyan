document.querySelectorAll('.broadcast').forEach(section=>{
  const link=section.querySelector('a');
  const button=section.querySelector('button');
  const status=section.querySelector('output');
  function quiet(){
    const audio=document.getElementById('song');
    if(audio && !audio.paused)audio.pause();
  }
  link.addEventListener('click',quiet);
  link.addEventListener('auxclick',quiet);
  if(!button)return;
  let reset;
  button.addEventListener('click',async()=>{
    try {
      await navigator.clipboard.writeText(link.href);
      status.textContent='Livestream link copied';
      clearTimeout(reset);
      reset=setTimeout(()=>status.textContent='',2200);
    } catch {
      window.prompt('Copy the wedding livestream link',link.href);
    }
  });
});

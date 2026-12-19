// Silent continuous motion; the original recording remains untouched.
let homeMotionObserver=null;
function homeCatMotion(){if(isAdult()||isTeen())return `<div class="home-loop-stage home-grown-stage" role="img" aria-label="${esc(state.fur)} кот ${isAdult()?'мастер':'подросток'}">${characterAvatar('home-grown-avatar')}</div>`;const videoCoat={'рыжий':'ginger','черный':'black','чёрный':'black','белый':'white'}[state.fur];
const assetVersion=videoCoat==='ginger'?'-v2':'';
if(videoCoat)return `<div class="home-loop-stage home-loop-blended" role="group" aria-label="${esc(state.fur)} котёнок играет с пробкой"><div class="home-loop-frame home-loop-flat"><video class="home-loop-video" autoplay loop muted playsinline webkit-playsinline preload="auto" disablepictureinpicture disableremoteplayback controlslist="nodownload nofullscreen noremoteplayback" poster="assets/home-kitten-${videoCoat}-poster${assetVersion}.png" aria-hidden="true"><source src="assets/home-kitten-${videoCoat}-loop${assetVersion}.mp4" type="video/mp4"></video></div><button class="home-video-play" type="button" aria-label="Запустить анимацию" hidden>▶</button></div>`;
const animation=kittenAnimations[state.fur]||kittenAnimations['рыжий'];return `<div class="home-loop-stage" role="img" aria-label="${esc(state.fur)} котёнок играет с пробкой"><div class="home-loop-frame"><img class="home-loop-image" src="assets/${animation.file}" alt="" aria-hidden="true"></div></div>`}
function mountHomeMotion(){homeMotionObserver?.disconnect();homeMotionObserver=null;const stage=document.querySelector('.home-loop-stage'),frame=stage?.querySelector('.home-loop-frame'),media=frame?.querySelector('video,img');if(!stage||!frame||!media)return;const fit=()=>{if(!stage.isConnected)return;const w=media.videoWidth||media.naturalWidth||720,h=media.videoHeight||media.naturalHeight||620,scale=Math.min(stage.clientWidth/w,stage.clientHeight/h);frame.style.width=(w*scale)+'px';frame.style.height=(h*scale)+'px'};homeMotionObserver=new ResizeObserver(fit);homeMotionObserver.observe(stage);media.addEventListener(media.tagName==='VIDEO'?'loadedmetadata':'load',fit,{once:true});fit();if(media.tagName==='VIDEO'){media.defaultMuted=true;media.muted=true;media.loop=true;media.playsInline=true;const playButton=stage.querySelector('.home-video-play');
media.addEventListener('playing',()=>{playButton.hidden=true});
playButton.addEventListener('click',()=>playHomeVideo(media));
playHomeVideo(media);media.addEventListener('error',()=>stage.classList.add('home-video-unavailable'),{once:true})}}
function playHomeVideo(video){
  video.play().catch(error=>{
    if(error.name==='NotAllowedError'&&video.isConnected&&!document.hidden&&video.paused){
      video.closest('.home-loop-stage').querySelector('.home-video-play').hidden=false;
    }
  });
}
function resumeHomeMotion(){
  const video=document.querySelector('.home-loop-video');
  if(!video)return;
  if(document.hidden)video.pause();
  else if(video.paused)playHomeVideo(video);
}
document.addEventListener('visibilitychange',resumeHomeMotion);
document.addEventListener('click',resumeHomeMotion,{passive:true});

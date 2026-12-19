// Silent continuous motion; the original recording remains untouched.
let homeMotionObserver=null;
function homeCatMotion(){if(isAdult()||isTeen())return `<div class="home-loop-stage home-grown-stage" role="img" aria-label="${esc(state.fur)} кот ${isAdult()?'мастер':'подросток'}">${characterAvatar('home-grown-avatar')}</div>`;const videoCoat={'рыжий':'ginger','черный':'black','чёрный':'black','белый':'white'}[state.fur];
const assetVersion=videoCoat==='ginger'?'-v2':'';
if(videoCoat)return `<div class="home-loop-stage home-loop-blended" role="group" aria-label="${esc(state.fur)} котёнок играет с пробкой"><div class="home-loop-frame home-loop-flat"><video data-fallback="assets/home-kitten-${videoCoat}-fallback.gif" class="home-loop-video" autoplay loop muted playsinline webkit-playsinline preload="auto" disablepictureinpicture disableremoteplayback controlslist="nodownload nofullscreen noremoteplayback" poster="assets/home-kitten-${videoCoat}-poster${assetVersion}.png" aria-hidden="true"><source src="assets/home-kitten-${videoCoat}-loop${assetVersion}.mp4" type="video/mp4"></video></div><button class="home-video-play" type="button" aria-label="Запустить анимацию" hidden>▶</button></div>`;
const animation=kittenAnimations[state.fur]||kittenAnimations['рыжий'];return `<div class="home-loop-stage" role="img" aria-label="${esc(state.fur)} котёнок играет с пробкой"><div class="home-loop-frame"><img class="home-loop-image" src="assets/${animation.file}" alt="" aria-hidden="true"></div></div>`}
function mountHomeMotion(){homeMotionObserver?.disconnect();homeMotionObserver=null;const stage=document.querySelector('.home-loop-stage'),frame=stage?.querySelector('.home-loop-frame'),media=frame?.querySelector('video,img');if(!stage||!frame||!media)return;const fit=()=>{if(!stage.isConnected)return;const w=media.videoWidth||media.naturalWidth||720,h=media.videoHeight||media.naturalHeight||620,scale=Math.min(stage.clientWidth/w,stage.clientHeight/h);frame.style.width=(w*scale)+'px';frame.style.height=(h*scale)+'px'};homeMotionObserver=new ResizeObserver(fit);homeMotionObserver.observe(stage);media.addEventListener(media.tagName==='VIDEO'?'loadedmetadata':'load',fit,{once:true});fit();if(media.tagName==='VIDEO'){media.defaultMuted=true;media.muted=true;media.loop=true;media.playsInline=true;const playButton=stage.querySelector('.home-video-play');
let fallback=null;
let startTimer;
const showFallback=()=>{
  if(!stage.isConnected||fallback)return;
  fallback=document.createElement('img');
  fallback.className='home-video-fallback';
  fallback.alt='';
  fallback.addEventListener('load',()=>{
    if(!stage.isConnected)return;
    clearTimeout(startTimer);
    media.pause();
    media.replaceWith(fallback);
    playButton.hidden=true;
  },{once:true});
  fallback.addEventListener('error',()=>{
    fallback=null;
    playButton.hidden=false;
  },{once:true});
  fallback.src=media.dataset.fallback;
};
const checkPlayback=()=>{
  clearTimeout(startTimer);
  const position=media.currentTime;
  startTimer=setTimeout(()=>{
    if(stage.isConnected&&(media.paused||media.currentTime===position))showFallback();
  },2200);
};
media.addEventListener('timeupdate',()=>{
  if(media.paused||fallback)return;
  playButton.hidden=true;
  checkPlayback();
});
media.addEventListener('error',showFallback,{once:true});
checkPlayback();
playButton.addEventListener('click',()=>playHomeVideo(media));
playHomeVideo(media);media.addEventListener('error',()=>stage.classList.add('home-video-unavailable'),{once:true})}}
function playHomeVideo(video){
  video.play().catch(error=>{
    if(error.name==='NotAllowedError'&&video.isConnected&&!document.hidden&&video.paused){
      const stage=video.closest('.home-loop-stage');
      if(!stage.querySelector('.home-video-fallback'))stage.querySelector('.home-video-play').hidden=false;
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

function preventPinchZoom(event){
  if(event.cancelable)event.preventDefault();
}
document.addEventListener('gesturestart',preventPinchZoom,{passive:false});
document.addEventListener('gesturechange',preventPinchZoom,{passive:false});
document.addEventListener('touchmove',event=>{
  if(event.touches.length>1)preventPinchZoom(event);
},{passive:false});

'use strict';

const $ = id => document.getElementById(id);
const layouts = {
  six: {count:6, columns:2, rows:3, width:1200, height:1570},
  strip: {count:4, columns:1, rows:4, width:680, height:2190},
  four: {count:4, columns:2, rows:2, width:1200, height:1130}
};
const colors = {cream:'#fff7e4', rose:'#b72f3a', sage:'#285844', blue:'#d8b96f', ink:'#142f26'};
// Instagram-style colour recipes adapted from CSSgram (MIT) and pinned locally.
// Keeping the values here makes the booth reliable on GitHub Pages and offline after load.
const filters = {
  original:'none',
  clarendon:'contrast(1.2) saturate(1.35)',
  gingham:'brightness(1.05) hue-rotate(-10deg)',
  lark:'contrast(.9)',
  valencia:'contrast(1.08) brightness(1.08) sepia(.08)',
  nashville:'sepia(.2) contrast(1.2) brightness(1.05) saturate(1.2)',
  f1977:'contrast(1.1) brightness(1.1) saturate(1.3)',
  lofi:'saturate(1.1) contrast(1.5)',
  xpro2:'sepia(.3)',
  inkwell:'sepia(.3) contrast(1.1) brightness(1.1) grayscale(1)',
  kelvin:'sepia(.15) contrast(1.5) brightness(.9) hue-rotate(-10deg)',
  aden:'hue-rotate(-20deg) contrast(.9) saturate(.85) brightness(1.2)',
  prism:'contrast(1.16) saturate(1.5) brightness(1.04)',
  halation:'brightness(1.1) contrast(1.06) saturate(1.38)'
};
const poseCopy = {
  en:['Your favourite smile.','A little shy, a little cute.','Get close. A little closer.','Your best serious face.','One for the silly side.','One last moment. Just be you.'],
  'zh-Hant':['最喜歡的笑容。','有點害羞，也有點可愛。','靠近一點，再近一點。','最認真的表情。','來一張搞怪的。','最後一刻，做你自己。']
};
const momentLabels = ['the first smile', 'a little closer', 'caught laughing', 'our serious face', 'the silly one', 'just like this'];
// These are song lyrics and intentionally remain in English in every language mode.
const lyricCues = ['once bitten', 'and twice shy', 'I keep my distance', 'but you still catch my eye', 'tell me, baby', 'do you recognise me?'];
const poseGuideCopy = {
  en:['Frame your face','Peace by your cheek','Make a little heart','Stay inside the frame','Go a little silly','One last natural smile'],
  'zh-Hant':['把臉放進框內','在臉旁比個耶','比一個小愛心','留在取景框內','來點搞怪表情','最後一個自然笑容']
};
const state = {layout:'six', color:'cream', filter:'valencia', photos:Array(6).fill(null), stream:null,
  mode:null, facing:'user', mirrored:true, grain:false, running:false, runId:0, retake:null, capturedAt:null, demoFrame:0};
let language=(()=>{
  const requested=new URLSearchParams(location.search).get('lang');
  if(requested==='zh-Hant'||requested==='en') return requested;
  try{return localStorage.getItem('moment-language')==='zh-Hant'?'zh-Hant':'en';}catch(error){return'en';}
})();
const translations={
  en:{
    title:'Moment Studio — Where Moments Become Memories',description:'Moment Studio is a private online photo booth where moments become memories. Take, style, print, and download beautiful keepsakes together.',language:'Language',
    memory:'memory',photoStrips:'photo strips',intro:'One little booth for all the faces, feelings, and almost-perfect moments you want to remember.',pickLayout:'PICK A LAYOUT',layoutSix:'Six together',layoutStrip:'Classic strip',layoutFour:'Four of us',frame:'FRAME',grain:'GRAIN',filmTexture:'film texture',timer:'TIMER',photosPrivate:'Photos stay on your device.',usePhotos:'Use my photos',theBooth:'THE BOOTH',
    welcome:'WELCOME TO MOMENT STUDIO',hero:'Bring your people close.<br><em>Stay for the memory.</em>',heroCopy:'Your favourite faces. Your truest smiles.<br>A little ordinary magic to keep.',turnOnCamera:'Turn on my camera',tryDemo:'Just looking? Try the demo',poseGuide:'POSE GUIDE',filters:'FILTERS',colourEffects:'COLOUR & EFFECTS',swipe:'swipe',effects:'effects',filterSource:'Colour recipes adapted from <a href="https://github.com/una/CSSgram" target="_blank" rel="noopener noreferrer">CSSgram</a>.',
    yourKeepsake:'YOUR KEEPSAKE',makeItYours:'make it yours',sneakPeek:'a sneak peek of your keepsake',saveMyKeepsake:'Save my keepsake',wrapLetter:'Wrap in a letter',print:'Print',afterword:'The best memories aren\'t perfect.<br><em>They\'re yours.</em>',afterwordStamp:'MADE TOGETHER<br>KEPT FOREVER',footerBrand:'moment studio, made to keep.',footerCopy:'A little corner of the internet for the people and memories you love.',howItWorks:'How it works',
    printerSystem:'PHOTO PRINT SYSTEM',collectPrint:'COLLECT YOUR PRINT',freshBooth:'FRESH FROM THE BOOTH',memoryDropped:'Your memory just dropped.',finishCopy:'Pick up your keepsake, save it, or step back in for another round.',saveKeepsake:'Save keepsake',takeAnother:'Take another set',
    aboutTitle:'Welcome to<br><em>Moment Studio.</em>',aboutP1:'Allow camera access when you\'re ready. Pick a layout, tap the shutter, and the booth will count down through every photo automatically.',aboutP2:'Your newest photo lands in the thumbnail rail while the session fills up. Choose an open-source Instagram-style colour look or add Prism, Halation, and Grain as creative effects.',aboutPrivacy:'Everything happens in your browser. Your camera and photos are never sent to a server. Downloads are saved only when you choose.',aboutCta:'Let\'s make a memory',
    letterDelivery:'A MEMORY, SPECIAL DELIVERY',forLovely:'For someone <em>lovely.</em>',to:'To',recipientPlaceholder:'someone who makes you smile',littleNote:'A little note',notePlaceholder:'Here\'s a little piece of today, just for you.',withLove:'With love,',namePlaceholder:'your name',sealLetter:'Seal my letter',worthKeeping:'SOMETHING WORTH KEEPING',loveEnclosed:'A little love, <em>enclosed.</em>',tapSeal:'Tap the seal to open your letter.',savePhotoNote:'Save photo & note',editNote:'Edit my note',letterFootnote:'A personal keepsake to download and share yourself.',
    shotCount:'{n} little moments',poseManifest:'{n} POSES',photoAlt:'Photo {n}',retake:'Retake',retakePhoto:'Retake photo {n}',photoNotTaken:'Photo {n}, not taken',reviewPhoto:'Review photo {n}',noPhotos:'No photos captured yet',continueSession:'Continue photo session',startSession:'Start photo session',
    tryAgain:'Let\'s try photo {n} again.',otherSafe:'Your other moments are safe.',memoryMade:'A little memory, made.',tapRetake:'Tap a photo to retake it, or save your keepsake.',allCaptured:'All moments captured',downToGo:'{filled} DOWN · {left} TO GO',ready:'READY?',oneClick:'One click starts the whole strip.',allowCamera:'Allow your camera, or use your own photos.',continue:'CONTINUE',start:'START',readyKeep:'Made by you. Ready to keep.',momentsTucked:'{filled} of {n} moments, tucked in.',fewPoses:'A few poses from now, this will be all you.',
    rearCamera:'Rear camera',frontCamera:'Front camera',switchTo:'Switch to {camera}',liveRear:'LIVE · REAR CAMERA',liveFront:'LIVE · FRONT CAMERA',switching:'Switching camera…',opening:'Opening your camera…',cameraOn:'Camera is on',cameraOff:'Camera is off',cameraDisconnected:'Camera disconnected',goodTime:'A good time looks good on you.',cameraDisconnectedToast:'Camera disconnected. Turn it on again to continue.',cameraReady:'{camera} camera is ready.',cameraUnavailable:'That camera is not available on this device.',cameraBlocked:'Camera access is blocked. Allow it in your browser settings, or use your own photos below.',cameraMissing:'No camera found. You can upload photos below or try the demo.',cameraFailed:'Your camera could not open. Try closing other camera apps, or upload your photos below.',
    demoStudio:'Demo studio',demoMode:'DEMO · NO CAMERA',demoHint:'A little practice, a little play.',demoToast:'Demo mode: try a session with our little studio flowers.',demoTitle:'Tap to use your camera instead',cameraGettingReady:'Your camera is still getting ready. Try again in a moment.',poseCount:'POSE {current} OF {total}',makingMoment:'Making moment {current} of {total}.',relax:'Relax. Make a face. Have a little fun.',printingToast:'Your keepsake is printing. Pick it up when it drops.',momentCaptured:'Moment captured.',captureFailed:'That photo could not be captured. Check your camera and try again.',sessionPaused:'Session paused. Your captured moments are still here.',turnOnRetake:'Turn on your camera to retake this photo.',
    printing:'PRINTING YOUR KEEPSAKE',printReady:'PRINT READY · TAKE YOUR MEMORY',photoWaiting:'a moment waiting to happen',demoBloom:'a little room to bloom.',captionFallback:'a little moment, just for you.',downloadFailed:'The download could not be created. Please try again.',downloadReady:'Your keepsake is ready in your downloads.',chooseImage:'Choose JPG, PNG, or another supported image file.',photosLoaded:'Your photos are in. Your keepsake is printing.',photosAdded:'{n} photos added. Capture the remaining moments with your camera.',imageFailed:'One of those images could not open. Try JPG or PNG photos.',mirrorOn:'Photos will match your mirrored preview.',mirrorOff:'Photos will save without mirroring.',grainOn:'Film grain is on.',grainOff:'Film grain is off.',popupPrint:'Allow pop-ups for this site to print your keepsake.',
    play:'PLAY',playAgain:'PLAY AGAIN',pause:'PAUSE',playSong:'Play selected song',pauseSong:'Pause selected song',playSongAgain:'Play selected song again',tapPlay:'Tap PLAY to start your song.',audioLocal:'Audio stays on this device',addSong:'ADD YOUR SONG',songReady:'Ready · plays when the session starts',songAdded:'Song added locally. It will start with your photo session.',useCamera:'Use my camera',mirrorPhoto:'Mirror photo',cancelSession:'Cancel photo session',close:'Close',openLetter:'Open your letter',latestPhoto:'Latest captured photo',photoControls:'Photo shutter controls',cameraControls:'Camera controls',liveProgress:'Live photo session progress',chooseLayout:'Choose a photo layout',photoBooth:'Photo booth',customizeKeepsake:'Customize your keepsake',previewSheet:'Preview of your photo sheet',keepsakePrinting:'Your keepsake is printing',finishedKeepsake:'Your finished photo keepsake',someoneLovely:'someone lovely',defaultLetter:'Here\'s a little piece of today, just for you.',toPrefix:'To ',withLovePrefix:'With love, ',me:'me'
  },
  'zh-Hant':{
    title:'Moment Studio — 留住每個珍貴時刻',description:'Moment Studio 是一間重視隱私的線上拍貼機，讓你拍攝、設計、列印並下載專屬紀念照。',language:'語言',
    memory:'段回憶',photoStrips:'張拍貼',intro:'一間小小拍貼機，留住每張臉、每份心情，和那些不完美卻最值得珍藏的瞬間。',pickLayout:'選擇版型',layoutSix:'六格合照',layoutStrip:'經典長條',layoutFour:'四格合照',frame:'相框',grain:'顆粒',filmTexture:'底片質感',timer:'倒數',photosPrivate:'照片只會保留在你的裝置。',usePhotos:'使用我的照片',theBooth:'拍貼機',
    welcome:'歡迎來到 MOMENT STUDIO',hero:'讓重要的人靠近一點。<br><em>為回憶多停留一會。</em>',heroCopy:'最喜歡的臉孔，最真實的笑容。<br>把平凡日常變成值得收藏的小魔法。',turnOnCamera:'開啟相機',tryDemo:'想先看看？試用示範模式',poseGuide:'姿勢提示',filters:'濾鏡',colourEffects:'色彩與特效',swipe:'滑動',effects:'特效',filterSource:'色彩配方改編自開源專案 <a href="https://github.com/una/CSSgram" target="_blank" rel="noopener noreferrer">CSSgram</a>。',
    yourKeepsake:'你的紀念照',makeItYours:'做成你的風格',sneakPeek:'先看看你的紀念照',saveMyKeepsake:'儲存紀念照',wrapLetter:'放進信裡',print:'列印',afterword:'最好的回憶不必完美。<br><em>因為它屬於你。</em>',afterwordStamp:'一起創造<br>永遠珍藏',footerBrand:'moment studio，為珍藏而生。',footerCopy:'網路上的一個小角落，留給你所愛的人與回憶。',howItWorks:'使用方式',
    printerSystem:'照片列印系統',collectPrint:'領取你的照片',freshBooth:'剛從拍貼機出爐',memoryDropped:'你的回憶出片了。',finishCopy:'拿起你的紀念照、儲存它，或再拍一組新的回憶。',saveKeepsake:'儲存紀念照',takeAnother:'再拍一組',
    aboutTitle:'歡迎來到<br><em>Moment Studio。</em>',aboutP1:'準備好後允許相機權限，選擇版型並按下快門，拍貼機就會自動倒數完成每一張照片。',aboutP2:'最新照片會出現在縮圖列中。你可以套用開源的 Instagram 風格濾鏡，也能加入 Prism、Halation 與 Grain 等創意效果。',aboutPrivacy:'所有操作都只在瀏覽器內完成。相機畫面與照片不會上傳到伺服器，只有在你選擇時才會下載到裝置。',aboutCta:'開始創造回憶',
    letterDelivery:'一段回憶，特別送達',forLovely:'送給那位<em>可愛的人。</em>',to:'收件人',recipientPlaceholder:'那位讓你微笑的人',littleNote:'寫一段話',notePlaceholder:'把今天的一小片回憶送給你。',withLove:'帶著愛，',namePlaceholder:'你的名字',sealLetter:'封好這封信',worthKeeping:'值得珍藏的心意',loveEnclosed:'一點愛，<em>已裝進信裡。</em>',tapSeal:'點一下封蠟打開信件。',savePhotoNote:'儲存照片與小語',editNote:'編輯小語',letterFootnote:'下載這份專屬紀念，再親自分享給重要的人。',
    shotCount:'{n} 個小瞬間',poseManifest:'{n} 個姿勢',photoAlt:'照片 {n}',retake:'重拍',retakePhoto:'重拍第 {n} 張',photoNotTaken:'第 {n} 張，尚未拍攝',reviewPhoto:'查看第 {n} 張',noPhotos:'尚未拍攝照片',continueSession:'繼續拍攝',startSession:'開始拍攝',
    tryAgain:'再拍一次第 {n} 張。',otherSafe:'其他照片都已保留。',memoryMade:'一段小回憶完成了。',tapRetake:'點選照片即可重拍，或儲存你的紀念照。',allCaptured:'所有照片已完成',downToGo:'已拍 {filled} 張 · 剩下 {left} 張',ready:'準備好了嗎？',oneClick:'按一次快門就會完成整組拍攝。',allowCamera:'允許相機，或使用自己的照片。',continue:'繼續',start:'開始',readyKeep:'由你完成，準備珍藏。',momentsTucked:'已收藏 {filled}／{n} 個瞬間。',fewPoses:'再拍幾個姿勢，這裡就會都是你。',
    rearCamera:'後置相機',frontCamera:'前置相機',switchTo:'切換至{camera}',liveRear:'即時 · 後置相機',liveFront:'即時 · 前置相機',switching:'正在切換相機…',opening:'正在開啟相機…',cameraOn:'相機已開啟',cameraOff:'相機已關閉',cameraDisconnected:'相機已中斷',goodTime:'開心的時刻，怎麼拍都好看。',cameraDisconnectedToast:'相機已中斷，請重新開啟後繼續。',cameraReady:'{camera}已準備好。',cameraUnavailable:'此裝置無法使用該相機。',cameraBlocked:'相機權限被封鎖。請在瀏覽器設定中允許，或改用自己的照片。',cameraMissing:'找不到相機。你可以上傳照片或試用示範模式。',cameraFailed:'無法開啟相機。請關閉其他使用相機的程式，或改用自己的照片。',
    demoStudio:'示範攝影棚',demoMode:'示範 · 無相機',demoHint:'先練習一下，也玩一下。',demoToast:'示範模式：和攝影棚裡的小花一起試拍。',demoTitle:'點一下改用你的相機',cameraGettingReady:'相機仍在準備中，請稍後再試。',poseCount:'姿勢 {current}／{total}',makingMoment:'正在拍攝第 {current}／{total} 個瞬間。',relax:'放輕鬆，做個表情，好好玩一下。',printingToast:'紀念照正在列印，掉進托盤後就能領取。',momentCaptured:'瞬間已捕捉。',captureFailed:'無法拍下這張照片，請檢查相機後再試。',sessionPaused:'拍攝已暫停，已完成的照片仍然保留。',turnOnRetake:'請開啟相機以重拍這張照片。',
    printing:'正在列印你的紀念照',printReady:'列印完成 · 領取回憶',photoWaiting:'等待一個值得收藏的瞬間',demoBloom:'留一點空間，好好綻放。',captionFallback:'一個只屬於你的瞬間。',downloadFailed:'無法建立下載檔案，請再試一次。',downloadReady:'紀念照已儲存到下載資料夾。',chooseImage:'請選擇 JPG、PNG 或其他支援的圖片格式。',photosLoaded:'照片已加入，紀念照正在列印。',photosAdded:'已加入 {n} 張照片，請用相機拍完剩餘的瞬間。',imageFailed:'其中一張圖片無法開啟，請改用 JPG 或 PNG。',mirrorOn:'照片會和鏡像預覽一致。',mirrorOff:'照片將不會以鏡像方式儲存。',grainOn:'底片顆粒已開啟。',grainOff:'底片顆粒已關閉。',popupPrint:'請允許此網站開啟彈出式視窗以列印紀念照。',
    play:'播放',playAgain:'再次播放',pause:'暫停',playSong:'播放所選歌曲',pauseSong:'暫停所選歌曲',playSongAgain:'再次播放所選歌曲',tapPlay:'點一下播放以開始歌曲。',audioLocal:'音訊只會留在此裝置',addSong:'加入你的歌曲',songReady:'已準備 · 拍攝開始時播放',songAdded:'歌曲已在本機加入，將於拍攝時開始播放。',useCamera:'使用我的相機',mirrorPhoto:'鏡像照片',cancelSession:'取消拍攝',close:'關閉',openLetter:'打開信件',latestPhoto:'最新拍攝照片',photoControls:'拍照快門控制',cameraControls:'相機控制',liveProgress:'即時拍攝進度',chooseLayout:'選擇照片版型',photoBooth:'拍貼機',customizeKeepsake:'自訂紀念照',previewSheet:'紀念照預覽',keepsakePrinting:'正在列印你的紀念照',finishedKeepsake:'完成的紀念照',someoneLovely:'那位可愛的人',defaultLetter:'把今天的一小片回憶送給你。',toPrefix:'給 ',withLovePrefix:'帶著愛，',me:'我'
  }
};
function t(key,values={}) {
  const template=(translations[language]&&translations[language][key])??translations.en[key]??key;
  return String(template).replace(/\{(\w+)\}/g,(_,name)=>values[name]??'');
}
function setTrailingText(selector,key) {
  document.querySelectorAll(selector).forEach(element=>{
    let node=Array.from(element.childNodes).find(child=>child.nodeType===Node.TEXT_NODE);
    if(!node) {node=document.createTextNode('');element.append(node);}
    node.textContent=` ${t(key)}`;
  });
}
function applyStaticLanguage() {
  const textBindings={
    '.editorial-intro':'intro','#layoutLabel':'pickLayout','.layout-button[data-layout="six"]>span:last-child':'layoutSix','.layout-button[data-layout="strip"]>span:last-child':'layoutStrip','.layout-button[data-layout="four"]>span:last-child':'layoutFour','#frameLabel':'frame','.grain-control strong':'grain','.grain-control small':'filmTexture','#timerLabel':'timer',
    '.start-screen .small-label':'welcome','#tryDemo':'tryDemo','#useCamera':'useCamera','.pose-guide-art>span:first-child':'poseGuide','.style-legend-heading>div>span':'filters','#filterLabel':'colourEffects','.swipe-hint':'swipe','.style-divider small':'effects','.keepsake .handwritten':'makeItYours','.preview-note':'sneakPeek','footer>span:first-child':'footerBrand','footer>span:nth-child(2)':'footerCopy','#howButton':'howItWorks','.printer-brand span':'printerSystem','.print-tray span':'collectPrint','.finish-copy>span':'freshBooth','.finish-copy h2':'memoryDropped','.finish-copy p':'finishCopy','#againOverlay':'takeAnother',
    '#aboutDialog p:nth-of-type(1)':'aboutP1','#aboutDialog p:nth-of-type(2)':'aboutP2','#aboutDialog .privacy-note':'aboutPrivacy','#aboutDialog .primary-button':'aboutCta','#letterEditor .eyebrow':'letterDelivery','#letterEditor label[for="recipient"]':'to','#letterEditor label[for="letterMessage"]':'littleNote','#letterEditor label[for="sender"]':'withLove','#sealedLetter>.eyebrow':'worthKeeping','#envelopeHint':'tapSeal','#editLetter':'editNote','.letter-footnote':'letterFootnote'
  };
  const htmlBindings={
    '.manifest-memory':'<b>1</b> <em>'+t('memory')+'</em>','.manifest-strips':'<b>2</b> '+t('photoStrips'),'.start-screen h2':'hero','.start-screen p':'heroCopy','.filter-source':'filterSource','.afterword p':'afterword','.afterword-stamp':'afterwordStamp','#aboutDialog h2':'aboutTitle','#letterEditor h2':'forLovely','#sealedLetter>h2':'loveEnclosed'
  };
  Object.entries(textBindings).forEach(([selector,key])=>document.querySelectorAll(selector).forEach(element=>{element.textContent=t(key);}));
  Object.entries(htmlBindings).forEach(([selector,keyOrHtml])=>document.querySelectorAll(selector).forEach(element=>{element.innerHTML=keyOrHtml.includes('<b>')?keyOrHtml:t(keyOrHtml);}));
  setTrailingText('.booth-bottom>span','photosPrivate');setTrailingText('#uploadButton','usePhotos');setTrailingText('.booth>.panel-top>span:first-child','theBooth');setTrailingText('#enableCamera','turnOnCamera');setTrailingText('.keepsake>.panel-top>span:first-child','yourKeepsake');setTrailingText('#downloadButton','saveMyKeepsake');setTrailingText('#letterButton','wrapLetter');setTrailingText('#printButton','print');setTrailingText('#finishDownload','saveKeepsake');setTrailingText('#sealLetter','sealLetter');setTrailingText('#downloadLetter','savePhotoNote');setTrailingText('#chooseSong','addSong');
  const attrs=[
    ['#languageSwitch','aria-label','language'],['.layout-rail','aria-label','chooseLayout'],['#booth','aria-label','photoBooth'],['.keepsake','aria-label','customizeKeepsake'],['#liveCaptureRail','aria-label','liveProgress'],['#cameraConsole','aria-label','cameraControls'],['.camera-capture-control','aria-label','photoControls'],['#latestThumbnailImage','alt','latestPhoto'],['#cancelCapture','aria-label','cancelSession'],['#mirrorButton','aria-label','mirrorPhoto'],['#mirrorButton','title','mirrorPhoto'],['#photoSheet','aria-label','previewSheet'],['.printer-scene','aria-label','keepsakePrinting'],['#finishPreview','alt','finishedKeepsake'],['.close-dialog','aria-label','close'],['#envelope','aria-label','openLetter']
  ];
  attrs.forEach(([selector,attribute,key])=>document.querySelectorAll(selector).forEach(element=>element.setAttribute(attribute,t(key))));
  $('recipient').placeholder=t('recipientPlaceholder');$('letterMessage').placeholder=t('notePlaceholder');$('sender').placeholder=t('namePlaceholder');
  const track=$('backingTrack');
  $('songStatus').textContent=track.src?t('songReady'):t('audioLocal');
  $('songToggle').textContent=track.ended?t('playAgain'):track.paused?t('play'):t('pause');
  $('songToggle').setAttribute('aria-label',track.ended?t('playSongAgain'):track.paused?t('playSong'):t('pauseSong'));
}
function applyLanguage(nextLanguage,{persist=true,refreshUi=true}={}) {
  language=nextLanguage==='zh-Hant'?'zh-Hant':'en';
  document.documentElement.lang=language;
  document.body.dataset.language=language;
  document.title=t('title');
  document.querySelector('meta[name="description"]').content=t('description');
  document.querySelectorAll('[data-language-option]').forEach(button=>{
    const active=button.dataset.languageOption===language;
    button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));
  });
  if(persist) {try{localStorage.setItem('moment-language',language);}catch(error){}}
  applyStaticLanguage();
  if(!state.mode&&$('cameraError').hidden) $('cameraStatus').textContent=t('cameraOff');
  if(!$('cameraError').hidden&&$('cameraError').dataset.i18nKey) $('cameraError').textContent=t($('cameraError').dataset.i18nKey);
  if(!state.mode) $('viewfinderHint').textContent=t('goodTime');
  $('printStatus').textContent=$('finishOverlay').classList.contains('print-ready')?t('printReady'):t('printing');
  if(!refreshUi) return;
  refresh();
  if(state.mode==='camera') updateFacingControls();
  else if(state.mode==='demo') {$('cameraStatus').textContent=t('demoStudio');$('viewfinderMode').textContent=t('demoMode');$('viewfinderHint').textContent=t('demoHint');}
  else if($('cameraError').hidden) $('cameraStatus').textContent=t('cameraOff');
}
let toastTimeout;
let demoAnimation;
let cameraRequest = 0;
let printFinalePlayed = false;
let printStatusTimer;
let songObjectUrl;
let filterRefreshTimer;

function toast(message) {
  $('toast').textContent = message;
  $('toast').hidden = false;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {$('toast').hidden = true;}, 4200);
}
function total() { return layouts[state.layout].count; }
function count() { return state.photos.slice(0,total()).filter(Boolean).length; }
function complete() { return count() === total(); }
function updatePoseGuide(index=0) {
  const guide=Math.max(0,Math.min(index,poseGuideCopy.en.length-1));
  $('poseGuideUse').setAttribute('href',`#pose-guide-${guide+1}`);
  $('poseGuideName').textContent=poseGuideCopy[language][guide];
  $('frameStamp').textContent=`${String(guide+1).padStart(2,'0')} · ${lyricCues[guide].toUpperCase()}`;
}
function pauseSong(reset=false) {
  const track=$('backingTrack');
  track.pause();
  if(reset&&track.src) track.currentTime=0;
  $('songToggle').textContent=track.ended?t('playAgain'):t('play');
  $('songToggle').setAttribute('aria-label',t('playSong'));
}
async function playSong(reset=false) {
  const track=$('backingTrack');
  if(!track.src) return;
  if(reset) track.currentTime=0;
  try {await track.play();}
  catch(error) {toast(t('tapPlay'));}
}
function effectKey() {return `${state.filter}:${state.grain?'grain':'clean'}`;}
function filteredPreview(photo) {
  if(!photo) return '';
  const key=effectKey();
  if(photo.previewKey===key&&photo.previewSource) return photo.previewSource;
  const canvas=document.createElement('canvas');canvas.width=320;canvas.height=240;drawCover(canvas.getContext('2d'),processedPhoto(photo),0,0,canvas.width,canvas.height);
  photo.previewKey=key;photo.previewSource=canvas.toDataURL('image/jpeg',.88);return photo.previewSource;
}
function processedPhoto(photo) {
  const key=effectKey();
  if(photo.processedKey===key&&photo.processedCanvas) return photo.processedCanvas;
  const canvas=document.createElement('canvas');canvas.width=640;canvas.height=480;drawPhotoEffect(canvas.getContext('2d'),photo.img,0,0,canvas.width,canvas.height);
  photo.processedKey=key;photo.processedCanvas=canvas;photo.previewKey='';photo.previewSource='';return canvas;
}
function choose(group, button) {
  document.querySelectorAll(group).forEach(el => {
    const active = el === button;
    el.classList.toggle('active',active);
    el.setAttribute('aria-pressed',String(active));
  });
}
function setLiveStyles() {
  $('camera').style.filter = filters[state.filter];
  $('demoCanvas').style.filter = filters[state.filter];
  $('viewfinder').dataset.filter=state.filter;
  $('camera').classList.toggle('mirrored',state.mirrored);
  $('viewfinder').classList.toggle('effect-halation',state.filter==='halation');
  $('viewfinder').classList.toggle('effect-grain',state.grain);
}
function queueFilterRefresh() {
  clearTimeout(filterRefreshTimer);
  filterRefreshTimer=setTimeout(refresh,40);
}
function lockSettings(locked) {
  document.querySelectorAll('.layout-button, .filter, #grainToggle, .timer-option, #timer, #uploadButton, #chooseSong, #mirrorButton, #switchCameraButton, #quickSwitchCamera, #useCamera').forEach(el => {el.disabled=locked;});
}
function playPrintFinale() {
  const overlay=$('finishOverlay');
  const preview=$('finishPreview');
  const paperFrame=preview.parentElement;
  const tray=overlay.querySelector('.print-tray');
  clearTimeout(printStatusTimer);
  $('finishDownload').disabled=true;
  $('againOverlay').disabled=true;
  $('printStatus').textContent=t('printing');
  overlay.classList.remove('printing','print-ready');
  preview.style.removeProperty('max-height');
  preview.style.removeProperty('--paper-feed-y');
  preview.style.removeProperty('--paper-drop-y');
  overlay.classList.add('printing');
  const positionPaper=()=>{
    const frameTop=paperFrame.getBoundingClientRect().top;
    const trayTop=tray.getBoundingClientRect().top;
    const trayDepth=Math.min(44,tray.offsetHeight*.58);
    const available=Math.max(150,trayTop-frameTop+trayDepth);
    const finalDrop=Math.max(42,Math.min(64,available*.15));
    preview.style.maxHeight=`${Math.max(108,available-finalDrop)}px`;
    void preview.offsetHeight;
    const paperHeight=preview.offsetHeight;
    const dropY=Math.max(finalDrop,available-paperHeight);
    const feedY=Math.max(0,dropY-finalDrop);
    preview.style.setProperty('--paper-feed-y',`${feedY}px`);
    preview.style.setProperty('--paper-drop-y',`${dropY}px`);
  };
  const begin=()=>requestAnimationFrame(()=>{
    positionPaper();
    overlay.classList.remove('printing');
    void overlay.offsetWidth;
    overlay.classList.add('printing');
    const wait=window.matchMedia('(prefers-reduced-motion:reduce)').matches?0:5600;
    printStatusTimer=setTimeout(()=>{
      if(overlay.hidden) return;
      overlay.classList.remove('printing');
      overlay.classList.add('print-ready');
      requestAnimationFrame(positionPaper);
      $('printStatus').textContent=t('printReady');
      $('finishDownload').disabled=false;
      $('againOverlay').disabled=false;
      pauseSong();
      if('vibrate' in navigator) navigator.vibrate([28,45,55]);
    },wait);
  });
  if(preview.complete&&preview.naturalWidth) begin();
  else preview.addEventListener('load',begin,{once:true});
}
function refresh() {
  const n = total();
  const filled = count();
  document.body.dataset.frameColor=state.color;
  $('shotCountLabel').textContent=t('shotCount',{n});
  $('poseManifest').textContent=t('poseManifest',{n});
  $('filmTray').style.setProperty('--shots',String(n));
  $('filmTray').replaceChildren();
  for(let i=0;i<n;i++) {
    const button=document.createElement('button');
    button.className='film-frame'+(state.photos[i]?' captured':'')+(state.retake===i?' current':'');
    button.classList.toggle('effect-halation',state.filter==='halation');
    button.classList.toggle('effect-grain',state.grain);
    button.disabled=state.running || !state.photos[i];
    if(state.photos[i]) {
      const img=document.createElement('img');
      img.src=filteredPreview(state.photos[i]);
      img.alt=t('photoAlt',{n:i+1});
      const label=document.createElement('span');
      label.className='retake-label';label.textContent=t('retake');
      button.append(img,label);
      button.setAttribute('aria-label',t('retakePhoto',{n:i+1}));
      button.addEventListener('click',()=>selectRetake(i));
    } else {
      const number=document.createElement('span');
      number.textContent=String(i+1).padStart(2,'0');button.append(number);
      button.setAttribute('aria-label',t('photoNotTaken',{n:i+1}));
    }
    $('filmTray').append(button);
  }
  $('liveCaptureFrames').replaceChildren();
  for(let i=0;i<n;i++) {
    const frame=document.createElement('span');
    frame.className='live-capture-frame'+(state.photos[i]?' captured':'')+(state.running && !state.photos[i] && i===filled?' current':'');
    if(state.photos[i]) {
      const img=document.createElement('img');img.src=filteredPreview(state.photos[i]);img.alt='';frame.append(img);
    } else frame.textContent=String(i+1);
    $('liveCaptureFrames').append(frame);
  }
  $('liveCaptureCount').textContent=`${filled} / ${n}`;
  $('liveCaptureRail').hidden=!state.running && filled===0;
  $('viewfinder').classList.toggle('session-active',state.running);
  const done=complete();
  const showFinale=done && state.retake===null && !state.running;
  $('viewfinder').classList.toggle('session-complete',done);
  $('cameraConsole').hidden=!['camera','demo'].includes(state.mode);
  $('poseGuideArt').hidden=!['camera','demo'].includes(state.mode) || done;
  if(!state.running) updatePoseGuide(Math.min(filled,n-1));
  let latestIndex=-1;
  for(let i=n-1;i>=0;i--) {if(state.photos[i]) {latestIndex=i;break;}}
  const latest=latestIndex>=0?state.photos[latestIndex]:null;
  $('latestThumbnail').disabled=!latest || state.running;
  $('latestThumbnail').setAttribute('aria-label',latest?t('reviewPhoto',{n:latestIndex+1}):t('noPhotos'));
  $('latestThumbnailImage').hidden=!latest;
  $('latestThumbnailEmpty').hidden=Boolean(latest);
  if(latest) {
    $('latestThumbnailImage').src=filteredPreview(latest);
    $('latestThumbnailImage').style.filter='none';
  }
  $('quickShutter').disabled=!state.mode || state.running || (done && state.retake===null);
  $('quickShutter').setAttribute('aria-label',state.retake!==null?t('retakePhoto',{n:state.retake+1}):filled?t('continueSession'):t('startSession'));
  $('quickSwitchCamera').disabled=state.mode!=='camera' || state.running;
  ['downloadButton','letterButton','printButton'].forEach(id=>{$(id).disabled=!done || state.running;});
  $('startCapture').disabled=!state.mode || state.running || (done && state.retake===null);
  $('startCapture').setAttribute('aria-label',state.retake!==null?t('retakePhoto',{n:state.retake+1}):filled?t('continueSession'):t('startSession'));
  $('startCapture').hidden=state.running;
  $('cancelCapture').hidden=!state.running;
  if(!state.running) {
    if(state.retake!==null) {
      $('sessionTitle').textContent=t('tryAgain',{n:state.retake+1});
      $('sessionDescription').textContent=t('otherSafe');
      $('captureLabel').textContent=t('retakePhoto',{n:state.retake+1});
    } else if(done) {
      $('sessionTitle').textContent=t('memoryMade');
      $('sessionDescription').textContent=t('tapRetake');
      $('captureLabel').textContent=t('allCaptured');
    } else {
      $('sessionTitle').textContent=filled?t('downToGo',{filled,left:n-filled}):t('ready');
      $('sessionDescription').textContent=state.mode?t('oneClick'):t('allowCamera');
      $('captureLabel').textContent=filled?t('continue'):t('start');
    }
    $('finishOverlay').hidden=!showFinale;
  }
  $('previewHint').textContent=done?t('readyKeep'):filled?t('momentsTucked',{filled,n}):t('fewPoses');
  renderSheet();
  if(showFinale && !printFinalePlayed) {
    printFinalePlayed=true;
    requestAnimationFrame(playPrintFinale);
  } else if(!showFinale) {
    printFinalePlayed=false;
    clearTimeout(printStatusTimer);
    $('finishOverlay').classList.remove('printing','print-ready');
    $('finishDownload').disabled=false;
    $('againOverlay').disabled=false;
  }
}

function updateFacingControls() {
  const rear=state.facing==='environment';
  const nextLabel=rear?t('frontCamera'):t('rearCamera');
  $('cameraFacingLabel').textContent=nextLabel;
  const switchLabel=t('switchTo',{camera:nextLabel});
  $('switchCameraButton').title=switchLabel;
  $('switchCameraButton').setAttribute('aria-label',switchLabel);
  $('viewfinderMode').textContent=rear?t('liveRear'):t('liveFront');
  $('quickSwitchCamera').setAttribute('aria-label',switchLabel);
  $('quickSwitchCamera').title=switchLabel;
  $('mirrorButton').setAttribute('aria-pressed',String(state.mirrored));
}
async function enableCamera(nextFacing=state.facing) {
  if(state.running) return;
  const request=++cameraRequest;
  const switching=state.mode==='camera';
  const previousFacing=state.facing;
  $('enableCamera').disabled=true;
  $('switchCameraButton').disabled=true;
  $('quickSwitchCamera').disabled=true;
  $('enableCamera').textContent=switching?t('switching'):t('opening');
  $('cameraError').hidden=true;
  delete $('cameraError').dataset.i18nKey;
  $('viewfinder').classList.remove('error');
  try {
    if(!navigator.mediaDevices?.getUserMedia) throw new Error('unavailable');
    if(switching) {state.mode='switching';stopCamera();}
    let usedFallback=false;
    let stream;
    try {
      stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:switching?{exact:nextFacing}:{ideal:nextFacing},width:{ideal:1280},height:{ideal:960}},audio:false});
    } catch(cameraError) {
      if(!switching || !['OverconstrainedError','NotFoundError'].includes(cameraError.name)) throw cameraError;
      usedFallback=true;
      stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:nextFacing},width:{ideal:1280},height:{ideal:960}},audio:false});
    }
    if(request!==cameraRequest) {stream.getTracks().forEach(t=>t.stop());return;}
    stopCamera();
    cancelAnimationFrame(demoAnimation);
    state.stream=stream;
    const track=stream.getVideoTracks()[0];
    const actualFacing=track.getSettings?.().facingMode;
    state.facing=actualFacing==='user'||actualFacing==='environment'?actualFacing:usedFallback?previousFacing:nextFacing;
    state.mirrored=state.facing==='user';
    const video=$('camera');
    video.srcObject=stream;
    await video.play();
    state.mode='camera';
    $('demoCanvas').hidden=true;
    video.hidden=false;
    $('startScreen').hidden=true;
    $('cameraStatus').textContent=t('cameraOn');
    $('cameraStatus').classList.add('live');
    $('cameraStatus').removeAttribute('title');
    $('cameraStatus').style.cursor='';
    $('viewfinderMode').hidden=false;
    $('switchCameraButton').hidden=false;
    $('mirrorButton').hidden=false;
    $('useCamera').hidden=true;
    $('viewfinderHint').textContent=t('goodTime');
    updateFacingControls();
    track.addEventListener('ended',()=>{
      if(state.mode==='camera' && request===cameraRequest) {
        cancelSession(false);state.mode=null;state.stream=null;
        $('startScreen').hidden=false;$('cameraStatus').textContent=t('cameraDisconnected');
        $('cameraStatus').classList.remove('live');$('switchCameraButton').hidden=true;$('mirrorButton').hidden=true;refresh();
        toast(t('cameraDisconnectedToast'));
      }
    });
    setLiveStyles();refresh();
    if(switching) toast(state.facing===nextFacing?t('cameraReady',{camera:state.facing==='environment'?t('rearCamera'):t('frontCamera')}):t('cameraUnavailable'));
  } catch(error) {
    if(request!==cameraRequest) return;
    stopCamera();
    state.mode=null;
    $('startScreen').hidden=false;
    $('switchCameraButton').hidden=true;
    $('mirrorButton').hidden=true;
    $('viewfinder').classList.add('error');
    $('cameraError').hidden=false;
    const errorKey=error.name==='NotAllowedError'?'cameraBlocked':error.name==='NotFoundError'?'cameraMissing':'cameraFailed';
    $('cameraError').dataset.i18nKey=errorKey;
    $('cameraError').textContent=t(errorKey);
  } finally {
    if(request===cameraRequest) {
      $('enableCamera').disabled=false;
      $('switchCameraButton').disabled=false;
      $('enableCamera').innerHTML='<svg><use href="#i-camera"/></svg> '+t('turnOnCamera');
      refresh();
    }
  }
}
function stopCamera() {
  if(state.stream) state.stream.getTracks().forEach(track=>track.stop());
  state.stream=null;
  $('camera').srcObject=null;
}
function startDemo() {
  cameraRequest++;
  stopCamera();
  state.mode='demo';
  $('camera').hidden=true;$('demoCanvas').hidden=false;
  $('startScreen').hidden=true;$('cameraError').hidden=true;
  $('viewfinder').classList.remove('error');
  $('cameraStatus').textContent=t('demoStudio');$('cameraStatus').classList.remove('live');
  $('viewfinderMode').textContent=t('demoMode');$('viewfinderMode').hidden=false;
  $('switchCameraButton').hidden=true;
  $('mirrorButton').hidden=true;
  $('useCamera').hidden=false;
  $('viewfinderHint').textContent=t('demoHint');
  cancelAnimationFrame(demoAnimation);
  function animate(t) {drawDemo($('demoCanvas'),t/1000);demoAnimation=requestAnimationFrame(animate);}
  demoAnimation=requestAnimationFrame(animate);
  setLiveStyles();refresh();
  toast(t('demoToast'));
  $('cameraStatus').title=t('demoTitle');
  $('cameraStatus').style.cursor='pointer';
}
function drawDemo(canvas,time) {
  const c=canvas.getContext('2d');const w=canvas.width,h=canvas.height;
  c.clearRect(0,0,w,h);
  const bg=c.createLinearGradient(0,0,w,h);bg.addColorStop(0,'#e5d5bd');bg.addColorStop(1,'#baa88d');
  c.fillStyle=bg;c.fillRect(0,0,w,h);
  for(let i=0;i<10;i++) {c.fillStyle=i%2?'#e7dac122':'#a7937c0b';c.fillRect(i*w/10,0,w/10,h);}
  c.fillStyle='#b2b19b';c.fillRect(0,h*.76,w,h*.24);
  c.strokeStyle='#f7efdb66';c.lineWidth=2;
  for(let x=0;x<w;x+=50) {c.beginPath();c.moveTo(x,h*.76);c.lineTo(x-200,h);c.stroke();}
  for(let y=h*.78;y<h;y+=30) {c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();}
  c.fillStyle='#4d584b';c.beginPath();c.ellipse(w*.5,h*.8,w*.15,h*.025,0,0,Math.PI*2);c.fill();
  const sway=Math.sin(time)*8;
  c.strokeStyle='#65714f';c.lineWidth=12;
  [[w*.41+sway,h*.37],[w*.6-sway,h*.31],[w*.52,h*.51]].forEach(([x,y],i)=>{
    c.beginPath();c.moveTo(w*.51,h*.74);c.quadraticCurveTo(x+30,h*.55,x,y);c.stroke();
    c.save();c.translate(x,y);c.rotate(Math.sin(time+i)*.08);
    for(let p=0;p<8;p++) {c.save();c.rotate(p*Math.PI/4);c.fillStyle=i===0?'#f5e5cd':i===1?'#a95b50':'#e4c1b1';c.beginPath();c.ellipse(0,-67,28,55,0,0,Math.PI*2);c.fill();c.restore();}
    c.fillStyle='#ccad67';c.beginPath();c.arc(0,0,49,0,Math.PI*2);c.fill();
    c.fillStyle='#5c4832';c.beginPath();c.arc(-16,-5,4,0,Math.PI*2);c.arc(16,-5,4,0,Math.PI*2);c.fill();
    c.strokeStyle='#5c4832';c.lineWidth=3;c.beginPath();c.arc(0,5,17,.15,Math.PI-.15);c.stroke();c.restore();
  });
  c.fillStyle='#7c8c74';c.beginPath();c.moveTo(w*.41,h*.64);c.lineTo(w*.6,h*.64);c.lineTo(w*.57,h*.81);c.quadraticCurveTo(w*.5,h*.85,w*.44,h*.81);c.closePath();c.fill();
  c.strokeStyle='#aab49b';c.lineWidth=3;c.beginPath();c.moveTo(w*.44,h*.66);c.lineTo(w*.46,h*.79);c.stroke();
  c.fillStyle='#fff6df';c.font=language==='zh-Hant'?'700 27px "Microsoft JhengHei", sans-serif':'italic 29px Editorial, Georgia';c.textAlign='center';c.fillText(t('demoBloom'),w*.5,h*.94);
}

const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function captureSession() {
  if(state.running || !state.mode) return;
  if(state.mode==='camera' && !$('camera').videoWidth) {toast(t('cameraGettingReady'));return;}
  state.running=true;
  playSong(true);
  $('viewfinder').scrollIntoView({behavior:'smooth',block:'center'});
  const id=++state.runId;
  const indices=state.retake!==null?[state.retake]:Array.from({length:total()},(_,i)=>i).filter(i=>!state.photos[i]);
  lockSettings(true);$('finishOverlay').hidden=true;$('poseOverlay').hidden=false;
  refresh();
  try {
    for(const i of indices) {
      if(id!==state.runId) return;
      updatePoseGuide(i);
      $('poseCount').textContent=t('poseCount',{current:i+1,total:total()});
      $('poseText').textContent=poseCopy[language][i];
      $('sessionTitle').textContent=t('makingMoment',{current:i+1,total:total()});
      $('sessionDescription').textContent=t('relax');
      const frame=$('filmTray').children[i];frame?.classList.add('current');
      for(let s=Number($('timer').value);s>0;s--) {
        if(id!==state.runId) return;
        $('countdown').hidden=false;$('countdown').textContent=String(s);
        $('countdown').classList.remove('tick');void $('countdown').offsetWidth;$('countdown').classList.add('tick');
        await delay(1000);
      }
      if(id!==state.runId) return;
      $('countdown').hidden=true;
      const photo=await takePhoto(i);
      if(id!==state.runId) return;
      state.photos[i]=photo;
      if(!state.capturedAt) state.capturedAt=new Date();
      if('vibrate' in navigator) navigator.vibrate(35);
      $('flash').classList.remove('fire');void $('flash').offsetWidth;$('flash').classList.add('fire');
      refresh();await delay(650);
    }
    if(id===state.runId) {
      state.retake=null;
      toast(complete()?t('printingToast'):t('momentCaptured'));
    }
  } catch(error) {
    toast(t('captureFailed'));
  } finally {
    if(id===state.runId) {
      state.running=false;lockSettings(false);
      $('countdown').hidden=true;$('poseOverlay').hidden=true;
      refresh();
    }
  }
}
async function takePhoto(index) {
  const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=1200;
  const c=canvas.getContext('2d');
  if(state.mode==='demo') {drawDemo(canvas,index*1.7+Math.random());}
  else {
    const video=$('camera');
    if(!video.videoWidth || !state.stream?.active) throw new Error('Camera disconnected');
    c.save();if(state.mirrored) {c.translate(canvas.width,0);c.scale(-1,1);}
    drawCover(c,video,0,0,canvas.width,canvas.height);c.restore();
  }
  const src=canvas.toDataURL('image/jpeg',.94);
  const img=await loadImage(src);
  return {src,img,demo:state.mode==='demo'};
}
function cancelSession(showToast=true) {
  state.runId++;state.running=false;state.retake=null;
  pauseSong();
  $('countdown').hidden=true;$('poseOverlay').hidden=true;
  lockSettings(false);refresh();
  if(showToast) toast(t('sessionPaused'));
}
function selectRetake(index) {
  if(state.running) return;
  state.retake=index;refresh();
  if(!state.mode) toast(t('turnOnRetake'));
  $('viewfinder').scrollIntoView({behavior:'smooth',block:'center'});
}
function resetSession() {
  state.photos=Array(6).fill(null);state.retake=null;state.capturedAt=null;
  pauseSong(true);
  $('finishOverlay').hidden=true;refresh();
}
function drawCover(c,img,x,y,w,h) {
  const iw=img.videoWidth||img.naturalWidth||img.width,ih=img.videoHeight||img.naturalHeight||img.height;
  const scale=Math.max(w/iw,h/ih);const sw=w/scale,sh=h/scale;
  c.drawImage(img,(iw-sw)/2,(ih-sh)/2,sw,sh,x,y,w,h);
}
function drawBow(c,x,y,size,color) {
  c.save();c.translate(x,y);c.scale(size/100,size/100);c.strokeStyle=color;c.lineWidth=4;
  c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-75,-65,-75,45,0,0);c.bezierCurveTo(75,-65,75,45,0,0);c.moveTo(0,0);c.quadraticCurveTo(-6,24,-25,38);c.moveTo(0,0);c.quadraticCurveTo(7,23,24,35);c.stroke();c.restore();
}
function drawHalation(c,x,y,w,h) {
  c.save();c.globalCompositeOperation='screen';
  const glow=c.createRadialGradient(x+w*.72,y+h*.22,0,x+w*.72,y+h*.22,w*.58);
  glow.addColorStop(0,'rgba(255,238,203,.62)');glow.addColorStop(.25,'rgba(255,105,83,.38)');glow.addColorStop(.68,'rgba(177,40,56,.12)');glow.addColorStop(1,'rgba(155,34,48,0)');
  c.fillStyle=glow;c.fillRect(x,y,w,h);
  c.strokeStyle='rgba(191,54,58,.24)';c.lineWidth=Math.max(10,w*.024);c.strokeRect(x,y,w,h);c.restore();
}
function drawAtmosphere(c,x,y,w,h) {
  if(['original','inkwell','halation','prism'].includes(state.filter)) return;
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
  if(state.filter==='clarendon') {
    c.globalCompositeOperation='overlay';c.globalAlpha=.2;c.fillStyle='#7fbbe3';c.fillRect(x,y,w,h);
  } else if(state.filter==='gingham') {
    c.globalCompositeOperation='soft-light';c.globalAlpha=.42;c.fillStyle='#e6e6fa';c.fillRect(x,y,w,h);
  } else if(state.filter==='lark') {
    c.globalCompositeOperation='screen';c.globalAlpha=.18;
    const wash=c.createLinearGradient(x,y,x+w,y+h);wash.addColorStop(0,'#f2f2f2');wash.addColorStop(1,'#b9c7de');c.fillStyle=wash;c.fillRect(x,y,w,h);
  } else if(state.filter==='valencia') {
    c.globalCompositeOperation='exclusion';c.globalAlpha=.42;c.fillStyle='#3a0339';c.fillRect(x,y,w,h);
  } else if(state.filter==='nashville') {
    c.globalCompositeOperation='lighten';c.globalAlpha=.32;c.fillStyle='#004696';c.fillRect(x,y,w,h);
    c.globalCompositeOperation='soft-light';c.globalAlpha=.42;c.fillStyle='#f7b099';c.fillRect(x,y,w,h);
  } else if(state.filter==='f1977') {
    c.globalCompositeOperation='screen';c.globalAlpha=.3;c.fillStyle='#f36abc';c.fillRect(x,y,w,h);
  } else if(state.filter==='lofi') {
    c.globalCompositeOperation='multiply';
    const vignette=c.createRadialGradient(x+w/2,y+h/2,w*.2,x+w/2,y+h/2,w*.78);vignette.addColorStop(.48,'rgba(34,34,34,0)');vignette.addColorStop(1,'rgba(34,34,34,.58)');c.fillStyle=vignette;c.fillRect(x,y,w,h);
  } else if(state.filter==='xpro2') {
    c.globalCompositeOperation='color-burn';c.globalAlpha=.5;
    const burn=c.createRadialGradient(x+w/2,y+h/2,w*.2,x+w/2,y+h/2,w*.78);burn.addColorStop(.4,'rgba(230,231,224,.18)');burn.addColorStop(1,'rgba(43,42,161,.62)');c.fillStyle=burn;c.fillRect(x,y,w,h);
  } else if(state.filter==='kelvin') {
    c.globalCompositeOperation='overlay';c.globalAlpha=.48;
    const gold=c.createLinearGradient(x,y,x,y+h);gold.addColorStop(0,'#d5d8b1');gold.addColorStop(1,'#0f4e80');c.fillStyle=gold;c.fillRect(x,y,w,h);
  } else if(state.filter==='aden') {
    c.globalCompositeOperation='darken';c.globalAlpha=.22;
    const rose=c.createLinearGradient(x,y,x,y+h);rose.addColorStop(0,'#420a0e');rose.addColorStop(1,'rgba(66,10,14,0)');c.fillStyle=rose;c.fillRect(x,y,w,h);
  }
  c.restore();
}
function drawPrism(c,x,y,w,h) {
  const left=Math.max(0,Math.round(x)),top=Math.max(0,Math.round(y)),width=Math.min(c.canvas.width-left,Math.max(1,Math.round(w))),height=Math.min(c.canvas.height-top,Math.max(1,Math.round(h)));
  const image=c.getImageData(left,top,width,height),source=new Uint8ClampedArray(image.data),shift=Math.max(2,Math.round(width*.009));
  for(let py=0;py<height;py++) for(let px=0;px<width;px++) {
    const out=(py*width+px)*4,red=(py*width+Math.max(0,px-shift))*4,blue=(py*width+Math.min(width-1,px+shift))*4;
    image.data[out]=source[red];image.data[out+2]=source[blue+2];
  }
  c.putImageData(image,left,top);c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.globalCompositeOperation='screen';c.globalAlpha=.42;
  const flare=c.createLinearGradient(x,y+h,x+w,y);flare.addColorStop(.35,'rgba(255,255,255,0)');flare.addColorStop(.49,'rgba(255,176,218,.3)');flare.addColorStop(.52,'rgba(166,234,255,.34)');flare.addColorStop(.66,'rgba(255,255,255,0)');c.fillStyle=flare;c.fillRect(x,y,w,h);c.restore();
}
function drawGrain(c,x,y,w,h,amount=.13) {
  const grain=document.createElement('canvas');grain.width=96;grain.height=72;
  const gc=grain.getContext('2d'),image=gc.createImageData(grain.width,grain.height);
  for(let i=0;i<image.data.length;i+=4) {
    const value=Math.random()*255;image.data[i]=value;image.data[i+1]=value;image.data[i+2]=value;image.data[i+3]=85;
  }
  gc.putImageData(image,0,0);
  c.save();c.globalAlpha=amount;c.globalCompositeOperation='soft-light';c.imageSmoothingEnabled=false;c.drawImage(grain,x,y,w,h);c.restore();
}
function drawPhotoEffect(c,img,x,y,w,h) {
  c.save();c.filter=filters[state.filter];
  drawCover(c,img,x,y,w,h);
  c.restore();
  drawAtmosphere(c,x,y,w,h);
  if(state.filter==='prism') drawPrism(c,x,y,w,h);
  if(state.filter==='halation') drawHalation(c,x,y,w,h);
  if(state.grain) drawGrain(c,x,y,w,h,.2);
}
function renderSheet() {
  const canvas=$('photoSheet'),l=layouts[state.layout];
  canvas.width=l.width;canvas.height=l.height;
  const c=canvas.getContext('2d'),dark=state.color==='ink';
  const ink=dark?'#f5e7d2':'#644738';
  c.fillStyle=colors[state.color];c.fillRect(0,0,l.width,l.height);
  const margin=state.layout==='strip'?42:44,gap=20;
  const pw=(l.width-margin*2-gap*(l.columns-1))/l.columns,ph=pw*.75;
  for(let i=0;i<l.count;i++) {
    const x=margin+(i%l.columns)*(pw+gap),y=margin+Math.floor(i/l.columns)*(ph+gap+8);
    const photo=state.photos[i];
    if(photo) drawCover(c,processedPhoto(photo),x,y,pw,ph);
    else {
      c.fillStyle=dark?'#514c43':'#e9e0d2';c.fillRect(x,y,pw,ph);
      c.strokeStyle=dark?'#8c8171':'#b7a58b';c.lineWidth=2;
      c.beginPath();c.arc(x+pw/2,y+ph*.44,ph*.14,0,Math.PI*2);c.stroke();
      for(let petal=0;petal<7;petal++) {const a=petal*Math.PI*2/7;c.beginPath();c.ellipse(x+pw/2+Math.sin(a)*ph*.23,y+ph*.44+Math.cos(a)*ph*.23,ph*.08,ph*.12,-a,0,Math.PI*2);c.stroke();}
      c.fillStyle=dark?'#c4b59d':'#9f8c72';c.textAlign='center';c.font=(language==='zh-Hant'?'700 ':'italic ')+Math.round(ph*.08)+'px '+(language==='zh-Hant'?'"Microsoft JhengHei", sans-serif':'Editorial, Georgia');c.fillText(t('photoWaiting'),x+pw/2,y+ph*.85);
    }
    c.fillStyle=ink;c.textAlign='left';c.font='700 13px Arial';c.fillText(photo?lyricCues[i].toUpperCase():'MOMENT STUDIO',x,y+ph+16);
  }
  const bottom=margin+l.rows*(ph+gap+8)-gap-8;
  c.fillStyle=ink;c.textAlign='center';
  const cap=$('caption').value.trim()||t('captionFallback');
  let size=state.layout==='strip'?29:40;c.font='italic '+size+'px Editorial, Georgia';
  while(c.measureText(cap).width>l.width-margin*2 && size>14) {size--;c.font='italic '+size+'px Editorial, Georgia';}
  c.fillText(cap,l.width/2,bottom+79);
  drawBow(c,l.width/2,bottom+125,43,dark?'#e8cdb4':'#893b39');
  const date=state.capturedAt||new Date();
  const label=date.toLocaleDateString(language==='zh-Hant'?'zh-TW':'en-GB',{day:'2-digit',month:'short',year:'numeric'}).toUpperCase();
  c.font='13px Arial';c.textAlign='left';c.fillText(label,margin,l.height-26);
  c.textAlign='right';c.fillText(state.photos.slice(0,total()).some(p=>p?.demo)?'DEMO · MOMENT STUDIO':'MOMENT STUDIO',l.width-margin,l.height-26);
  $('photoSheetWrap').style.width=state.layout==='strip'?'108px':'';
  if(complete()) $('finishPreview').src=canvas.toDataURL('image/jpeg',.9);
}
function loadImage(src) {return new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src=src;});}
function saveCanvas(canvas,name) {
  canvas.toBlob(blob=>{
    if(!blob) {toast(t('downloadFailed'));return;}
    const url=URL.createObjectURL(blob),link=document.createElement('a');
    link.href=url;link.download=name;document.body.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
    toast(t('downloadReady'));
  },'image/png');
}
function fileName(suffix='') {
  const d=state.capturedAt||new Date();
  return `moment-studio-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}${suffix}.png`;
}
async function uploadPhotos(event) {
  const files=Array.from(event.target.files||[]);event.target.value='';
  if(!files.length) return;
  const accepted=files.filter(f=>f.type.startsWith('image/')).slice(0,total());
  if(!accepted.length) {toast(t('chooseImage'));return;}
  $('uploadButton').disabled=true;
  try {
    const photos=await Promise.all(accepted.map(async file=>{
      const url=URL.createObjectURL(file);
      try {
        const img=await loadImage(url),canvas=document.createElement('canvas');canvas.width=1200;canvas.height=1200;
        drawCover(canvas.getContext('2d'),img,0,0,1200,1200);
        const src=canvas.toDataURL('image/jpeg',.94);
        return {src,img:await loadImage(src),demo:false};
      } finally {URL.revokeObjectURL(url);}
    }));
    state.photos=Array(6).fill(null);photos.forEach((p,i)=>state.photos[i]=p);
    state.capturedAt=new Date();state.retake=null;refresh();
    toast(complete()?t('photosLoaded'):t('photosAdded',{n:photos.length}));
  } catch(error) {toast(t('imageFailed'));}
  finally {$('uploadButton').disabled=false;}
}
function wrapText(c,text,x,y,maxWidth,lineHeight) {
  for(const line of text.split('\n')) {
    let current='';
    for(const word of line.split(' ')) {
      const candidate=current?current+' '+word:word;
      if(c.measureText(candidate).width>maxWidth && current) {c.fillText(current,x,y);y+=lineHeight;current=word;}
      else current=candidate;
      // Split unbroken text as well as ordinary words.
      while(c.measureText(current).width>maxWidth) {
        let cut=current.length;while(cut>1 && c.measureText(current.slice(0,cut)).width>maxWidth)cut--;
        c.fillText(current.slice(0,cut),x,y);y+=lineHeight;current=current.slice(cut);
      }
    }
    c.fillText(current,x,y);y+=lineHeight;
  }
  return y;
}
function saveLetter() {
  const sheet=$('photoSheet');
  const canvas=document.createElement('canvas');canvas.width=1400;canvas.height=sheet.height+840;
  const c=canvas.getContext('2d');c.fillStyle='#f7f0e4';c.fillRect(0,0,canvas.width,canvas.height);
  c.fillStyle='#873b39';c.font='italic 60px Editorial, Georgia';c.fillText('moment studio.',100,110);
  c.fillStyle='#584536';c.font='32px Editorial, Georgia';
  let y=wrapText(c,t('toPrefix')+($('recipient').value.trim()||t('someoneLovely'))+',',100,190,1200,48);
  c.font='italic 32px Editorial, Georgia';
  y=wrapText(c,$('letterMessage').value.trim()||t('defaultLetter'),100,y+26,1200,47);
  c.font='italic 29px Editorial, Georgia';c.fillText(t('withLovePrefix')+($('sender').value.trim()||t('me')),100,y+28);
  const maxH=canvas.height-(y+100)-100;
  const ratio=Math.min(1100/sheet.width,maxH/sheet.height);
  c.drawImage(sheet,(1400-sheet.width*ratio)/2,y+90,sheet.width*ratio,sheet.height*ratio);
  saveCanvas(canvas,fileName('-with-love'));
}

$('enableCamera').addEventListener('click',enableCamera);
$('tryDemo').addEventListener('click',startDemo);
$('useCamera').addEventListener('click',()=>{$('startScreen').hidden=false;enableCamera();});
$('cameraStatus').addEventListener('click',()=>{if(state.mode==='demo'&&!state.running){$('startScreen').hidden=false;enableCamera();}});
$('startCapture').addEventListener('click',captureSession);
$('quickShutter').addEventListener('click',captureSession);
$('quickSwitchCamera').addEventListener('click',()=>enableCamera(state.facing==='environment'?'user':'environment'));
$('latestThumbnail').addEventListener('click',()=>{
  for(let i=total()-1;i>=0;i--) {if(state.photos[i]) {selectRetake(i);break;}}
});
$('cancelCapture').addEventListener('click',()=>cancelSession());
$('againOverlay').addEventListener('click',resetSession);
$('finishDownload').addEventListener('click',()=>{if(complete())saveCanvas($('photoSheet'),fileName());});
$('switchCameraButton').addEventListener('click',()=>enableCamera(state.facing==='environment'?'user':'environment'));
$('mirrorButton').addEventListener('click',()=>{state.mirrored=!state.mirrored;$('mirrorButton').setAttribute('aria-pressed',String(state.mirrored));setLiveStyles();toast(state.mirrored?t('mirrorOn'):t('mirrorOff'));});
document.querySelectorAll('[data-layout]').forEach(button=>button.addEventListener('click',()=>{
  if(state.running) return;state.layout=button.dataset.layout;state.retake=null;
  choose('[data-layout]',button);refresh();
}));
document.querySelectorAll('[data-color]').forEach(button=>button.addEventListener('click',()=>{state.color=button.dataset.color;document.body.dataset.frameColor=state.color;choose('[data-color]',button);renderSheet();}));
document.querySelectorAll('[data-timer]').forEach(button=>button.addEventListener('click',()=>{$('timer').value=button.dataset.timer;choose('[data-timer]',button);}));
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{state.filter=button.dataset.filter;choose('[data-filter]',button);setLiveStyles();queueFilterRefresh();}));
$('grainToggle').addEventListener('change',event=>{state.grain=event.target.checked;setLiveStyles();queueFilterRefresh();toast(state.grain?t('grainOn'):t('grainOff'));});
$('caption').addEventListener('input',renderSheet);
document.querySelectorAll('[data-caption]').forEach(button=>button.addEventListener('click',()=>{
  $('caption').value=button.dataset.caption;
  renderSheet();
}));
$('chooseSong').addEventListener('click',()=>$('songUpload').click());
$('songUpload').addEventListener('change',event=>{
  const file=event.target.files?.[0];
  event.target.value='';
  if(!file) return;
  if(songObjectUrl) URL.revokeObjectURL(songObjectUrl);
  songObjectUrl=URL.createObjectURL(file);
  const track=$('backingTrack');
  track.src=songObjectUrl;
  $('songTitle').textContent=file.name.replace(/\.[^.]+$/,'').slice(0,34).toUpperCase();
  $('songStatus').textContent=t('songReady');
  $('songToggle').disabled=false;
  $('songToggle').textContent=t('play');
  toast(t('songAdded'));
});
$('songToggle').addEventListener('click',()=>{
  if($('backingTrack').paused) playSong($('backingTrack').ended);
  else pauseSong();
});
$('backingTrack').addEventListener('play',()=>{$('songToggle').textContent=t('pause');$('songToggle').setAttribute('aria-label',t('pauseSong'));});
$('backingTrack').addEventListener('pause',()=>{if(!$('backingTrack').ended)$('songToggle').textContent=t('play');});
$('backingTrack').addEventListener('ended',()=>{$('songToggle').textContent=t('playAgain');$('songToggle').setAttribute('aria-label',t('playSongAgain'));});
$('uploadButton').addEventListener('click',()=>$('photoUpload').click());
$('photoUpload').addEventListener('change',uploadPhotos);
$('downloadButton').addEventListener('click',()=>{if(complete())saveCanvas($('photoSheet'),fileName());});
$('printButton').addEventListener('click',()=>{
  if(!complete()) return;
  const printWindow=window.open('','_blank','width=700,height=900');
  if(!printWindow) {toast(t('popupPrint'));return;}
  printWindow.document.write('<!doctype html><html><head><title>Moment Studio — keepsake</title><style>body{margin:0;text-align:center}img{display:block;max-width:100%;max-height:94vh;margin:3vh auto}@page{margin:10mm}</style></head><body><img alt="Your keepsake"></body></html>');
  printWindow.document.close();const img=printWindow.document.querySelector('img');
  img.onload=()=>{printWindow.focus();printWindow.print();};img.src=$('photoSheet').toDataURL('image/png');
});
['aboutButton','howButton'].forEach(id=>$(id).addEventListener('click',()=>$('aboutDialog').showModal()));
document.querySelectorAll('.close-dialog').forEach(button=>button.addEventListener('click',()=>button.closest('dialog').close()));
document.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}}));
$('letterButton').addEventListener('click',()=>{if(!complete())return;$('letterEditor').hidden=false;$('sealedLetter').hidden=true;$('letterDialog').showModal();});
$('sealLetter').addEventListener('click',()=>{
  $('letterEditor').hidden=true;$('sealedLetter').hidden=false;
  $('envelope').classList.remove('opened');$('openLetter').hidden=true;$('envelopeHint').hidden=false;
  $('envelopeTo').textContent=t('toPrefix')+($('recipient').value.trim()||t('someoneLovely'));
  $('letterText').textContent=$('letterMessage').value.trim()||t('defaultLetter');
  $('letterSignature').textContent=t('withLovePrefix')+($('sender').value.trim()||t('me'));
  $('letterPhoto').src=$('photoSheet').toDataURL('image/png');
});
$('envelope').addEventListener('click',()=>{$('envelope').classList.add('opened');$('envelopeHint').hidden=true;$('openLetter').hidden=false;});
$('editLetter').addEventListener('click',()=>{$('letterEditor').hidden=false;$('sealedLetter').hidden=true;});
$('downloadLetter').addEventListener('click',saveLetter);
window.addEventListener('pagehide',()=>{cameraRequest++;state.runId++;state.running=false;pauseSong();if(songObjectUrl)URL.revokeObjectURL(songObjectUrl);stopCamera();cancelAnimationFrame(demoAnimation);clearTimeout(filterRefreshTimer);clearTimeout(printStatusTimer);});
window.addEventListener('pageshow',event=>{if(event.persisted){state.mode=null;state.facing='user';state.mirrored=true;$('startScreen').hidden=false;$('demoCanvas').hidden=true;$('switchCameraButton').hidden=true;$('mirrorButton').hidden=true;$('cameraStatus').textContent=t('cameraOff');$('cameraStatus').classList.remove('live');lockSettings(false);refresh();setTimeout(()=>enableCamera('user'),120);}});

// Add depth on pointer devices and gentle entrance motion without affecting touch use.
if(window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
  document.querySelectorAll('.booth,.keepsake').forEach(card=>{
    card.addEventListener('pointermove',event=>{
      const rect=card.getBoundingClientRect();
      card.style.setProperty('--spot-x',`${event.clientX-rect.left}px`);
      card.style.setProperty('--spot-y',`${event.clientY-rect.top}px`);
    });
    card.addEventListener('pointerleave',()=>{
      card.style.setProperty('--spot-x','50%');
      card.style.setProperty('--spot-y','0px');
    });
  });
}
document.addEventListener('keydown',event=>{
  if(event.code==='Space' && !['INPUT','TEXTAREA','SELECT','BUTTON'].includes(document.activeElement.tagName) && !document.querySelector('dialog[open]')) {
    if(!$('startCapture').disabled) {event.preventDefault();captureSession();}
  }
});
document.querySelectorAll('[data-language-option]').forEach(button=>button.addEventListener('click',()=>applyLanguage(button.dataset.languageOption)));
applyLanguage(language,{persist:false,refreshUi:false});
refresh();
setTimeout(()=>enableCamera('user'),80);
document.fonts.ready.then(renderSheet);

/* Presentation-only AV candidate. No engine/RNG/save mutation. */
(function(root){
  'use strict';
  const assets=root.AV_DATA||{},doc=root.document;
  const playing=new Set(),last=new Map();
  const rateLimit={impact:90,slash:90,'shot-launch':90,fire:160,defense:160,recovery:140,card:150,status:160,gimmick:200,turn:250,communication:250,'ui-click':100,exploration:180,facility:240,reward:240};
  const gain={impact:.65,slash:.55,'shot-launch':.52,fire:.5,defense:.5,recovery:.45,status:.4,card:.28,turn:.36,communication:.32,gimmick:.35,'ui-click':.24,exploration:.35,facility:.35,reward:.42,denied:.3};
  let requested=0,started=0,rejected=0;
  function cue(name,policy){
    if(!policy?.sound||policy.muted||doc.hidden||!assets[name]||!Number(policy.volume))return false;
    const now=performance.now();if(now-(last.get(name)??-Infinity)<(rateLimit[name]??100)||playing.size>=5)return false;
    last.set(name,now);const a=new Audio(assets[name]);a.volume=Math.max(0,Math.min(1,Number(policy.volume)/100*(gain[name]??.45)));playing.add(a);requested++;
    const remove=()=>playing.delete(a);a.addEventListener('ended',remove,{once:true});a.addEventListener('error',remove,{once:true});
    Promise.resolve(a.play()).then(()=>started++,()=>{rejected++;remove();});return true;
  }
  function stop(){for(const a of playing){a.pause();}playing.clear();last.clear();}
  function appPolicy(){try{return JSON.parse(localStorage.getItem('akasha-far-light-reboot04-com-t08-dev-display')||'{}');}catch{return {};}}
  function appCue(name){return cue(name,appPolicy());}
  function recovery(point,layer,track,later){
    if(!assets['vfx-recovery'])return;
    const n=doc.createElement('span');n.className='r04-av-recovery';n.setAttribute('aria-hidden','true');
    Object.assign(n.style,{position:'fixed',pointerEvents:'none',left:point.x+'px',top:point.y+'px',width:'84px',height:'84px',transform:'translate(-50%,-50%)',backgroundImage:'url("'+assets['vfx-recovery']+'")',backgroundSize:'400% 400%',backgroundRepeat:'no-repeat',filter:'hue-rotate(145deg) saturate(.6)',opacity:'.82'});
    const frame=i=>{n.style.backgroundPosition=`${(i%4)*100/3}% ${Math.floor(i/4)*100/3}%`;};frame(0);layer.append(n);track.add(n);for(let i=1;i<9;i++)later(()=>{if(n.isConnected)frame(i);},i*55);later(()=>{n.remove();track.delete(n);},495);
  }
  doc.addEventListener('visibilitychange',()=>{if(doc.hidden)stop();});
  root.AVRuntime=Object.freeze({cue,appCue,stop,recovery,stats:()=>({requested,started,rejected,playing:playing.size})});
})(globalThis);

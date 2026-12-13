/* El Warsha (c) ENG/M.Hany - hero water splash + ripples (pebble in a pond) */
(function(){var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(rm||!Element.prototype.animate)return;var live=0,MAX=2;
function R(a,b){return a+Math.random()*(b-a)}
function mk(box,css){var e=document.createElement('i');e.style.cssText='position:absolute;pointer-events:none;will-change:transform,opacity;'+css;box.appendChild(e);return e}
function drop(host,x,y){if(live>=MAX)return;var big=Math.min(Math.max(host.clientWidth,host.clientHeight)*.45,340);var box=document.createElement('span');box.setAttribute('aria-hidden','true');box.style.cssText='position:absolute;left:'+x+'px;top:'+y+'px;width:0;height:0;pointer-events:none;z-index:0';host.appendChild(box);live++;var total=0,done=0;function reg(a){total++;a.onfinish=a.oncancel=function(){done++;if(done===total){box.remove();live--}}}
var SQ=.62;
/* ripples: outer ring leads, fast start that slows (waves lose speed), fade with distance */
var rings=[[1,0,2100,.8,2.2],[.74,150,2300,.65,1.8],[.5,320,2500,.5,1.5]];
for(var i=0;i<3;i++){var q=rings[i],s=big*q[0]*R(.92,1.08);var e=mk(box,'left:'+(-s/2)+'px;top:'+(-s*SQ/2)+'px;width:'+s+'px;height:'+s*SQ+'px;border-radius:50%;border:'+q[4]+'px solid rgba(210,240,255,.9)');
reg(e.animate([{transform:'scale(.03)',opacity:0,offset:0},{transform:'scale(.2)',opacity:q[3],offset:.08},{transform:'scale(.62)',opacity:q[3]*.6,offset:.4},{transform:'scale(1)',opacity:0,offset:1}],{duration:q[2]*R(.95,1.08),delay:q[1],easing:'cubic-bezier(.12,.55,.3,1)',fill:'both'}))}
/* crown: quick rim of water thrown up at impact */
var cw=44;var c=mk(box,'left:'+(-cw/2)+'px;top:'+(-cw*SQ/2)+'px;width:'+cw+'px;height:'+cw*SQ+'px;border-radius:50%;border:3px solid rgba(235,250,255,.95)');
reg(c.animate([{transform:'scale(.2)',opacity:1},{transform:'scale(1)',opacity:.7,offset:.4},{transform:'scale(1.7)',opacity:0}],{duration:520,easing:'cubic-bezier(.1,.7,.3,1)',fill:'both'}));
/* central jet (rises and collapses) */
var j=mk(box,'left:-3px;top:-46px;width:6px;height:46px;border-radius:3px 3px 1px 1px;background:linear-gradient(rgba(240,252,255,.95),rgba(190,230,255,.2));transform-origin:50% 100%');
reg(j.animate([{transform:'scaleY(.05)',opacity:1,offset:0},{transform:'scaleY(1)',opacity:1,offset:.35},{transform:'scaleY(.05)',opacity:0,offset:1}],{duration:620,easing:'ease-out',fill:'both'}));
/* droplets: ballistic arcs under gravity, thrown out from the crown */
var nd=11;for(var k=0;k<nd;k++){var ds=R(3,7.5),vx=R(-85,85),vy=-R(150,290),g=520,T=-2*vy/g*1000;var kf=[];for(var m=0;m<=6;m++){var f=m/6,t=f*T/1000;kf.push({transform:'translate('+(vx*t).toFixed(1)+'px,'+((vy*t+.5*g*t*t)*SQ).toFixed(1)+'px) scale('+(1-f*.35).toFixed(2)+')',opacity:f>.88?0:1,offset:f})}
var d=mk(box,'left:'+(-ds/2)+'px;top:'+(-ds/2)+'px;width:'+ds+'px;height:'+ds*1.25+'px;border-radius:50%;background:rgba(238,251,255,.97)');
reg(d.animate(kf,{duration:T,delay:R(0,90),easing:'linear',fill:'both'}))}}
document.addEventListener('pointerdown',function(e){if(e.pointerType==='mouse'&&e.button!==0)return;var t=e.target;if(!t||!t.closest)return;var host=t.closest('.brand-hero');if(!host)return;if(t.closest('a,button,summary,details,input,select,textarea,label,.menu'))return;var b=host.getBoundingClientRect();drop(host,e.clientX-b.left,e.clientY-b.top);},{passive:true});})();

/* El Warsha - signature intro music: load the player (audio embedded in signature-music.js) */
(function(){try{var s=document.createElement('script');s.src='signature-music.js';s.async=false;document.head.appendChild(s);}catch(e){}})();

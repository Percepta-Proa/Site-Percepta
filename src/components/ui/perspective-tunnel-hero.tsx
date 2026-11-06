"use client";
import {motion,useScroll,useTransform,useReducedMotion,useMotionValue,useSpring,type MotionValue} from 'motion/react';
import {useEffect,useRef,useState,type ReactNode} from 'react';
import {scrollToArchive} from '../../lib/navigation';

const IMAGES=['Comunicação','Estilo','Presença','Autenticidade','Evolução','Intenção','Identidade','Começos'].map((title,i)=>({src:`/assets/discovery-${i}.svg`,title}));
const TUNNEL_CARDS=IMAGES.map((item,i)=>{const angle=(i*137.5+25)*Math.PI/180;return{item,angleCos:Math.cos(angle),angleSin:Math.sin(angle),rotationZ:(i%2===0?1:-1)*(4+i%4*3),index:i}});
type Stage={width:number;height:number;isMobile:boolean};
function TunnelCard({card,progress,pointer,stage,onExplore}:{card:typeof TUNNEL_CARDS[number];progress:MotionValue<number>;pointer:{x:MotionValue<number>;y:MotionValue<number>};stage:Stage;onExplore:(topic:string)=>void}){
 const reduce=useReducedMotion();
 const z=useTransform(progress,[0,1],reduce?[-250,-250]:[-220-card.index*75,1100-card.index*75]);
 const opacity=useTransform(z,[-1000,-700,120,520],[0,0.85,1,0]);
 const transform=useTransform(()=>{const depth=z.get(),px=pointer.x.get(),py=pointer.y.get();const radiusX=stage.width*(stage.isMobile?.66:.48),radiusY=stage.height*(stage.isMobile?.50:.53);return`translate3d(calc(-50% + ${card.angleCos*radiusX-px*25}px),calc(-50% + ${card.angleSin*radiusY-py*25}px),${depth}px) rotateZ(${card.rotationZ}deg)`});
 return <motion.button type="button" className="tunnel-card" style={{width:stage.isMobile?135:Math.min(215,stage.width*.155),transform,opacity,zIndex:card.index+1}} onClick={()=>onExplore(card.item.title)} aria-label={`Explorar ${card.item.title}`}><img src={card.item.src} alt="" draggable={false}/><span>{card.item.title}<b>↗</b></span></motion.button>
}
export default function PerspectiveTunnelHero({onExplore,archive}:{onExplore:(topic:string)=>void;archive:ReactNode}){
 const ref=useRef<HTMLElement>(null),reduce=useReducedMotion();const[stage,setStage]=useState<Stage>({width:1440,height:900,isMobile:false});
 const {scrollYProgress}=useScroll({target:ref,offset:['start start','end end']});
 const progress=useSpring(scrollYProgress,{stiffness:70,damping:28,restDelta:.0001});
 const rawX=useMotionValue(0),rawY=useMotionValue(0);const x=useSpring(rawX,{stiffness:60,damping:25}),y=useSpring(rawY,{stiffness:60,damping:25});
 const titleScale=useTransform(progress,[0,.35,.56,.74,1],reduce?[1,1,1,1,1]:[1,1.03,1.12,4.5,7]);
 const titleOpacity=useTransform(progress,[0,.48,.65,.74],[1,1,.15,0]);
 const titlePointer=useTransform(()=>progress.get()<.62?'auto':'none');
 const archiveScale=useTransform(progress,[0,.52,.68,.86,1],reduce?[1,1,1,1,1]:[.2,.2,.55,1,1]);
 const archiveOpacity=useTransform(progress,[0,.54,.69,.8,1],[0,0,.72,1,1]);
 const archivePointer=useTransform(()=>progress.get()>.8?'auto':'none');
 const portalScale=useTransform(progress,[0,.44,.64,.8,1],reduce?[1,1,1,1,1]:[.1,.2,6,19,19]);
 const portalOpacity=useTransform(progress,[0,.44,.55,.82,1],[0,0,.95,1,1]);
 const promptOpacity=useTransform(progress,[0,.38,.58],[1,1,0]);
 const indicator=useTransform(progress,[0,1],['0%','100%']);
 const [chapter,setChapter]=useState(0);const [archiveReady,setArchiveReady]=useState(false);
 useEffect(()=>progress.on('change',v=>{setChapter(v<.2?0:v<.4?1:2);setArchiveReady(v>.8)}),[progress]);
 useEffect(()=>{const resize=()=>setStage({width:innerWidth,height:innerHeight,isMobile:innerWidth<768});resize();addEventListener('resize',resize);return()=>removeEventListener('resize',resize)},[]);
 useEffect(()=>{if(reduce)return;const move=(e:PointerEvent)=>{if(e.pointerType==='touch')return;rawX.set((e.clientX/innerWidth-.5)*2);rawY.set((e.clientY/innerHeight-.5)*2)};addEventListener('pointermove',move,{passive:true});return()=>removeEventListener('pointermove',move)},[reduce,rawX,rawY]);
 if(reduce)return <section id="inicio" className="reduced-discovery"><div className="reduced-intro"><span className="eyebrow">PERCEPTA / PERCEBA E TRANSMITA</span><h1>Tem muito de você<br/>para <em>descobrir.</em></h1><p>Explore o projeto, as telas e as escolhas por trás do Percepta.</p><a className="button button-mint" href="#universos">Abrir os arquivos <span>↗</span></a></div>{archive}</section>;
 return <section ref={ref} className="discovery discovery-with-archive" id="inicio" aria-label="Descubra o Percepta"><div className="discovery-stage" style={{perspective:stage.isMobile?'900px':'1200px'}}><div className="tunnel-dots" aria-hidden="true"/><div className="depth-ring ring-one"/><div className="depth-ring ring-two"/><div className="tunnel-space" inert={archiveReady}>{TUNNEL_CARDS.map(card=><TunnelCard key={card.index} card={card} progress={progress} pointer={{x,y}} stage={stage} onExplore={topic=>{onExplore(topic);scrollToArchive()}}/>)}</div><motion.div className="discovery-copy" inert={archiveReady} style={{scale:titleScale,opacity:titleOpacity,pointerEvents:titlePointer}}><span className="eyebrow">PERCEPTA / PERCEBA E TRANSMITA</span><div className="chapter-mark"><span>0{chapter+1}</span><i/><span>{['PERCEBER','EXPERIMENTAR','ENTRAR'][chapter]}</span></div><h1>{chapter===0?<>Tem muito de você<br/>para <em>descobrir.</em></>:chapter===1?<>Sua imagem fala.<br/><em>Você escolhe.</em></>:<>Entre no universo<br/><em>do Percepta.</em></>}</h1><p>{['Comunicação, estilo e identidade. Explore o que você transmite, do seu jeito.','Um gesto, um detalhe, uma intenção. Pequenos passos para experimentar.','O projeto, a pesquisa e as telas se revelam a seguir. Continue o movimento.'][chapter]}</p><a className="button button-mint" href="#universos" onClick={e=>{e.preventDefault();scrollToArchive()}}>Descobrir o Percepta <span>↗</span></a></motion.div><motion.div className="archive-portal" style={{scale:portalScale,opacity:portalOpacity}} aria-hidden="true"/><motion.div className="archive-plane" style={{scale:archiveScale,opacity:archiveOpacity,pointerEvents:archivePointer}} inert={!archiveReady} aria-hidden={!archiveReady}>{archive}</motion.div><motion.div className="discovery-bottom" style={{opacity:promptOpacity,pointerEvents:titlePointer}}><span>CONTINUE O ZOOM. ENTRE NA DESCOBERTA.</span><a href="#universos" onClick={e=>{e.preventDefault();scrollToArchive()}} aria-label="Ir para os arquivos do Percepta">Role para entrar <b>↓</b></a><span>16—24 / FEITO PARA SUA FASE</span></motion.div><div className="discovery-progress"><motion.i style={{width:indicator}}/></div></div></section>
}

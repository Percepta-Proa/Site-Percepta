import {useEffect,useState} from 'react';
import PerspectiveTunnelHero from './components/ui/perspective-tunnel-hero';
import ProjectArchive from './components/project-archive';
import Chameleon from './components/chameleon';
import Practice from './components/practice';
import {scrollToArchive} from './lib/navigation';

export default function App(){
 const [highlighted,setHighlighted]=useState<string|null>(null);
 useEffect(()=>{const frame=requestAnimationFrame(()=>{const id=location.hash.slice(1);if(id==='universos')scrollToArchive(false);else if(id)document.getElementById(id)?.scrollIntoView({behavior:'instant'})});return()=>cancelAnimationFrame(frame)},[]);
 const explore=(topic:string)=>setHighlighted(['Estilo','Presença','Comunicação','Intenção'].includes(topic)?'aplicativo':topic==='Evolução'?'pesquisa':topic==='Começos'?'privacidade':'projeto');
 return <>
 <a className="skip-link" href="#universos" onClick={e=>{e.preventDefault();scrollToArchive(false)}}>Pular para os arquivos</a>
 <header className="site-header"><a className="wordmark" href="#inicio" aria-label="Percepta início">Percepta<span>✦</span></a><nav aria-label="Navegação principal"><a href="#universos" onClick={e=>{e.preventDefault();scrollToArchive()}}>Arquivos</a><a href="#seu-jeito">Seu jeito</a><a href="#experimente">Experimente <span>↗</span></a></nav><a className="instagram-header" href="https://www.instagram.com/perceptaproject/" target="_blank" rel="noopener">@perceptaproject ↗</a></header>
 <main><PerspectiveTunnelHero onExplore={explore} archive={<ProjectArchive highlighted={highlighted}/>}/><Chameleon/><Practice/><section className="closing-section"><div className="closing-top"><span className="eyebrow">PERCEBA. EXPERIMENTE. ESCOLHA.</span><span>✦</span></div><h2>Sua imagem fala.<br/>Você escolhe<br/><em>o que ela diz.</em></h2><div className="closing-bottom"><a className="button button-navy" href="#experimente">Começar por aqui <span>↗</span></a><p>Com mais consciência,<br/>você se conecta com o que te faz único.</p></div></section></main>
 <footer><a href="#inicio" className="wordmark">Percepta</a><p>Perceba e transmita.</p><a href="https://www.instagram.com/perceptaproject/" target="_blank" rel="noopener">Acompanhe o projeto ↗</a><small>© {new Date().getFullYear()} Percepta</small></footer>
 </>
}

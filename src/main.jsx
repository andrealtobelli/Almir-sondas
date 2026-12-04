import React, {useState, useRef, useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {Droplets, Droplet, ArrowUpRight, ArrowRight, Menu, X, MessageCircle, MapPin, Waves, Wrench, Drill, Check, Phone} from 'lucide-react';
import {company, needs, getWhatsappUrl, whatsappUrl, phoneUrl, phoneDisplay} from './company';
import './style.css';
import FaqItem from './FaqItem';

const nav = [['Início','inicio'],['Sobre a Almir Sondas','sobre'],['Soluções para seu projeto','servicos'],['Como funciona o atendimento','como-funciona'],['Área de atendimento','atendimento'],['Perguntas frequentes','duvidas'],['Contato','contato']];
const headerNav = [['Sobre','sobre'],['Soluções','servicos'],['Contato','contato']];
function WhatsAppIcon({size=19}) {
 return <svg className="whatsapp-icon" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M20.52 3.48A11.87 11.87 0 0 0 12.05 0C5.47 0 .11 5.35.1 11.94c0 2.1.55 4.15 1.59 5.96L0 24l6.27-1.64a11.95 11.95 0 0 0 5.77 1.47h.01c6.58 0 11.94-5.35 11.95-11.94a11.86 11.86 0 0 0-3.48-8.41ZM12.05 21.8a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.72.97.99-3.63-.23-.37a9.85 9.85 0 0 1-1.51-5.24c0-5.47 4.45-9.92 9.93-9.92a9.86 9.86 0 0 1 7.01 2.91 9.84 9.84 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.96 9.85Zm5.45-7.42c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.39-1.47-.88-.78-1.48-1.75-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.48.71.3 1.27.48 1.7.62.71.22 1.36.19 1.87.11.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.34Z"/></svg>;
}
function NeedsCatalog({contact}) {
 const icons={drill:Drill,droplet:Droplet,waves:Waves,wrench:Wrench,check:Check};
 return <div className="needs-grid">{needs.filter(n=>n.visible).map((n,index)=>{
  const Icon=icons[n.icon]||Droplet;
  return <article className="need-card" data-reveal style={{'--delay':`${index%3*70}ms`}} key={n.id}><span className="need-icon"><Icon aria-hidden="true" size={26}/></span><h3>{n.title}</h3><p>{n.description}</p>{contact(n.button,'button need-button',false,n.message)}</article>;
 })}</div>;
}

// Content is visible by default; animate only while entering the viewport.
function useReveal() {
 useEffect(() => {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window) || media.matches) return;
  const animations = new Set();
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
   if (!entry.isIntersecting) return;
   if (typeof entry.target.animate === 'function') {
    const animation = entry.target.animate([
     {opacity: 0, transform: 'translateY(16px)'},
     {opacity: 1, transform: 'translateY(0)'}
    ], {duration: 500, delay: parseInt(entry.target.style.getPropertyValue('--delay')) || 0, easing: 'ease-out', fill: 'backwards'});
    animations.add(animation);
    animation.onfinish = () => animations.delete(animation);
   }
   observer.unobserve(entry.target);
  }), {threshold: .08});
  document.querySelectorAll('[data-reveal]').forEach(node => observer.observe(node));
  const stop = () => { if (media.matches) { animations.forEach(a => a.cancel()); observer.disconnect(); } };
  media.addEventListener('change', stop);
  return () => { observer.disconnect(); animations.forEach(a => a.cancel()); media.removeEventListener('change', stop); };
 }, []);
}

function Credibility() {
 const ref = useRef(null);
 const [progress, setProgress] = useState([1, 1, 1]);
 useEffect(() => {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window) || media.matches) return;
  let frame;
  const observer = new IntersectionObserver(entries => {
   if (!entries.some(entry => entry.isIntersecting)) return;
   observer.disconnect();
   const start = performance.now();
   const tick = now => {
    const elapsed = now - start;
    setProgress([0, 1, 2].map(index => {
     const fraction = Math.max(0, Math.min((elapsed - index * 180) / 1600, 1));
     return 1 - Math.pow(1 - fraction, 3);
    }));
    if (elapsed < 1960) frame = requestAnimationFrame(tick);
   };
   frame = requestAnimationFrame(tick);
  }, {threshold: .2});
  observer.observe(ref.current);
  const stop = () => { if (media.matches) { cancelAnimationFrame(frame); observer.disconnect(); setProgress([1, 1, 1]); } };
  media.addEventListener('change', stop);
  return () => { observer.disconnect(); cancelAnimationFrame(frame); media.removeEventListener('change', stop); };
 }, []);
 const stats = [[30, '+', ' anos', 'de experiência no mercado'], [4000, '+', '', 'poços perfurados'], [80, 'Até ', '%', 'de redução na conta de água']];
 return <section className="credibility" aria-label="Experiência e benefícios" ref={ref}>
  <div className="container credibility-panel"><div className="stats-grid">{stats.map(([value, prefix, suffix, label], index) => <div className="stat" data-reveal style={{'--delay': `${index * 180}ms`}} key={label}>
   <strong aria-label={`${prefix}${value.toLocaleString('pt-BR')}${suffix}`}><span aria-hidden="true">{prefix}{Math.round(value * progress[index]).toLocaleString('pt-BR')}{suffix}</span></strong><span>{label}</span>
  </div>)}</div><p className="economy-note">A economia varia conforme o consumo e as condições de cada instalação.</p></div>
 </section>;
}

function AreaOrbit() {
 const ref = useRef(null);
 const [active, setActive] = useState(false);
 useEffect(() => {
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), {threshold: .1});
  observer.observe(ref.current);
  return () => observer.disconnect();
 }, []);
 return <div ref={ref} className={`area-art${active ? ' is-orbiting' : ''}`} aria-hidden="true">
  <div className="area-sweep"/>
  <div className="ring r1"/><div className="ring r2"/><div className="ring r3"/>
  <div className="area-pulse"/>
  <span className="area-pin"><MapPin size={38}/></span>
  <i className="map-dot d1"/><i className="map-dot d2"/><i className="map-dot d3"/>
 </div>;
}

function App(){
 useEffect(() => {
  const section = document.getElementById('contato');
  if (!section || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(([entry]) => {
   section.classList.toggle('contact-in-view', entry.isIntersecting);
  }, {threshold: .12});
  observer.observe(section);
  return () => observer.disconnect();
 }, []);
 const [openFaq, setOpenFaq] = useState(null);
 useReveal();
 const menuButton = useRef(null);
 useEffect(() => {
  const close = event => { if (event.key === 'Escape') { setMenu(false); menuButton.current?.focus(); } };
  document.addEventListener('keydown', close);
  return () => document.removeEventListener('keydown', close);
 }, []);
 const [menu,setMenu]=useState(false); const [notice,setNotice]=useState(false); const closeRef=useRef(null); const lastFocus=useRef(null);
 useEffect(()=>{if(notice){lastFocus.current=document.activeElement;closeRef.current?.focus(); const close=e=>{if(e.key==='Escape')setNotice(false);if(e.key==='Tab'){e.preventDefault();closeRef.current?.focus();}};document.addEventListener('keydown',close);return()=>{document.removeEventListener('keydown',close);lastFocus.current?.focus();}}},[notice]);
 const contact=(label,cls='button',floating=false,message=company.message)=>{
  const url=getWhatsappUrl(message);
  const accessibleName='Conversar com a Almir Sondas pelo WhatsApp';
  return url?<a className={cls} href={url} target="_blank" rel="noopener noreferrer" aria-label={floating?accessibleName:`${accessibleName}: ${label}`}><WhatsAppIcon/>{!floating&&label}{!floating&&<ArrowUpRight size={17} aria-hidden="true"/>}</a>:<button className={cls} onClick={()=>setNotice(true)} aria-label={`${accessibleName}: número pendente de cadastro`}><WhatsAppIcon/>{!floating&&label}</button>;
 };
 return <><a href="#conteudo" className="skip">Pular para o conteúdo</a>
 <header><div className="container header-inner"><a href="#inicio" className="brand" aria-label="Almir Sondas, início"><img className="brand-logo" src="/logo-almir-sondas.png" alt="Almir Sondas — Poços semi-artesianos" width="1000" height="333"/></a><nav id="menu-principal" aria-label="Navegação principal" className={menu?'nav open':'nav'}>{(menu ? nav : headerNav).map(([label,id])=><a key={id} href={`#${id}`} onClick={()=>setMenu(false)}>{label}</a>)}</nav><div className="header-contact">{contact('Falar no WhatsApp','button small')}</div><button ref={menuButton} className="menu-toggle" aria-controls="menu-principal" aria-expanded={menu} aria-label={menu?'Fechar menu':'Abrir menu'} onClick={()=>setMenu(!menu)}>{menu?<X aria-hidden="true"/>:<Menu aria-hidden="true"/>}<span>{menu?'Fechar':'Menu'}</span></button></div></header>
 <main id="conteudo"><section id="inicio" className="hero"><div className="container hero-grid"><div className="hero-copy"><span className="eyebrow"><span className="dot"/> ÁGUA QUE CONECTA POSSIBILIDADES</span><h1>Soluções inteligentes para a <em>falta de água.</em></h1><p>Mais de 30 anos de experiência em perfuração e manutenção de poços semi-artesianos. Conte com a Almir Sondas para avaliar sua necessidade e encontrar uma solução para o seu abastecimento.</p><div className="contact-actions">{contact('Solicitar orçamento pelo WhatsApp','button whatsapp-primary')}<a href={phoneUrl} className="button call-button"><Phone size={22} aria-hidden="true"/>Ligar agora</a></div><div className="hero-phone"><span>Prefere ligar?</span> <a href={phoneUrl} className="visible-phone">{phoneDisplay}</a></div><div className="hero-note"><span><Check size={14}/></span> Atendimento próximo, desde o primeiro contato.</div></div><div className="hero-visual"><img src="/poco-artesiano.jpg" alt="Água saindo de uma tubulação azul em uma área ao ar livre" fetchPriority="high" width="1200" height="630"/><div className="image-shade"/><span className="photo-label"><span className="dot"/> UM NOVO OLHAR PARA A ÁGUA</span><div className="water-card"><span className="card-icon"><Waves/></span><div><strong>O seu projeto começa aqui.</strong><span>Vamos encontrar o próximo passo, juntos.</span></div><ArrowUpRight size={21}/></div><div className="orbit"/></div></div><div className="water-waves" aria-hidden="true"><svg viewBox="0 0 1440 120" preserveAspectRatio="none"><defs><path id="water-wave" d="M-1440 60 Q-1260 0 -1080 60 T-720 60 T-360 60 T0 60 T360 60 T720 60 T1080 60 T1440 60 T1800 60 T2160 60 T2520 60 T2880 60 V140 H-1440 Z"/></defs><use href="#water-wave" className="water-layer back"/><use href="#water-wave" className="water-layer middle"/><use href="#water-wave" className="water-layer front"/></svg></div></section>
 <Credibility/><div className="values-strip" data-reveal><div className="container values"><span><MessageCircle/>Uma conversa para entender</span><span><MapPin/>Um olhar para a sua necessidade</span><span><Droplets/>Cuidado em cada etapa</span></div></div>
 <section id="sobre" className="section"><div className="container about-grid" data-reveal><div className="section-label"><span className="mini-line"/> SOBRE A ALMIR SONDAS<h2>Antes de tudo, entender o que <em>você precisa.</em></h2></div><div className="about-text"><p className="lead"><strong>Água faz parte da vida. E o seu projeto merece uma conversa com atenção.</strong></p><p>Há mais de 30 anos, a Almir Sondas atua com soluções em poços semi-artesianos, unindo experiência e atenção às necessidades de cada cliente.</p><p>Nosso compromisso começa com um atendimento próximo: ouvir sua necessidade, entender o contexto e conversar com clareza sobre avaliação e orçamento.</p><a className="text-link" href="#como-funciona"><strong>Conheça o primeiro passo</strong> <ArrowRight size={18}/></a></div></div></section>
 <section id="servicos" className="section services"><div className="container"><div className="catalog-heading"><span className="eyebrow">CADA PROJETO COMEÇA COM UMA NECESSIDADE</span><h2>Soluções para seu projeto</h2><p>Quer perfurar um poço ou precisa de ajuda com o que já possui? Encontre abaixo a situação que melhor descreve sua necessidade e converse com a equipe da Almir Sondas.</p><p className="catalog-disclaimer">As situações abaixo orientam a conversa inicial. A disponibilidade de cada atendimento precisa ser confirmada com a equipe.</p></div><NeedsCatalog contact={contact}/></div></section>
 <section id="como-funciona" className="section steps-section"><div className="container"><div className="center-heading"><span className="eyebrow">SIMPLES, DESDE O INÍCIO</span><h2>Como funciona <em>o atendimento</em></h2></div><div className="steps">{[[MessageCircle,'01','Chame no WhatsApp','Inicie uma conversa com a nossa equipe. É por lá que começa o seu atendimento.'],[MapPin,'02','Conte o que você precisa','Informe sua cidade e explique sua necessidade. Se tiver, compartilhe fotos do local.'],[Droplets,'03','Receba orientação','Alinhe com a equipe as possibilidades de avaliação e as informações para o orçamento.']].map(([Icon,n,title,desc])=><article className="step" key={n} data-reveal><div className="step-top"><span className="step-icon"><Icon/></span><span className="step-number">{n}</span></div><h3>{title}</h3><p>{desc}</p></article>)}</div></div></section>
 <section id="atendimento" className="section area-section"><div className="container area-box" data-reveal><AreaOrbit/><div className="area-copy"><span className="eyebrow">ÁREA DE ATENDIMENTO</span><h2>Em qual região <em>você está?</em></h2>{company.regions.length?<p>{company.regions.join(' • ')}</p>:<p>Informe sua cidade e conte o que você precisa. Nossa equipe confirma a disponibilidade de atendimento na sua região.</p>}{contact('Consultar atendimento na minha região','button whatsapp-primary',false,'Olá! Vim pelo site da Almir Sondas e gostaria de consultar a disponibilidade de atendimento na minha região. Minha cidade é: ')}</div></div></section>
 <section id="duvidas" className="section"><div className="container faq-grid" data-reveal><div><span className="eyebrow">PERGUNTAS FREQUENTES</span><h2>Uma conversa clara <br/>começa com <br/><em>boas respostas.</em></h2><p className="faq-intro">Ficou com outra dúvida?<br/>Converse com a nossa equipe.</p></div><div className="faq-list">{[['Como solicitar um orçamento?','Entre em contato pelo WhatsApp e conte sobre o seu projeto. A equipe conversará com você para entender a demanda e informar o que é necessário para avaliação e orçamento.'],['Quais informações devo enviar no primeiro contato?','Informe seu nome, a cidade, a localização do imóvel e o que você precisa. Fotos do local e informações sobre o acesso também podem ajudar na conversa inicial.'],['Vocês atendem a minha região?','Envie a cidade e a localização do imóvel pelo WhatsApp. A disponibilidade de atendimento será confirmada pela equipe.'],['É possível saber o valor e o prazo antes da avaliação?','Valores, prazos e condições dependem das características do local e do escopo do projeto. Converse com a equipe para entender quais informações e avaliações são necessárias.'],['É possível garantir a vazão ou a qualidade da água?','Essas condições dependem de fatores específicos do local e precisam de avaliação técnica. O contato inicial não representa uma garantia de vazão ou de qualidade da água.']].map(([q,a])=><FaqItem key={q} question={q} open={openFaq === q} onToggle={() => setOpenFaq(current => current === q ? null : q)}><p>{a}</p></FaqItem>)}</div></div></section>
 <section id="contato" className="final-section" data-reveal><div className="container final-content"><span className="eyebrow">O PRIMEIRO PASSO É UMA CONVERSA</span><h2>Vamos resolver seu problema de falta de água?</h2><p>Fale com a Almir Sondas e descubra as possibilidades para melhorar seu abastecimento de água.</p><div className="contact-phone"><span>Ligue para nós</span><a href={phoneUrl}>{phoneDisplay}</a></div><div className="contact-actions final-actions">{contact('Buscar uma solução pelo WhatsApp','button whatsapp-primary')}<a className="button light" href={phoneUrl}><Phone size={22} aria-hidden="true"/>Ligar agora</a></div> {!whatsappUrl&&<span className="contact-pending">WhatsApp em configuração · número pendente de cadastro</span>}</div><div className="contact-atmosphere" aria-hidden="true"><i className="contact-glow glow-one"/><i className="contact-glow glow-two"/><div className="contact-rings"><i/><i/><i/></div><span className="contact-spark spark-one"/><span className="contact-spark spark-two"/><span className="contact-spark spark-three"/></div></section>
 </main><footer><div className="container footer-top"><a href="#inicio" className="brand"><img className="brand-logo" src="/logo-almir-sondas.png" alt="Almir Sondas — Poços semi-artesianos" width="1000" height="333" loading="lazy" decoding="async"/></a><div><span className="footer-label">CONTATO</span><a className="footer-phone" href={phoneUrl}><span>Ligue para nós</span><strong>{phoneDisplay}</strong></a></div><div><span className="footer-label">LOCALIZAÇÃO</span><p>{company.location||'Localização: aguardando confirmação'}</p></div><a href="#conteudo" className="back-top">Voltar ao início ↑</a></div><nav className="container sitemap" aria-label="Mapa do site"><h2>Mapa do site</h2><div>{nav.map(([label,id])=><a key={id} href={`#${id}`}>{label}</a>)}</div></nav><div className="container footer-bottom"><span>© {new Date().getFullYear()} {company.name}.</span><span>{company.businessInfo||'Experiência para o seu abastecimento.'}</span></div></footer>
 <nav className="mobile-contact-bar" aria-label="Contato rápido"><a className="button call-button" href={phoneUrl}><Phone size={24} aria-hidden="true"/>Ligar</a>{contact('WhatsApp','button mobile-whatsapp')}</nav>
 {notice&&<div className="modal-backdrop" onClick={()=>setNotice(false)}><div className="modal" role="dialog" aria-modal="true" aria-labelledby="notice-title" aria-describedby="notice-description" onClick={e=>e.stopPropagation()}><span className="large-icon"><MessageCircle size={30}/></span><h2 id="notice-title">WhatsApp em configuração</h2><p id="notice-description">O número da Almir Sondas ainda não foi cadastrado. O contato ficará disponível assim que a empresa confirmar essa informação.</p><button ref={closeRef} className="button" onClick={()=>setNotice(false)}>Entendi <Check size={18}/></button></div></div>}
 </>;
}
createRoot(document.getElementById('root')).render(<App/>);

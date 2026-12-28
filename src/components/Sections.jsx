import React from 'react';

const skillGroups = [
  { title: 'Front-end', description: 'Interfaces, navegação e experiências responsivas.', items: [
    { icon: 'html', title: 'HTML', detail: 'Estrutura e semântica' },
    { icon: 'css', title: 'CSS', detail: 'Layouts responsivos' },
    { icon: 'javascript', title: 'JavaScript', detail: 'Lógica e interatividade' },
    { icon: 'react', title: 'React', detail: 'Componentes, estado e rotas' },
  ] },
  { title: 'Back-end e automação', description: 'Integração de aplicações, serviços e dados.', items: [
    { mark: 'N', title: 'Node.js', detail: 'Serviços e APIs' },
    { icon: 'python', title: 'Python', detail: 'Automação e interfaces' },
  ] },
  { title: 'Dados e ferramentas', description: 'Organização do código e das informações.', items: [
    { icon: 'database', title: 'SQL', detail: 'Modelagem e consultas' },
    { mark: 'GIT', title: 'Git e GitHub', detail: 'Controle de versão' },
  ] },
];

const projects = [
  { name: 'CEPSEARCH', type: 'Integração de API', description: 'Consulta de endereços por CEP, consumindo dados da API ViaCEP e exibindo os resultados em uma aplicação React.', tags: ['JavaScript', 'React', 'ViaCEP'], url: 'https://github.com/andreyPRdev/cepsearch' },
  { name: 'MECRO', type: 'Fundamentos web', description: 'Exercício prático de lógica de programação, manipulação do DOM e desenvolvimento de interfaces com JavaScript.', tags: ['HTML', 'CSS', 'JavaScript'], url: 'https://github.com/andreyPRdev/ProjetoSA' },
  { name: 'ANDREYPERTÓRIOS', type: 'Aplicação web', description: 'Plataforma para apoiar a pesquisa de repertórios e referências para redações, utilizando inteligência artificial.', tags: ['JavaScript', 'React'], url: 'https://github.com/andreyPRdev/Andreypertorios' },
  { name: 'APIDEX', type: 'Consumo de API', description: 'Interface desenvolvida em React que consome a PokéAPI para apresentar informações e cards personalizados.', tags: ['React', 'JavaScript', 'PokéAPI'], url: 'https://github.com/Andrey-p-rodrigues/pokemon' },
];

// Seleção provisória: substituir quando Andrey definir os cases de Negócios.
const businessProjects = [
  { name: 'JR ESTÉTICA', type: 'Site institucional', description: 'Landing page para apresentar serviços de estética e organizar as informações em um único site.', tags: ['Landing page', 'Demonstração'], url: 'https://landing-jr-tau.vercel.app/' },
  { name: 'BAZAR SABRINA', type: 'Presença digital', description: 'Site de apresentação para um bazar, com uma experiência de navegação simples.', tags: ['Site', 'Demonstração'], url: 'https://bazar-sabrina.vercel.app/' },
  { name: 'VÉRT LOJA', type: 'Loja virtual', description: 'Projeto de e-commerce com catálogo de produtos e carrinho de compras.', tags: ['Catálogo', 'Demonstração'], url: 'https://vert-loja.vercel.app/' },
  { name: 'RECRIO', type: 'Aplicação educativa', description: 'Site educativo sobre meio ambiente desenvolvido como parte de um projeto escolar.', tags: ['Aplicação web', 'Projeto acadêmico'], url: 'https://recrio-tau.vercel.app/' },
];

const services = [
  { title: 'Sites profissionais', description: 'Uma página própria para apresentar seu negócio, seus serviços e seus canais de contato.', features: ['Landing pages e sites institucionais', 'Layout adaptado ao celular', 'Acesso direto aos canais de contato'] },
  { title: 'Cardápios digitais', description: 'Um cardápio organizado que facilita a escolha e o envio do pedido ao estabelecimento.', features: ['Categorias, preços e adicionais', 'Carrinho de pedidos', 'Pedido formatado para o WhatsApp'] },
  { title: 'Catálogos online', description: 'Seus produtos organizados em uma vitrine digital fácil de compartilhar.', features: ['Fotos, descrições e preços', 'Organização por categorias', 'Consulta e contato pelo celular'] },
  { title: 'Sistemas e automações', description: 'Pequenas soluções para organizar informações e reduzir tarefas repetitivas.', features: ['Formulários e organização de dados', 'Ferramentas web de escopo definido', 'Integrações simples, sob avaliação'] },
];

function TechIcon({ name }) {
  const common = { viewBox: '0 0 48 48', role: 'img', 'aria-hidden': true };
  if (name === 'javascript') return <svg {...common}><rect x="3" y="3" width="42" height="42" rx="5" fill="#F7DF1E" /><path fill="#252525" d="M25 35.5c.9 1.5 2 2.3 3.9 2.3 1.6 0 2.6-.8 2.6-1.9 0-1.3-1-1.8-2.8-2.6l-1-.4c-2.9-1.2-4.8-2.8-4.8-6.1 0-3 2.3-5.3 5.9-5.3 2.6 0 4.5.9 5.9 3.3l-3.2 2.1c-.7-1.2-1.4-1.7-2.6-1.7-1.1 0-1.8.7-1.8 1.6 0 1.1.7 1.6 2.4 2.3l1 .4c3.4 1.5 5.3 3 5.3 6.4 0 3.7-2.9 5.7-6.8 5.7-3.8 0-6.2-1.8-7.4-4.2zm-14.2.4c.6 1.1 1.2 2 2.6 2 1.3 0 2.1-.5 2.1-2.4V21.8h4.2v13.8c0 4.5-2.6 6.5-6.2 6.5-3.3 0-5.2-1.7-6.2-3.8z" /></svg>;
  if (name === 'html') return <svg {...common}><path fill="#E44D26" d="M7 3h34l-3.1 35.3L24 43 10.1 38.3z" /><path fill="#F16529" d="M24 6H11l2.5 29.5L24 39z" /><path fill="#EBEBEB" d="M34.5 13H16l.5 4.5h17.5l-1.3 14.1L24 34.3l-8.3-2.7-.5-5.2h4.6l.3 2.4 3.9 1.2 5.2-1.7.5-5.9H14.9l-1.2-13h21.2z" /><path fill="#fff" d="M24 13h10.5l-.5 4.5H24v-4.5zm0 9.4h8.1l-.8 9.2-7.3 2.7v-4.8l3.5-1.2.3-2.4H24z" /></svg>;
  if (name === 'css') return <svg {...common}><path fill="#1572B6" d="M7 3h34l-3.1 35.3L24 43 10.1 38.3z" /><path fill="#33A9DC" d="M24 6H11l2.5 29.5L24 39z" /><path fill="#EBEBEB" d="M34.5 13H16l.5 4.5h17.5l-.5 4.5H17l.4 4.5h11.6l-.4 4.1-4.6 1.5-4.5-1.5-.3-2.7h-4.5l.6 6.1 8.7 2.8 8.6-2.8z" /><path fill="#fff" d="M24 13h10.5l-.5 4.5H24v-4.5zm0 9h8.1l-.5 4.5H24V22z" /></svg>;
  if (name === 'react') return <svg {...common} fill="none" stroke="#61DAFB" strokeWidth="2"><circle cx="24" cy="24" r="3.5" fill="#61DAFB" stroke="none" /><ellipse cx="24" cy="24" rx="21" ry="8.5" /><ellipse cx="24" cy="24" rx="21" ry="8.5" transform="rotate(60 24 24)" /><ellipse cx="24" cy="24" rx="21" ry="8.5" transform="rotate(120 24 24)" /></svg>;
  if (name === 'python') return <svg {...common}><path fill="#3776AB" d="M23.7 4c-10 0-9.4 4.3-9.4 4.3v4.5h9.6v1.4H10.5S4 13.5 4 23.7s5.7 9.8 5.7 9.8h3.4v-4.8s-.2-5.7 5.6-5.7h9.6s5.4.1 5.4-5.2V9.2S34.5 4 23.7 4zm-5.3 3a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4z" /><path fill="#FFD43B" d="M24.3 44c10 0 9.4-4.3 9.4-4.3v-4.5h-9.6v-1.4h13.4s6.5.7 6.5-9.5-5.7-9.8-5.7-9.8h-3.4v4.8s.2 5.7-5.6 5.7h-9.6s-5.4-.1-5.4 5.2v8.6S13.5 44 24.3 44zm5.3-3a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4z" /></svg>;
  return <svg {...common} fill="none" stroke="#FFF9DE" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="24" cy="10" rx="17" ry="6" /><path d="M7 10v14c0 3.3 7.6 6 17 6s17-2.7 17-6V10M7 17c0 3.3 7.6 6 17 6s17-2.7 17-6M7 24v14c0 3.3 7.6 6 17 6s17-2.7 17-6V24" /></svg>;
}

function Section({ id, className, children, clone = false, ...props }) {
  return <section className={`s ${className}`} id={clone ? undefined : id} aria-hidden={clone || undefined} inert={clone || undefined} {...props}>{children}</section>;
}

function SectionLink({ index, id, onNavigate, children, className }) {
  return <a className={className} href={`#${id}`} onClick={(event) => { event.preventDefault(); onNavigate?.(index); }}>{children}</a>;
}

export function HeroSection({ mode, onNavigate, ...props }) {
  const business = mode === 'negocios';
  return <Section {...props} id="inicio" className={`hero ${business ? 'hero-business' : 'hero-career'}`}>
    <div className="hero-title">
      <h1>Port<br />f&oacute;lio</h1>
      <div className="hero-identity">
        <p className="nome">Andrey Pereira Rodrigues</p>
        <p className="cargo">{business ? 'Desenvolvimento de sites e soluções digitais' : 'Desenvolvedor Full Stack em formação'}</p>
      </div>
    </div>
    <div className="hero-aside">
      <p className="hero-eyebrow">{business ? 'PARA PEQUENOS NEGÓCIOS' : 'DESENVOLVIMENTO DE SISTEMAS'}</p>
      <p className="hero-statement">{business ? <>Seu negócio,<br />mais conectado.</> : <>Código que<br />resolve problemas.</>}</p>
      <p className="hero-description">{business
        ? 'Sites, cardápios e catálogos digitais pensados para apresentar o que você oferece e facilitar o contato com seus clientes.'
        : 'Estudante de Desenvolvimento de Sistemas no SENAI. Busco a primeira oportunidade formal em tecnologia, com foco em aplicações web e aprendizado contínuo.'}</p>
      <div className="hero-actions">
        <SectionLink index={business ? 2 : 3} id={business ? 'servicos' : 'projetos'} onNavigate={onNavigate}>{business ? 'Conhecer serviços' : 'Explorar projetos'} <span className="diagonal-arrow down" aria-hidden="true" /></SectionLink>
        {business ? <SectionLink index={4} id="contato" onNavigate={onNavigate}>Vamos conversar <span className="diagonal-arrow" aria-hidden="true" /></SectionLink>
          : <button type="button" onClick={() => window.print()}>Salvar currículo <span aria-hidden="true">↓</span></button>}
      </div>
      <div className="hero-location"><span>Palhoça, SC</span><span>{business ? 'Projetos web' : 'SENAI · Em formação'}</span></div>
    </div>
  </Section>;
}

export function AboutSection({ mode, onNavigate, ...props }) {
  const business = mode === 'negocios';
  return <Section {...props} id="sobre" className="sobre">
    <div className="about-heading">
      <h2>Quem<br />sou eu</h2>
      {business ? <div className="about-details">
        <h3>Como podemos trabalhar juntos</h3>
        <ol className="process-list">
          <li><strong>Entender</strong><span>Conversamos sobre o que você precisa.</span></li>
          <li><strong>Definir</strong><span>Alinhamos escopo, conteúdo e proposta.</span></li>
          <li><strong>Desenvolver</strong><span>Você acompanha e revisa a solução.</span></li>
        </ol>
      </div> : <div className="about-details">
        <h3>Formação e objetivo</h3>
        <dl className="education-list">
          <div><dt>Curso técnico</dt><dd>Desenvolvimento de Sistemas — SENAI</dd><dd className="detail-caption">Cursando · Palhoça, SC</dd></div>
          <div><dt>Objetivo profissional</dt><dd>Primeira oportunidade formal na área de tecnologia, com foco em desenvolvimento web.</dd></div>
        </dl>
      </div>}
    </div>
    <div className="linha">
      <div className="caixa">
        <span className="sobre-label">{business ? 'DESENVOLVIMENTO WEB' : 'PERFIL PROFISSIONAL'}</span>
        {business ? <>
          <p className="sobre-destaque">Tecnologia feita para necessidades reais.</p>
          <p>Sou Andrey, desenvolvedor web em formação no SENAI. Gosto de transformar ideias em interfaces funcionais, responsivas e fáceis de usar.</p>
          <p>Minha proposta é trabalhar com projetos de escopo bem definido, comunicação clara e soluções que façam sentido para a rotina de cada negócio.</p>
          <div className="sobre-tags" aria-label="Áreas de atuação">
            <span>Sites</span><span>Cardápios</span><span>Catálogos</span><span>Sistemas web</span>
          </div>
        </> : <>
          <p className="sobre-destaque">Dev em formação, com a prática como ponto de partida.</p>
          <p>Curso Desenvolvimento de Sistemas no SENAI e desenvolvo projetos do front-end ao back-end para aplicar o que aprendo.</p>
          <p>Tenho interesse em interfaces, integração de APIs, bancos de dados e no desenvolvimento de aplicações que transformam requisitos em soluções práticas.</p>
          <div className="sobre-tags" aria-label="Principais tecnologias">
            <span>React</span><span>JavaScript</span><span>Node.js</span><span>SQL</span>
          </div>
        </>}
      </div>
      <figure className="about-photo">
        <img className="foto" src="/andrey.jpg" alt="Foto de Andrey Pereira Rodrigues" />
        <figcaption>Andrey Pereira Rodrigues</figcaption>
      </figure>
    </div>
  </Section>;
}

function SectionHeading({ children, description }) {
  return <div className="section-heading"><h2>{children}</h2><p>{description}</p></div>;
}

export function TechnologiesSection({ mode, onNavigate, ...props }) {
  const business = mode === 'negocios';
  if (business) return <Section {...props} id="servicos" className="tec servicos">
    <SectionHeading description="Do primeiro site a uma ferramenta para organizar a rotina. O escopo é definido de acordo com o que seu negócio realmente precisa.">O que eu<br />ofereço</SectionHeading>
    <div className="grade services-grid">{services.map((service) => (
      <article className="service-card" key={service.title}>
        <div><h3>{service.title}</h3><p>{service.description}</p></div>
        <ul>{service.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
      </article>
    ))}</div>
    <SectionLink className="section-action" index={4} id="contato" onNavigate={onNavigate}>Conversar sobre uma solução <span className="diagonal-arrow" aria-hidden="true" /></SectionLink>
  </Section>;
  return <Section {...props} id="tecnologias" className="tec">
    <SectionHeading description="Ferramentas que utilizo em estudos e projetos, organizadas por área de atuação.">O que eu<br />utilizo</SectionHeading>
    <div className="grade skill-grid">{skillGroups.map((group) => (
      <article className="skill-group" key={group.title}>
        <div className="skill-group-head"><h3>{group.title}</h3><p>{group.description}</p></div>
        <ul className="skill-list">{group.items.map((item) => <li className="skill-item" key={item.title}>
          {item.icon ? <TechIcon name={item.icon} /> : <span className="skill-mark" aria-hidden="true">{item.mark}</span>}
          <div><strong>{item.title}</strong><span>{item.detail}</span></div>
        </li>)}</ul>
      </article>
    ))}</div>
  </Section>;
}

function ProjectCard({ project, business }) {
  return <a className="card project-card" href={project.url} target="_blank" rel="noreferrer">
    <div className="project-card-top">
      <span className="project-kind">{project.type}</span>
      <span className="project-arrow" aria-hidden="true"><span className="diagonal-arrow" /></span>
    </div>
    <div className="project-main"><h3>{project.name}</h3><p>{project.description}</p></div>
    <div className="project-card-bottom">
      <span className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</span>
      <span className="project-link">{business ? 'Ver projeto' : 'Ver código'}</span>
    </div>
  </a>;
}

export function ProjectsSection({ mode, onNavigate, ...props }) {
  const business = mode === 'negocios';
  return <Section {...props} id="projetos" className="proj">
    <SectionHeading description={business ? 'Uma seleção de demonstrações e estudos que mostram diferentes possibilidades de desenvolvimento web.' : 'Projetos que mostram a aplicação prática de conceitos de programação, interfaces e integração de APIs.'}>Projetos</SectionHeading>
    <div className="grade project-grid">{(business ? businessProjects : projects).map((project) => <ProjectCard key={project.name} project={project} business={business} />)}</div>
  </Section>;
}

function ContactIcon({ type }) {
  const common = { viewBox: '0 0 24 24', 'aria-hidden': true, focusable: 'false' };
  if (type === 'whatsapp') return <svg {...common}><path d="M20.5 3.5A11.8 11.8 0 0 0 2 17.7L.5 23.5l6-1.6A11.8 11.8 0 1 0 20.5 3.5ZM12 21a9 9 0 0 1-4.6-1.3l-.4-.2-3.4.9.9-3.3-.2-.4A9 9 0 1 1 12 21Zm5-6.7c-.3-.1-1.6-.8-1.9-.9-.2-.1-.4-.1-.6.2l-.9 1.1c-.2.2-.3.2-.6.1a7.4 7.4 0 0 1-2.2-1.4 8.2 8.2 0 0 1-1.5-1.9c-.2-.3 0-.4.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.1c-.2-.6-.5-.5-.6-.5h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.3 3.9.6.3 1.1.4 1.5.5.6.2 1.2.1 1.6.1.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.1.2-1.3-.1-.1-.3-.2-.6-.3Z" /></svg>;
  if (type === 'email') return <svg {...common}><path d="M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2v.4l9 5.8 9-5.8V7H3Zm18 10V9.8l-8.5 5.5a1 1 0 0 1-1.1 0L3 9.8V17h18Z" /></svg>;
  if (type === 'github') return <svg {...common}><path d="M12 .8a11.2 11.2 0 0 0-3.5 21.8c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.4-5.5-6a4.7 4.7 0 0 1 1.2-3.2c-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0C17.5 4 18.5 4.3 18.5 4.3c.6 1.7.2 2.9.1 3.2a4.7 4.7 0 0 1 1.2 3.2c0 4.6-2.8 5.7-5.5 6 .4.3.8 1 .8 2.2V22c0 .3.2.7.8.6A11.2 11.2 0 0 0 12 .8Z" /></svg>;
  return <svg {...common}><path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9h3v10ZM6.5 7.7A1.7 1.7 0 1 1 6.5 4.3a1.7 1.7 0 0 1 0 3.4ZM19 19h-3v-4.9c0-1.2 0-2.7-1.7-2.7s-2 1.3-2 2.6V19H9.5V9h2.9v1.4h.1a3.2 3.2 0 0 1 2.9-1.6c3.1 0 3.6 2 3.6 4.6V19Z" /></svg>;
}

const contactLinks = [
  { label: 'WhatsApp', icon: 'whatsapp', href: 'https://wa.me/5548984430593' },
  { label: 'E-mail', icon: 'email', href: 'mailto:andreypereira3462@gmail.com' },
  { label: 'GitHub', icon: 'github', href: 'https://github.com/andreyPRdev' },
  { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/andrey-pereira-rodrigues/' },
];

function ContactLink({ link, href, children }) {
  const destination = href || link.href;
  return <a href={destination} target={destination.startsWith('mailto:') ? undefined : '_blank'} rel={destination.startsWith('mailto:') ? undefined : 'noreferrer'}>
    <ContactIcon type={link.icon} />{children || link.label}
  </a>;
}

function ProjectInquiry() {
  const [service, setService] = React.useState('');
  const [detail, setDetail] = React.useState('');
  const id = React.useId();
  const message = ['Olá, Andrey! Gostaria de conversar sobre um projeto.', service && `Tipo: ${service}`, detail.trim() && `Detalhes: ${detail.trim()}`].filter(Boolean).join('\n');
  const whatsapp = contactLinks.find((link) => link.icon === 'whatsapp');
  const email = contactLinks.find((link) => link.icon === 'email');
  return <div className="inquiry-panel">
    <h3>Me conte sobre o seu projeto</h3>
    <label htmlFor={`${id}-service`}>O que você precisa?</label>
    <select id={`${id}-service`} value={service} onChange={(event) => setService(event.target.value)}>
      <option value="">Selecione uma opção</option>
      {services.map((item) => <option key={item.title}>{item.title}</option>)}
      <option>Outro projeto / ainda não sei</option>
    </select>
    <label htmlFor={`${id}-detail`}>Detalhes <span>(opcional)</span></label>
    <textarea id={`${id}-detail`} rows={3} value={detail} onChange={(event) => setDetail(event.target.value)} placeholder="Conte um pouco sobre sua ideia..." maxLength={600} />
    <div className="links inquiry-links">
      <ContactLink link={whatsapp} href={`${whatsapp.href}?text=${encodeURIComponent(message)}`}>Abrir WhatsApp</ContactLink>
      <ContactLink link={email} href={`${email.href}?subject=${encodeURIComponent('Consulta de projeto')}&body=${encodeURIComponent(message)}`}>Enviar por e-mail</ContactLink>
    </div>
    <p className="inquiry-note">A mensagem fica pronta para você revisar e enviar pelo canal escolhido.</p>
  </div>;
}

export function ContactSection({ mode, onNavigate, ...props }) {
  const business = mode === 'negocios';
  return <Section {...props} id="contato" className="cont">
    <div className="contact-layout">
      <div className="contact-heading"><h2>Vamos<br />conversar</h2><p className="contact-intro">{business
        ? 'Tem uma ideia para seu negócio? Vamos entender o que você precisa e avaliar a melhor forma de transformar isso em um projeto.'
        : 'Estou em busca de oportunidades para aprender, colaborar e evoluir como desenvolvedor. Conheça meu código ou entre em contato.'}</p></div>
      {business ? <ProjectInquiry /> : <div className="career-contact">
        <h3>Entre em contato</h3>
        <div className="links career-links">{[contactLinks[1], contactLinks[3], contactLinks[2], contactLinks[0]].map((link) => <ContactLink key={link.label} link={link} />)}</div>
        <div className="contact-resume"><h3>Resumo profissional</h3><p>Versão compacta do meu perfil, formação, tecnologias e projetos, pronta para impressão.</p><button type="button" onClick={() => window.print()}>Salvar currículo em PDF <span aria-hidden="true">↓</span></button></div>
      </div>}
    </div>
    <small>&copy; 2026 Andrey Pereira Rodrigues</small>
  </Section>;
}

// Versão limpa para impressão; não acrescenta experiências ou qualificações.
export function CareerResume() {
  return <article className="resume-print">
    <header><h1>Andrey Pereira Rodrigues</h1><p>Desenvolvedor Full Stack em formação · Palhoça, SC</p>
      <p>{contactLinks[1].href.replace('mailto:', '')} · <a href={contactLinks[2].href}>github.com/andreyPRdev</a></p><p><a href={contactLinks[3].href}>linkedin.com/in/andrey-pereira-rodrigues</a></p>
    </header>
    <section><h2>Objetivo profissional</h2><p>Primeira oportunidade formal na área de tecnologia, com foco em desenvolvimento web e aprendizado contínuo.</p></section>
    <section><h2>Formação</h2><p><strong>Curso técnico em Desenvolvimento de Sistemas</strong><br />SENAI Palhoça — cursando</p></section>
    <section><h2>Tecnologias</h2>{skillGroups.map((group) => <p key={group.title}><strong>{group.title}:</strong> {group.items.map((item) => item.title).join(', ')}.</p>)}</section>
    <section><h2>Projetos</h2>{projects.map((project) => <div className="resume-project" key={project.name}><p><strong>{project.name} — </strong>{project.description}</p><p>{project.tags.join(' · ')} | <a href={project.url}>Repositório</a></p></div>)}</section>
  </article>;
}

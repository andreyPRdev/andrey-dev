import React, { useId, useState } from 'react';
import { TechnologyIcon, ContactIcon } from './Icons.jsx';

export const skillGroups = [
  { title: 'Front-end', items: [['HTML', 'html'], ['CSS', 'css'], ['JavaScript', 'javascript'], ['React', 'react']] },
  { title: 'Back-end e automação', items: [['Node.js', 'node'], ['Python', 'python']] },
  { title: 'Dados e ferramentas', items: [['SQL', 'database'], ['Git', 'git'], ['GitHub', 'github']] },
];

const interests = ['Desenvolvimento de Software', 'Qualidade de Software (QA)', 'Análise de Sistemas', 'Banco de Dados'];

export const careerProjects = [
  { name: 'RECRIO', type: 'Projeto acadêmico em equipe', description: 'Educação ambiental com site educativo, maquete monitorada por Arduino e painel em Python.', tags: ['Arduino', 'Python', 'Web'], url: 'https://recrio-tau.vercel.app/', kind: 'site' },
  { name: 'ANDREYPERTÓRIOS', type: 'Aplicação web', description: 'Plataforma de pesquisa de referências para redações com apoio de inteligência artificial.', tags: ['JavaScript', 'React'], url: 'https://github.com/andreyPRdev/Andreypertorios' },
  { name: 'CEPSEARCH', type: 'Integração de API', description: 'Consulta de endereços por CEP com integração da API ViaCEP em React.', tags: ['JavaScript', 'React', 'ViaCEP'], url: 'https://github.com/andreyPRdev/cepsearch' },
  { name: 'APIDEX', type: 'Consumo de API', description: 'Interface React que consulta a PokéAPI e apresenta informações em cards personalizados.', tags: ['React', 'JavaScript', 'PokéAPI'], url: 'https://github.com/Andrey-p-rodrigues/pokemon' },
  { name: 'MECRO', type: 'Fundamentos web', description: 'Exercício de lógica, manipulação do DOM e desenvolvimento de interfaces em JavaScript.', tags: ['HTML', 'CSS', 'JavaScript'], url: 'https://github.com/andreyPRdev/ProjetoSA' },
];

// Seleção provisória. Confirmar os cases definitivos com Andrey antes do merge/publicação.
const businessProjects = [
  { name: 'JR ESTÉTICA', type: 'Site institucional', description: 'Landing page para apresentar serviços de estética e organizar as informações em um único site.', status: 'Demonstração', details: ['Apresentação de serviços', 'Landing page', 'Presença digital'], url: 'https://landing-jr-tau.vercel.app/' },
  { name: 'BAZAR SABRINA', type: 'Presença digital', description: 'Site de apresentação para um bazar, com uma experiência de navegação simples.', status: 'Demonstração', details: ['Apresentação do bazar', 'Vitrine de informações', 'Navegação simples'], url: 'https://bazar-sabrina.vercel.app/' },
  { name: 'VÉRT LOJA', type: 'Loja virtual', description: 'Projeto de e-commerce com catálogo de produtos e carrinho de compras.', status: 'Demonstração', details: ['Catálogo de produtos', 'Carrinho de compras', 'Integração de checkout'], url: 'https://vert-loja.vercel.app/' },
  { name: 'RECRIO', type: 'Aplicação educativa', description: 'Site educativo sobre meio ambiente desenvolvido como parte de um projeto escolar.', status: 'Projeto acadêmico', details: ['Educação ambiental', 'Conteúdo interativo', 'Quiz educativo'], url: 'https://recrio-tau.vercel.app/' },
];

const services = [
  { title: 'Sites e landing pages', description: 'Sites institucionais, campanhas e captação de contatos.', inquiry: 'Site ou landing page' },
  { title: 'Portfólios profissionais', description: 'Portfólios, currículos online e apresentação de trabalhos.', inquiry: 'Portfólio profissional' },
  { title: 'Cardápios digitais', description: 'Produtos, adicionais, carrinho e pedidos pelo WhatsApp.', inquiry: 'Cardápio digital' },
  { title: 'Catálogos e lojas virtuais', description: 'Vitrines de produtos, carrinhos e checkout integrado.', inquiry: 'Catálogo ou loja virtual' },
  { title: 'Sistemas e painéis', description: 'Cadastros, controles internos e visualização de dados.', inquiry: 'Sistema ou painel' },
  { title: 'Automações e integrações', description: 'Integrações com APIs e automação de tarefas repetitivas.', inquiry: 'Automação ou integração' },
];

const contact = {
  whatsapp: 'https://wa.me/5548984430593',
  email: 'mailto:andreypereira3462@gmail.com',
  github: 'https://github.com/andreyPRdev',
  linkedin: 'https://www.linkedin.com/in/andrey-pereira-rodrigues/',
};

function Section({ id, className, children, clone = false, ...props }) {
  return <section className={`s ${className}`} id={clone ? undefined : id} aria-hidden={clone || undefined} inert={clone || undefined} {...props}>{children}</section>;
}

function SectionLink({ index, id, onNavigate, children, className }) {
  return <a className={className} href={`#${id}`} onClick={(event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate?.(index);
  }}>{children}</a>;
}

export function HeroSection({ mode, onNavigate, ...props }) {
  const business = mode === 'negocios';
  return <Section {...props} id="inicio" className={`hero hero-centered ${business ? 'hero-business' : 'hero-career'}`}>
    <div key={mode} className="hero-title">
      <p className="hero-kicker">{business ? 'Andrey Pereira Rodrigues' : 'Portfólio digital'}</p>
      <h1 className="hero-display">{business ? 'Portfólio' : <><span>Andrey</span><span>Pereira.</span></>}</h1>
      <p className="cargo">{business ? 'Desenvolvimento de sites e soluções digitais' : 'Desenvolvedor Full Stack em formação'}</p>
      <div className="hero-actions cover-actions">
        <SectionLink className="cover-primary" index={business ? 2 : 3} id={business ? 'servicos' : 'projetos'} onNavigate={onNavigate}>{business ? 'Conhecer serviços' : 'Ver projetos'}</SectionLink>
        {business ? <><SectionLink className="cover-secondary" index={3} id="projetos" onNavigate={onNavigate}>Ver projetos</SectionLink><SectionLink className="cover-secondary" index={4} id="contato" onNavigate={onNavigate}>Contato</SectionLink></>
          : <button className="cover-secondary" type="button" onClick={() => window.print()}>Salvar currículo</button>}
      </div>
    </div>
    <div className="hero-footer"><p className="hero-place">Palhoça, SC — Brasil</p></div>
  </Section>;
}

export function AboutSection({ mode, onNavigate, ...props }) {
  const business = mode === 'negocios';
  return <Section {...props} id="sobre" className="sobre about-refined">
    <div className="about-section-title"><h2>Quem sou eu</h2></div>
    <div className="about-composition">
      <figure className="about-portrait">
        <img className="foto" src="/andrey.jpg" alt="Foto de Andrey Pereira Rodrigues" />
        <figcaption><strong>Andrey Pereira Rodrigues</strong><span>Palhoça, SC</span></figcaption>
      </figure>
      <div className="about-profile" key={mode}>
        <p className="about-intro">{business ? 'Desenvolvedor web independente' : 'Desenvolvedor de software em formação'}</p>
        <div className="about-copy">
          <p className="about-text">{business ? 'Minha experiência inclui sites de apresentação, portfólios e projetos de catálogo com carrinho. Também já implementei layouts a partir do Figma e entreguei um site profissional.' : 'Curso Desenvolvimento de Sistemas no SENAI. Minha experiência vem de projetos acadêmicos, aplicações próprias e da entrega de um portfólio profissional.'}</p>
          <p className="about-text">{business ? 'Quero levar essa experiência a pequenos negócios, tornando seus produtos, serviços e canais de atendimento mais acessíveis.' : 'Já trabalhei com construção de interfaces, lógica de programação, integração de APIs e bancos de dados. Busco minha primeira oportunidade formal em tecnologia.'}</p>
        </div>
        {business ? <div className="about-information">
          <h3>Como eu trabalho</h3>
          <ol className="about-process">
            <li><strong>Entender</strong><span>Entendo a rotina do seu comércio e o que você precisa melhorar.</span></li>
            <li><strong>Planejar</strong><span>Combinamos funcionalidades, conteúdo, prazo e valor.</span></li>
            <li><strong>Criar e revisar</strong><span>Desenvolvo a solução e você revisa o resultado antes da entrega.</span></li>
          </ol>
        </div> : <div className="about-information">
          <dl className="about-facts">
            <div><dt>Formação</dt><dd>Técnico em Desenvolvimento de Sistemas</dd><dd className="about-muted">SENAI Palhoça · Cursando</dd></div>
            <div><dt>Áreas de interesse</dt><dd><ul className="about-interest-list">{interests.map(item => <li key={item}>{item}</li>)}</ul></dd></div>
          </dl>
        </div>}
      </div>
    </div>
  </Section>;
}

export function TechnologiesSection({ mode, onNavigate, ...props }) {
  const business = mode === 'negocios';
  return <Section {...props} id={business ? 'servicos' : 'tecnologias'} className={`tec work-open ${business ? 'servicos' : 'career-skills'}`}>
    <div className="work-open-heading"><h2>{business ? 'Serviços' : 'Tecnologias'}</h2></div>
    {business ? <>
      <div className="service-directory">{services.map(({ title, description }) => <article className="service-entry" key={title}><h3>{title}</h3><p>{description}</p></article>)}</div>
      <div className="service-footer"><p>Tem algo diferente em mente? Podemos avaliar a ideia e definir o escopo juntos.</p><SectionLink className="service-cta" index={4} id="contato" onNavigate={onNavigate}>Conversar sobre meu projeto</SectionLink></div>
    </> : <div className="tech-index">{skillGroups.map(group => <article className="tech-category" key={group.title}>
      <h3>{group.title}</h3>
      <ul>{group.items.map(([title, icon]) => <li className="tech-name" key={title}><span className="tech-symbol"><TechnologyIcon name={icon} /></span><strong>{title}</strong></li>)}</ul>
    </article>)}</div>}
  </Section>;
}

function BusinessShowcase() {
  const [selected, setSelected] = useState(0);
  const project = businessProjects[selected];
  return <div className="project-showcase">
    <div className="project-selector" role="group" aria-label="Selecionar projeto">
      {businessProjects.map((item, index) => <button key={item.name} type="button" className={`project-choice${selected === index ? ' is-selected' : ''}`} aria-pressed={selected === index} onClick={() => setSelected(index)}>
        <span><strong>{item.name}</strong><small>{item.type}</small></span>
      </button>)}
    </div>
    <article className="project-feature" key={project.name} aria-live="polite">
      <span className="project-feature-kind"><span>{project.type}</span><span>{project.status}</span></span>
      <div className="project-feature-copy"><h3>{project.name}</h3><p>{project.description}</p><ul className="project-feature-details">{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul></div>
      <a className="project-visit" href={project.url} target="_blank" rel="noreferrer">Ver projeto</a>
    </article>
  </div>;
}

export function ProjectsSection({ mode, onNavigate, ...props }) {
  const business = mode === 'negocios';
  return <Section {...props} id="projetos" className={`proj projects-refined ${business ? 'projects-business' : 'projects-career'}`}>
    <div className="projects-heading"><h2>Projetos</h2></div>
    {business ? <BusinessShowcase /> : <div className="project-directory">{careerProjects.map(project => <article className="project-row" key={project.name}>
      <div className="project-identity"><h3>{project.name}</h3><span>{project.type}</span></div>
      <div className="project-summary"><p>{project.description}</p><div className="project-stack">{project.tags.join(' · ')}</div></div>
      <a className="project-code" href={project.url} target="_blank" rel="noreferrer" aria-label={`${project.kind === 'site' ? 'Ver projeto de ' : 'Ver código de '}${project.name}`}>
        {project.kind === 'site' ? 'Ver projeto' : <><ContactIcon type="github" />Ver código</>}
      </a>
    </article>)}</div>}
  </Section>;
}

function ProjectInquiry() {
  const [service, setService] = useState('');
  const [detail, setDetail] = useState('');
  const id = useId();
  const options = [...services.map(item => item.inquiry), 'Outro projeto'];
  const message = ['Olá, Andrey! Gostaria de conversar sobre um projeto.', service && `Tipo: ${service}`, detail.trim() && `Detalhes: ${detail.trim()}`].filter(Boolean).join('\n');
  return <div className="contact-brief">
    <div className="brief-choice-field">
      <div className="brief-label" id={`${id}-kind`}>Qual solução você procura?</div>
      <div className="brief-options" role="group" aria-labelledby={`${id}-kind`}>{options.map(option => <button key={option} type="button" className={`brief-option${service === option ? ' selected' : ''}`} aria-pressed={service === option} onClick={() => setService(service === option ? '' : option)}>{option}</button>)}</div>
    </div>
    <div className="brief-message-field">
      <label className="brief-label" htmlFor={`${id}-detail`}>Conte um pouco sobre sua ideia <span>(opcional)</span></label>
      <textarea id={`${id}-detail`} rows={2} value={detail} onChange={event => setDetail(event.target.value)} maxLength={600} placeholder="O que você gostaria de desenvolver?" />
    </div>
    <div className="brief-actions">
      <a className="contact-primary" href={`${contact.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer"><ContactIcon type="whatsapp" />Conversar pelo WhatsApp</a>
      <a className="contact-secondary" href={`${contact.email}?subject=${encodeURIComponent('Consulta de projeto')}&body=${encodeURIComponent(message)}`}><ContactIcon type="email" />Enviar por e-mail</a>
    </div>
    <p className="brief-note">A mensagem será preparada para você revisar e enviar no canal escolhido.</p>
  </div>;
}

export function ContactSection({ mode, onNavigate, ...props }) {
  const business = mode === 'negocios';
  return <Section {...props} id="contato" className={`cont contact-finale ${business ? 'contact-business' : 'contact-career'}`}>
    <div className="finale-heading">
      <h2>{business ? 'Tem um projeto?' : 'Vamos conversar'}</h2>
      <p>{business ? 'Conte o que você tem em mente e vamos definir o melhor caminho para desenvolver sua ideia.' : 'Busco minha primeira oportunidade formal em tecnologia. Se meu perfil fizer sentido para sua equipe, entre em contato.'}</p>
    </div>
    {business ? <ProjectInquiry /> : <div className="career-finale">
      <div className="career-main-actions">
        <a className="contact-primary" href={contact.email}><ContactIcon type="email" />Entrar em contato</a>
        <button className="contact-secondary" type="button" onClick={() => window.print()}>Salvar currículo em PDF</button>
      </div>
      <div className="career-network">{[['linkedin', 'LinkedIn'], ['github', 'GitHub'], ['whatsapp', 'WhatsApp']].map(([type, label]) => <a href={contact[type]} key={type} target="_blank" rel="noreferrer"><ContactIcon type={type} />{label}</a>)}</div>
    </div>}
    <footer className="finale-footer"><small>© 2026 Andrey Pereira Rodrigues</small><SectionLink index={0} id="inicio" onNavigate={onNavigate} className="finale-home">Voltar ao início</SectionLink></footer>
  </Section>;
}

export function CareerResume() {
  return <article className="resume-print">
    <header>
      <h1>Andrey Pereira Rodrigues</h1><p>Desenvolvedor de software em formação · Palhoça, SC</p>
      <p><a href={contact.email}>{contact.email.replace('mailto:', '')}</a> · <a href={contact.github}>github.com/andreyPRdev</a></p>
      <p><a href={contact.linkedin}>linkedin.com/in/andrey-pereira-rodrigues</a></p>
    </header>
    <section><h2>Objetivo profissional</h2><p>Primeira oportunidade formal em tecnologia. Interesses: {interests.join(', ')}.</p></section>
    <section><h2>Formação</h2><p><strong>Curso técnico em Desenvolvimento de Sistemas</strong><br />SENAI Palhoça — cursando</p></section>
    <section><h2>Tecnologias</h2>{skillGroups.map(group => <p key={group.title}><strong>{group.title}:</strong> {group.items.map(([title]) => title).join(', ')}.</p>)}</section>
    <section><h2>Projetos</h2>{careerProjects.map(project => <div className="resume-project" key={project.name}><p><strong>{project.name} — </strong>{project.description}</p><p>{project.tags.join(' · ')} | <a href={project.url}>{project.kind === 'site' ? 'Ver projeto' : 'Repositório'}</a></p></div>)}</section>
  </article>;
}

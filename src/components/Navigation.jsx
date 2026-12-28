import React from 'react';

const modes = [
  ['carreira', 'Carreira'],
  ['negocios', 'Negócios'],
];

export function modeHref(mode) {
  // The hash also allows the standalone HTML preview to switch modes locally.
  return window.location.protocol === 'file:'
    ? `#modo-${mode}`
    : `/${mode}`;
}

function sectionLinks(mode) {
  const business = mode === 'negocios';
  return [
    ['inicio', 'Início'],
    ['sobre', 'Sobre'],
    [business ? 'servicos' : 'tecnologias', business ? 'Serviços' : 'Tecnologias'],
    ['projetos', 'Projetos'],
    ['contato', 'Contato'],
  ];
}

export function Navigation({ active, onNavigate, mode, onModeChange }) {
  const links = sectionLinks(mode);
  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Menu principal">
        {links.map(([id, label], index) => (
          <a key={id} href={`#${id}`} className={active === index ? 'active' : ''}
            aria-current={active === index ? 'location' : undefined}
            onClick={(event) => { event.preventDefault(); onNavigate(index); }}>
            {label}
          </a>
        ))}
      </nav>
      <nav className="mode-switch" aria-label="Versão do portfólio">
        {modes.map(([id, label]) => (
          <a key={id} href={modeHref(id)} aria-current={mode === id ? 'page' : undefined}
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              onModeChange(id);
            }}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

export function SectionDots({ active, onNavigate, mode }) {
  return <div className="dots" aria-label="Navegação por seção">
    {sectionLinks(mode).map(([id, label], index) => <button key={id} type="button" className={active === index ? 'on' : ''} title={label} aria-label={`Ir para ${label}`} aria-current={active === index ? 'true' : undefined} onClick={() => onNavigate(index)} />)}
  </div>;
}

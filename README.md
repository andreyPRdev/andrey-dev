# Andrey — Portfólio

Portfólio pessoal em React e Vite com dois modos de navegação: Carreira e Negócios. A identidade visual, e as transições direcionais são compartilhadas entre os modos. No desktop, a navegação continua circular; em telas touch, a rolagem é nativa e o retorno ao início é feito pelo menu ou rodapé.

## Desenvolvimento

```bash
npm ci
npm run dev
npm run build
npm run preview
```

- `/carreira`: apresentação profissional, tecnologias, projetos e currículo.
- `/negocios`: serviços, trabalhos e contato.
- `src/components/Sections.jsx`: conteúdo dos dois modos e currículo para impressão.
- `src/components/Icons.jsx`: ícones de tecnologias.
- `src/scrollTransitions.js`: transições direcionais de navegação, sempre ativas, sem controle adicional na interface.
- `src/mobileTransitions.js`: transições leves no conteúdo em telas touch, sem fixação de seções.
- `src/styles.css`: estilos compartilhados, responsividade e impressão.

Os projetos comerciais podem ser revisados posteriormente. As fontes locais e os ícones mantêm as respectivas licenças no repositório.

A branch de revisão possui deploy automático desativado em `vercel.json`.

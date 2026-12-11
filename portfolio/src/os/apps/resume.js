// Résumé: a simple placeholder in the About Me style.
// Shows the comment from content.js (resume.comment). When you set resume.pdf
// (a file in /public, e.g. '/Ismail-Khan-Resume.pdf') an "Open résumé" button appears.
import { profile, resume } from '../../content.js';
import { esc } from '../ui.js';
import './about.css';
import './resume.css';

export function mount({ top, bottom, ui }) {
  top.classList.add('k-skin-home', 'ab');
  bottom.classList.add('k-skin-home', 'ab');

  top.innerHTML = `
    <div class="k-layer k-over k-bg-pinstripe d3" style="--z:-10"></div>
    <div class="ab-card d3" style="--z:-2">
      <div class="ab-floor"></div>
      <p class="ab-label">Document:</p>
      <div class="ab-role ab-role-0"><span class="ab-badge">📄</span><span>Résumé</span></div>
      <div class="ab-shadow"></div>
      <p class="ab-name">${esc(profile.name)}</p>
      <p class="ab-code">${resume.pdf ? 'Ready to open' : 'Coming soon'}</p>
    </div>`;
  ui.status(top);

  bottom.innerHTML = `
    <div class="k-layer k-bg-spotlight"></div>
    <div class="ab-tabs"><span class="ab-tab is-on" style="left:0;width:320px">Résumé</span></div>
    <div class="ab-bubble big"><div class="ab-text" style="position:absolute"><p>${esc(resume.comment)}</p></div></div>
    ${resume.pdf ? '<button type="button" class="rs-open" data-focus="open">Open résumé</button>' : ''}`;
  ui.bar('arch');

  ui.nav(bottom, {
    initial: resume.pdf ? 'open' : undefined,
    onActivate: (el) => {
      if (el.dataset.focus === 'open') window.open(resume.pdf, '_blank', 'noopener');
    },
  });
}

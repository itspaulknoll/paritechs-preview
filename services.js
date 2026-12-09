// Reader views can copy the original headings and paragraphs without the controls.
const template = document.createElement('template');
template.innerHTML = `
  <style>
    :host { padding: 0; }
    summary { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1.2rem 0; cursor: pointer; list-style: none; }
    summary::-webkit-details-marker { display: none; }
    summary:focus-visible { outline: 3px solid #c9802b; outline-offset: 3px; }
    summary:hover { color: #3f6959; }
    summary::after { content: "+"; display: grid; place-items: center; width: 1.8rem; height: 1.8rem; flex: none; border: 1px solid #97aa9d; border-radius: 50%; font-size: 1.2rem; }
    details[open] summary::after { content: "−"; background: var(--pine); color: white; }
    .answer { padding: 0 2rem 1.4rem 0; }
  </style>
  <details><summary><slot name="heading"></slot></summary><div class="answer"><slot></slot></div></details>
`;

const panels = [];
for (const service of document.querySelectorAll('.areas .service')) {
  service.querySelector('h3').slot = 'heading';
  const root = service.attachShadow({mode: 'open'});
  root.append(template.content.cloneNode(true));
  const panel = root.querySelector('details');
  panels.push(panel);
  panel.addEventListener('toggle', () => {
    if (panel.open) {
      for (const other of panels) {
        if (other !== panel) other.open = false;
      }
    }
  });
}

function openLinkedService() {
  const target = document.getElementById(location.hash.slice(1));
  const linked = target?.shadowRoot?.querySelector('details');
  if (linked) linked.open = true;
  return Boolean(linked);
}

if (!openLinkedService() && panels.length) panels[0].open = true;
window.addEventListener('hashchange', openLinkedService);

// Tabs that can fold into an accordion or a plain stack on narrow screens.
//
// The page always contains every panel's text. This script only decides what is shown.
// With scripts off, nothing is hidden and the panels read as a stacked list.
//
// Markup it expects:
//   <div data-tabs>
//     <div role="tablist" aria-label="...">
//       <button type="button" role="tab" id="x-tab" aria-controls="x" aria-selected="true">...</button> ...
//     </div>
//     <section id="x" data-panel>
//       <h3 data-panel-heading>...</h3>      (only needed for the accordion)
//       <div data-panel-body>...</div>
//     </section> ...
//   </div>
//
// The stylesheet chooses the mode, so breakpoints live in one place:
//   [data-tabs] { --tabs-mode: accordion; }                         (or "stack")
//   @container page (min-width: 900px) { [data-tabs] { --tabs-mode: tabs; } }
//
// The script sets data-mode="tabs|accordion|stack" on the root; style each mode from that.
// Add data-hash to the root to let a link such as /industries#banking open that panel.

type Mode = 'tabs' | 'accordion' | 'stack';

function setUp(root: HTMLElement) {
  const tablist = root.querySelector<HTMLElement>('[role="tablist"]');
  if (!tablist) return;
  const tabs = Array.from(tablist.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls') ?? ''));
  if (!tabs.length || panels.some((panel) => !panel)) return;

  const bodies = panels.map((panel) => panel!.querySelector<HTMLElement>('[data-panel-body]'));
  const headings = panels.map((panel) => panel!.querySelector<HTMLElement>('[data-panel-heading]'));
  const toggles: (HTMLButtonElement | null)[] = panels.map(() => null);
  const useHash = root.hasAttribute('data-hash');
  const vertical = tablist.getAttribute('aria-orientation') === 'vertical';

  let mode: Mode | null = null;
  let selected = Math.max(0, tabs.findIndex((tab) => tab.getAttribute('aria-selected') === 'true'));
  // In the accordion, -1 means every panel is closed.
  let open = selected;

  const readMode = (): Mode => {
    const value = getComputedStyle(root).getPropertyValue('--tabs-mode').trim();
    return value === 'accordion' || value === 'stack' ? value : 'tabs';
  };

  // In the accordion, each panel heading holds a real button. Outside it the heading is plain text again,
  // so no dead button is left behind when a screen goes from narrow to wide.
  const addToggles = () => {
    headings.forEach((heading, i) => {
      const body = bodies[i];
      if (!heading || !body || toggles[i]?.isConnected) return;
      let button = toggles[i];
      if (!button) {
        button = document.createElement('button');
        button.type = 'button';
        button.className = 'acc-toggle';
        if (!body.id) body.id = `${panels[i]!.id}-body`;
        button.setAttribute('aria-controls', body.id);
        button.addEventListener('click', () => {
          open = open === i ? -1 : i;
          if (open >= 0) selected = open;
          render();
        });
        toggles[i] = button;
      }
      while (heading.firstChild) button.append(heading.firstChild);
      heading.append(button);
    });
  };

  const removeToggles = () => {
    toggles.forEach((button) => {
      if (button?.isConnected) button.replaceWith(...Array.from(button.childNodes));
    });
  };

  const render = () => {
    root.dataset.mode = mode ?? 'stack';
    tabs.forEach((tab, i) => {
      const panel = panels[i]!;
      const body = bodies[i];
      const on = i === selected;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;

      if (mode === 'tabs') {
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', tab.id);
        panel.tabIndex = 0;
        panel.hidden = !on;
        if (body) body.hidden = false;
      } else {
        panel.removeAttribute('role');
        panel.removeAttribute('aria-labelledby');
        panel.removeAttribute('tabindex');
        panel.hidden = false;
        if (body) body.hidden = mode === 'accordion' && i !== open;
      }
      toggles[i]?.setAttribute('aria-expanded', String(mode === 'accordion' && i === open));
    });
  };

  const select = (i: number, focus = false) => {
    selected = (i + tabs.length) % tabs.length;
    open = selected;
    render();
    if (focus) tabs[selected].focus();
    if (useHash && mode === 'tabs') history.replaceState(null, '', `#${panels[selected]!.id}`);
    root.dispatchEvent(new CustomEvent('tabs:change', { detail: { index: selected, id: panels[selected]!.id } }));
  };

  tabs.forEach((tab, i) => tab.addEventListener('click', () => select(i)));

  tablist.addEventListener('keydown', (event) => {
    const next = vertical ? 'ArrowDown' : 'ArrowRight';
    const prev = vertical ? 'ArrowUp' : 'ArrowLeft';
    let target: number | null = null;
    if (event.key === next) target = selected + 1;
    else if (event.key === prev) target = selected - 1;
    else if (event.key === 'Home') target = 0;
    else if (event.key === 'End') target = tabs.length - 1;
    if (target === null) return;
    event.preventDefault();
    select(target, true);
  });

  const applyMode = () => {
    const next = readMode();
    if (next === mode) return;
    mode = next;
    if (mode === 'accordion') addToggles();
    else removeToggles();
    if (mode === 'tabs' && open >= 0) selected = open;
    render();
  };

  const fromHash = (scroll: boolean) => {
    const i = panels.findIndex((panel) => `#${panel!.id}` === location.hash);
    if (i < 0) return;
    selected = i;
    open = i;
    render();
    if (scroll) (mode === 'tabs' ? root : panels[i]!).scrollIntoView({ block: 'start' });
  };

  applyMode();
  new ResizeObserver(applyMode).observe(root);
  if (useHash) {
    fromHash(true);
    window.addEventListener('hashchange', () => fromHash(true));
  }
}

export function initTabs() {
  document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((root) => {
    if (root.dataset.tabsReady) return;
    root.dataset.tabsReady = 'true';
    setUp(root);
  });
}

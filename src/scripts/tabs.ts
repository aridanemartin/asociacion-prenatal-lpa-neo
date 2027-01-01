// Pestañas accesibles («Próxima edición» / «Ediciones anteriores»).
// Sin JS se ven los dos paneles seguidos y la lista de pestañas queda oculta.
// Con JS: un panel cada vez, flechas izquierda/derecha, Inicio y Fin para
// moverse entre pestañas, y el enlace /#ediciones abre la pestaña correspondiente.
export function bindTabs(root: HTMLElement): void {
  const list = root.querySelector<HTMLElement>('[role="tablist"]');
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panels = tabs.map((tab) => root.ownerDocument.getElementById(tab.getAttribute('aria-controls') ?? ''));
  if (!list || tabs.length === 0 || panels.some((panel) => !panel)) return;

  const select = (index: number, focus = false) => {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[i]!.hidden = !active;
    });
    if (focus) tabs[index].focus();
  };

  list.hidden = false;
  const fromHash = () => panels.findIndex((panel) => `#${panel!.id}` === location.hash);
  select(Math.max(fromHash(), 0));
  // Un enlace a /#ediciones desde la propia portada solo cambia el hash.
  addEventListener('hashchange', () => {
    if (fromHash() >= 0) select(fromHash());
  });

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', (event) => {
      const last = tabs.length - 1;
      const next =
        event.key === 'ArrowRight' ? (i === last ? 0 : i + 1)
        : event.key === 'ArrowLeft' ? (i === 0 ? last : i - 1)
        : event.key === 'Home' ? 0
        : event.key === 'End' ? last
        : -1;
      if (next < 0) return;
      event.preventDefault();
      select(next, true);
    });
  });
}

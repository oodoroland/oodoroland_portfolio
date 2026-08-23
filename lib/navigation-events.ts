export const NAVIGATE_EVENT = "portfolio:navigate";

export interface NavigateDetail {
  section: string;
  layer?: string;
  stage?: number;
}

export function dispatchNavigate(detail: NavigateDetail) {
  window.dispatchEvent(new CustomEvent<NavigateDetail>(NAVIGATE_EVENT, { detail }));
}

export function onNavigate(handler: (detail: NavigateDetail) => void) {
  function listener(event: Event) {
    handler((event as CustomEvent<NavigateDetail>).detail);
  }

  window.addEventListener(NAVIGATE_EVENT, listener);
  return () => window.removeEventListener(NAVIGATE_EVENT, listener);
}

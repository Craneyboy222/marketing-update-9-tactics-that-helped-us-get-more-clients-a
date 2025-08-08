export function addEventListener(selector: string, event: string, handler: EventListener) {
  const element = document.querySelector(selector);
  if (element) {
    element.addEventListener(event, handler);
  }
}

export function removeEventListener(selector: string, event: string, handler: EventListener) {
  const element = document.querySelector(selector);
  if (element) {
    element.removeEventListener(event, handler);
  }
}

import { useEffect, useRef } from 'react';

/**
 * Attaches a native event listener to a Web Component element.
 * Maps custom events to React callbacks and cleans up automatically.
 *
 * @param element - The Web Component element
 * @param eventName - The event name to listen for
 * @param handler - The event handler callback
 */
export function useWebComponentEvent<T extends Event = Event>(
  element: HTMLElement | null,
  eventName: string,
  handler: ((event: T) => void) | undefined
): void {
  const handlerRef = useRef(handler);

  // Keep handler ref up to date
  useEffect(() => {
    handlerRef.current = handler;
  }, [handler]);

  useEffect(() => {
    if (!element || !handler) {
      return;
    }

    const eventListener = (event: Event) => {
      handlerRef.current?.(event as T);
    };

    element.addEventListener(eventName, eventListener);

    return () => {
      element.removeEventListener(eventName, eventListener);
    };
  }, [element, eventName, handler]);
}

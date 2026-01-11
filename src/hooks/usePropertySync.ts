import { useEffect, useRef } from 'react';

/**
 * Syncs React props to Web Component properties.
 * Avoids attribute misuse by setting properties directly on the element.
 *
 * @param element - The Web Component element
 * @param props - An object containing property names and values to sync
 */
export function usePropertySync(
  element: HTMLElement | null,
  props: Record<string, unknown>
): void {
  const prevPropsRef = useRef<Record<string, unknown>>({});

  useEffect(() => {
    if (!element) {
      return;
    }

    const prevProps = prevPropsRef.current;

    // Sync all properties
    Object.entries(props).forEach(([key, value]) => {
      if (value !== prevProps[key]) {
        // Set property directly (not as attribute)
        (element as Record<string, unknown>)[key] = value;
        prevProps[key] = value;
      }
    });

    // Update ref with current props
    prevPropsRef.current = { ...props };
  }, [element, props]);
}

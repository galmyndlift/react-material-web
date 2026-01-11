import { useEffect, useRef } from 'react';
import type { MaterialTheme } from './tokens';

export interface ThemeProviderProps {
  theme?: MaterialTheme;
  children: React.ReactNode;
}

/**
 * ThemeProvider applies Material Design 3 theme tokens via CSS variables.
 * Uses inline style injection to apply --md-sys-* CSS variables.
 */
export function ThemeProvider({ theme, children }: ThemeProviderProps): JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !theme) {
      return;
    }

    const element = containerRef.current;
    const style = element.style;

    // Apply color tokens as CSS variables
    if (theme.color) {
      Object.entries(theme.color).forEach(([key, value]) => {
        if (value) {
          // Convert camelCase to kebab-case and add --md-sys-color- prefix
          const cssVarName = `--md-sys-color-${key.replace(
            /[A-Z]/g,
            (letter) => `-${letter.toLowerCase()}`
          )}`;
          style.setProperty(cssVarName, value);
        }
      });
    }

    // Cleanup function to remove custom properties if theme changes
    return () => {
      if (theme.color) {
        Object.keys(theme.color).forEach((key) => {
          const cssVarName = `--md-sys-color-${key.replace(
            /[A-Z]/g,
            (letter) => `-${letter.toLowerCase()}`
          )}`;
          style.removeProperty(cssVarName);
        });
      }
    };
  }, [theme]);

  return <div ref={containerRef}>{children}</div>;
}

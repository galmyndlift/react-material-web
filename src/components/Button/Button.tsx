import { forwardRef, useRef, createElement, useCallback } from 'react';
import { useMergedRefs } from '../../hooks/useMergedRefs';
import { useWebComponentEvent } from '../../hooks/useWebComponentEvent';
import { usePropertySync } from '../../hooks/usePropertySync';
import '../../material';

export interface ButtonProps extends React.HTMLAttributes<HTMLElement> {
  /**
   * Button variant
   * @default 'filled'
   */
  variant?: 'filled' | 'outlined' | 'text';
  /**
   * Whether the button is disabled
   */
  disabled?: boolean;
  /**
   * Click handler
   */
  onClick?: () => void;
  /**
   * Button content
   */
  children?: React.ReactNode;
  /**
   * Additional CSS class name
   */
  className?: string;
}

type ButtonElement = HTMLElement & {
  disabled: boolean;
};

/**
 * Button component wrapping Material Web button components.
 * Supports filled, outlined, and text variants.
 */
export const Button = forwardRef<HTMLElement, ButtonProps>(
  ({ variant = 'filled', disabled, onClick, children, className, ...rest }, forwardedRef) => {
    const internalRef = useRef<ButtonElement | null>(null);
    const mergedRef = useMergedRefs(forwardedRef, internalRef);

    // Get the appropriate tag name based on variant
    const tagName =
      variant === 'outlined'
        ? 'md-outlined-button'
        : variant === 'text'
        ? 'md-text-button'
        : 'md-filled-button';

    // Sync properties
    usePropertySync(internalRef.current, {
      disabled: disabled ?? false,
    });

    // Handle click events - wrap onClick in useCallback to avoid recreating handler
    const handleClick = useCallback(
      (event: Event) => {
        onClick?.();
      },
      [onClick]
    );

    useWebComponentEvent(internalRef.current, 'click', onClick ? handleClick : undefined);

    return createElement(
      tagName,
      {
        ref: mergedRef,
        className,
        ...rest,
      },
      children
    );
  }
);

Button.displayName = 'Button';

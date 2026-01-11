import { forwardRef, useRef, useEffect, useState, useCallback, createElement } from 'react';
import { useMergedRefs } from '../../hooks/useMergedRefs';
import { useWebComponentEvent } from '../../hooks/useWebComponentEvent';
import { usePropertySync } from '../../hooks/usePropertySync';
import '../../material';

export interface TextFieldProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> {
  /**
   * Label text
   */
  label?: string;
  /**
   * Controlled value
   */
  value?: string;
  /**
   * Uncontrolled default value
   */
  defaultValue?: string;
  /**
   * Whether the field is disabled
   */
  disabled?: boolean;
  /**
   * Change handler. Receives the new value as a string.
   */
  onChange?: (value: string) => void;
  /**
   * Additional CSS class name
   */
  className?: string;
}

type TextFieldElement = HTMLElement & {
  value: string;
  label: string;
  disabled: boolean;
};

/**
 * TextField component wrapping Material Web outlined text field.
 * Supports both controlled and uncontrolled usage.
 */
export const TextField = forwardRef<HTMLElement, TextFieldProps>(
  (
    {
      label,
      value: controlledValue,
      defaultValue,
      disabled,
      onChange,
      className,
      ...rest
    },
    forwardedRef
  ) => {
    const internalRef = useRef<TextFieldElement | null>(null);
    const mergedRef = useMergedRefs(forwardedRef, internalRef);
    const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue ?? '');

    const isControlled = controlledValue !== undefined;
    const currentValue = isControlled ? controlledValue : uncontrolledValue;

    // Sync properties
    usePropertySync(internalRef.current, {
      label: label ?? '',
      value: currentValue,
      disabled: disabled ?? false,
    });

    // Handle input events for real-time updates
    const handleInput = useCallback(
      (event: Event) => {
        const target = event.target as TextFieldElement;
        const newValue = target.value ?? '';

        if (!isControlled) {
          setUncontrolledValue(newValue);
        }

        onChange?.(newValue);
      },
      [isControlled, onChange]
    );

    // Handle change events for form submission
    const handleChange = useCallback(
      (event: Event) => {
        const target = event.target as TextFieldElement;
        const newValue = target.value ?? '';

        if (!isControlled) {
          setUncontrolledValue(newValue);
        }

        onChange?.(newValue);
      },
      [isControlled, onChange]
    );

    useWebComponentEvent(internalRef.current, 'input', handleInput);
    useWebComponentEvent(internalRef.current, 'change', handleChange);

    // Sync controlled value to element
    useEffect(() => {
      if (isControlled && internalRef.current && internalRef.current.value !== controlledValue) {
        internalRef.current.value = controlledValue;
      }
    }, [isControlled, controlledValue]);

    return createElement(
      'md-outlined-text-field',
      {
        ref: mergedRef,
        className,
        ...rest,
      }
    );
  }
);

TextField.displayName = 'TextField';

import { useCallback } from 'react';

type Ref<T> = React.Ref<T>;

/**
 * Merges multiple refs into a single ref callback.
 * Useful for combining forwarded refs with internal refs.
 */
export function useMergedRefs<T>(...refs: Array<Ref<T>>): (node: T | null) => void {
  return useCallback(
    (node: T | null) => {
      refs.forEach((ref) => {
        if (typeof ref === 'function') {
          ref(node);
        } else if (ref != null) {
          (ref as React.MutableRefObject<T | null>).current = node;
        }
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    refs
  );
}

"use client";

import * as React from "react";

/**
 * Tracks whether the element received focus via keyboard/Tab navigation rather than pointer click.
 * Useful for `<input>` and `<textarea>` elements where native `:focus-visible` also triggers on mouse click.
 */
export function useKeyboardFocus<T extends HTMLElement>() {
  const pointerDownRef = React.useRef(false);
  const [keyboardFocus, setKeyboardFocus] = React.useState(false);

  const handlePointerDown = React.useCallback(() => {
    pointerDownRef.current = true;
  }, []);

  const handleFocus = React.useCallback(() => {
    setKeyboardFocus(!pointerDownRef.current);
    pointerDownRef.current = false;
  }, []);

  const handleBlur = React.useCallback(() => {
    pointerDownRef.current = false;
    setKeyboardFocus(false);
  }, []);

  return {
    keyboardFocus,
    keyboardFocusProps: {
      "data-keyboard-focus": keyboardFocus ? "true" : undefined,
      onPointerDown: handlePointerDown as React.PointerEventHandler<T>,
      onFocus: handleFocus as React.FocusEventHandler<T>,
      onBlur: handleBlur as React.FocusEventHandler<T>,
    },
  };
}

"use client";

import * as React from "react";

import { Button } from "../button/button";
import type { ButtonElementProps } from "../button/button";
import { useDropdown } from "./dropdown-context";

/**
 * Props accepted by {@link DropdownTrigger}.
 */
export type DropdownTriggerProps = ButtonElementProps;

/**
 * Button trigger that toggles the enclosing {@link Dropdown} menu.
 */
export function DropdownTrigger({ onClick, ...props }: DropdownTriggerProps) {
  const { open, setOpen, triggerRef } = useDropdown();

  return (
    <span ref={triggerRef} className="inline-flex">
      <Button
        data-slot="dropdown-trigger"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={(e) => {
          onClick?.(e);
          if (!e.defaultPrevented) {
            setOpen(!open);
          }
        }}
        {...props}
      />
    </span>
  );
}

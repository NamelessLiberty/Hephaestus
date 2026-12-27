# Component Test Checklist

Every Hephaestus component should be tested against each category below in its own spec file (`tests/<component>.spec.ts`).

## 1. Rendering & States

- Default render with zero consumer styling overrides
- All variants, sizes, and configuration combinations
- Loading (skeleton/spinner), empty, error, success, and disabled states
- High-volume / stress data (many options, rows, or long wrapping labels) with seeded random variations
- Border radius follows `--radius-md: 12px` default (and coherent hierarchy around it)
- No raw hex/oklch/inline styles; semantic tokens only (`--background`, `--foreground`, `--surface`, `--primary`, `--secondary`, `--accent-color`, `--border`, `--ring-color`)

## 2. Accessibility (WCAG 2.1 AA & WAI-ARIA APG)

- Zero `axe-core` violations (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`)
- Exact WAI-ARIA APG roles, states, and properties (`aria-expanded`, `aria-selected`, `aria-controls`, `aria-labelledby`, `aria-describedby`, `aria-invalid`, `aria-errormessage`, etc.)
- Accessible name and description on every interactive control
- Keyboard navigation matches the APG pattern (Tab/Shift+Tab, Arrow keys, Home/End, Space/Enter, Escape, roving `tabindex` / `aria-activedescendant`)
- Focus trap inside modal/overlay surfaces and focus restoration to trigger on close
- Single visible focus ring (`:focus-visible`, contrast ≥ 3:1)
- State never conveyed by color alone (paired with icon, text, or pattern)
- Color contrast ≥ 4.5:1 normal text, ≥ 3:1 large text, ≥ 3:1 UI boundaries/focus indicators

## 3. Themes & Media Preferences

- Verified across all 10 themes: `dark`, `light`, `amoled`, `catppuccin-mocha`, `catppuccin-latte`, `tokyo-night`, `nord`, `dracula`, `sepia`, `snow-storm`
- `prefers-reduced-motion: reduce` → replaces springs/slides/shimmers with gentle opacity fade or static state
- `prefers-reduced-transparency: reduce` → removes `backdrop-filter`, disables blur enter animation, uses solid `--frost-bg-solid` (emulate via CDP `Emulation.setEmulatedMedia`)
- `prefers-contrast: more` → solid/near-solid surfaces, strong explicit borders, zero `axe-core` violations

## 4. Frost / Translucent Overlays (for any floating UI)

- Uses `.frost` or `.frost-heavy` (`backdrop-filter: blur(...) saturate(...)`)
- Noticeable translucency (`--frost-bg` / `--frost-bg-heavy` alpha allows blurred background through without hurting text contrast)
- Symmetric enter/exit anchored to trigger (`transform-origin`)
- Does not stack multiple light translucent surfaces on each other
- Solid high-contrast fallback under `prefers-reduced-transparency: reduce` and `prefers-contrast: more`

## 5. RTL & Directionality

- All positioning/spacing uses CSS logical properties (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`, `text-end`)
- Directional icons, chevrons, drawers, sidebars, carousels, swipe actions, sliders, and resize handles mirror under `dir="rtl"`
- Horizontal keyboard interactions mirror in RTL (`ArrowLeft`/`ArrowRight`)
- Zero horizontal overflow in both `ltr` and `rtl`

## 6. Internationalization (i18n) & Intl Formatting

- Zero hardcoded English UI strings, ARIA labels, announcements, or validation messages (keys under `hephaestus.*`, lazy-loaded from `locales/<isoCode>.json`)
- Works across all 52 supported locales + dialect/regional fallbacks (including legacy tags like `zh-yue`, `no`, `ar-EG`, `ar-LB`, `ar-MA`, `pt-BR`, `en_gb`) and unknown locale fallback to English
- Layout shift (CLS), clipping, and spacing verified on language switches (short vs long strings, CJK, Cyrillic, Indic, Arabic/Hebrew/Persian RTL)
- Cascading language/dialect switching (e.g. English → US/GB/AU, Chinese → Simplified/Traditional/HK/Yue/Wu, Arabic → Standard/Egyptian/Levantine)
- Number formats: `decimal`, `percent`, `currency`, `unit`
- Numbering systems: `latn`, `arab`, `hanidec`, `deva`, `beng`
- Calendar systems (13): `gregory`, `japanese`, `buddhist`, `roc`, `persian`, `indian`, `islamic-umalqura`, `islamic-civil`, `islamic-tbla`, `hebrew`, `coptic`, `ethiopic`, `ethioaa`

## 7. Interactions & Physics

- Instant feedback on `pointerdown` (not delayed until `click`)
- 1:1 Pointer Events with `setPointerCapture` respecting grab offset, velocity handoff, rubber-banding, and interruptibility
- Accessible Drag & Drop (if applicable): pointer drag + keyboard (`Space`/`Enter` lift, Arrows move with `Shift` large step, `Space`/`Enter` drop, `Escape` cancel, mirrored in RTL) + `aria-live` announcements
- Keyboard Multi-Selection (if applicable): `Space`/`Ctrl+Click` toggle, `Shift+Arrow`/`Shift+Click` range, `Ctrl+A` select all (skipping disabled), `Escape` clear, `aria-multiselectable="true"`, `aria-selected`
- Form Validation (if applicable): native + custom/async validators, inline error feedback, `aria-invalid`, `aria-errormessage`/`aria-describedby`, submit error summary focusing first invalid field
- Table Column Resizing (if applicable): pointer drag + keyboard `role="separator"` handle (`ArrowLeft`/`ArrowRight`, mirrored in RTL), `aria-valuenow`/`valuemin`/`valuemax`, min/max bounds, double-click/`Enter` auto-fit

## 8. Responsive Devices & Browser Zoom

- Zero horizontal overflow, clipping, or collapsed controls at:
  - Mobile: `360px`
  - Tablet: `768px`
  - Small laptop: `1024px`
  - Standard laptop: `1280px`
  - Large desktop: `1536px` and `1920px`
- Touch hit targets ≥ 44×44px on coarse pointers (`@media (pointer: coarse)`) with tap hysteresis
- Adaptive drawers/sheets on mobile vs popovers/menus on desktop
- Browser zoom levels from `70%` to `200%` in `10%` increments with no overflow or collapsed controls

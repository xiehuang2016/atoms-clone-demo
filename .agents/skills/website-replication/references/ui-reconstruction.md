# UI Reconstruction

## Goal

Reproduce verified page structure and interaction quality without copying protected assets.

## Viewports

Start with:

- 1440×900.
- 1280×800.
- 390×844.

Add tablet or product-specific breakpoints when the site visibly changes.

## Token Capture

Record:

- background, text, accent, border, and surface colors;
- font family, size, line-height, weight, tracking, and line length;
- container widths and gutters;
- section spacing and card gaps;
- radius, borders, shadows, blur, and opacity;
- transition duration, easing, transform origin, and reduced-motion behavior.

Prefer computed styles from the rendered page over visual guesses.

## Layout and Component Map

| Section | Source evidence | Desktop layout | Mobile layout | Reusable component | States |
| ------- | --------------- | -------------- | ------------- | ------------------ | ------ |

## Fidelity Review

For each module:

- Compare the same viewport and state.
- Check position, width, type scale, spacing, color, border, media ratio, and density.
- Separate permanent structure from temporary campaigns and dynamic overlays.
- Record `match`, `close`, `needs work`, or `not implemented`.

## Accessibility Floor

- Semantic landmarks and heading order.
- Keyboard operation and visible focus.
- Labels and accessible names.
- Sufficient contrast.
- Reduced-motion handling.
- No horizontal overflow at supported viewports.

## Asset Policy

Use lawful original assets only when permitted. Otherwise create equivalent CSS/SVG/composition-based replacements and disclose the difference. Do not use paid or watermark-protected assets without authorization.

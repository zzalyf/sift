// Shared class strings, so the popup, the options page and the dialogs look like one product
// instead of three. Import these rather than hand-rolling another button.
// The look follows DESIGN.md (dark palette): hairline rules on the canvas, white type,
// violet only as a texture.

// Every button is 38px tall, Inter 500 at 16px, 8px radius. An icon is a replaced element,
// so a button holding one would otherwise come out shorter than its text-only neighbours —
// hence the fixed height and inline-flex centering rather than vertical padding.
const buttonBase =
  "inline-flex items-center justify-center gap-2 h-[38px] px-4 rounded-lg text-base font-medium transition-colors cursor-pointer";

/** Outlined button (button-outline): pause, reset, export, and every other secondary action. */
export const ghostButton = `${buttonBase} bg-canvas border border-hairline text-ink hover:bg-surface`;

/** The same button while it is holding a state on (Sift off on this site, for instance). */
export const ghostButtonActive = `${buttonBase} bg-ink border border-ink text-canvas`;

/** Add to a ghost button that holds nothing but an icon, to keep it square. Important, or
 *  buttonBase's px-4 wins and leaves the icon 4px wide. */
export const iconOnly = "w-[38px] px-0!";

/** Glowing button (button-primary-glow): the one action a dialog is really asking about. */
export const primaryButton = `${buttonBase} glow-ring text-ink`;

/** Headline for a wordmark or a site's section: Inter Tight 500, 24px. */
export const featureHeading = "font-display text-2xl leading-7 font-medium text-ink";

/** Group label above a run of options: uppercase mono eyebrow. */
export const groupHeading = "font-mono text-xs leading-4 uppercase tracking-[0.3px] text-ink-subtle";

/** A run of options: square, framed and divided by hairlines rather than floating cards. */
export const optionGroup = "flex flex-col border border-hairline divide-y divide-hairline";

/** On/off switch for a boolean option. */
export const toggleSwitch = "switch";

/** Selects and text inputs (button-search). */
export const fieldControl =
  "h-[38px] text-sm bg-surface text-ink border border-hairline rounded-lg px-3 focus:border-ink-muted focus:outline-none cursor-pointer";

/** Small print: descriptions, usage counters, the quote. */
export const mutedText = "text-xs leading-5 text-ink-muted";

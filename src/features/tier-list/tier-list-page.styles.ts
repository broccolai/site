import { css } from '@panda/css';

const accent = 'var(--tier-accent)';
const ink = '#3b3033';
const paper = '#ffffff';
const outline = `1px solid ${accent}`;
const highlight = `color-mix(in srgb, ${accent} 18%, ${paper})`;
const serif = 'Fraunces, Georgia, serif';
const sans = '"Segoe UI Variable", "Segoe UI", sans-serif';

export const page = css({ '--tier-accent': '#f5a5a5', minHeight: '100dvh', color: ink, background: accent, fontFamily: sans });
export const sheet = css({
    width: 'min(100%, 1536px)',
    minHeight: '100dvh',
    marginInline: 'auto',
    display: 'grid',
    gridTemplateRows: 'auto 1fr',
});
export const header = css({
    minHeight: '88px',
    display: 'flex',
    alignItems: 'center',
    paddingInline: { base: '16px', md: '24px' },
});
export const title = css({
    margin: 0,
    width: '80px',
    flexShrink: 0,
    textAlign: 'center',
    whiteSpace: 'nowrap',
    color: paper,
    fontFamily: serif,
    fontSize: '26px',
    fontWeight: '600',
    lineHeight: 1.2,
    letterSpacing: '-.02em',
});
export const body = css({
    minHeight: 0,
    display: 'grid',
    gridTemplateColumns: { base: 'minmax(0, 1fr)', lg: 'minmax(0, 1fr) 20rem' },
    gap: { base: '16px', md: '24px', xl: '32px' },
    padding: { base: '0 16px 16px', md: '0 24px 24px' },
});
export const ranking = css({
    minWidth: 0,
    minHeight: 0,
    overflow: 'hidden',
    border: 0,
    borderRadius: '8px',
    background: paper,
});
export const rows = css({ display: 'grid', minHeight: '100%', gridTemplateRows: 'repeat(7, minmax(68px, 1fr))' });
export const row = css({
    position: 'relative',
    minHeight: '68px',
    display: 'grid',
    gridTemplateColumns: '80px minmax(0, 1fr)',
    background: paper,
    transition: 'background-color 140ms ease',
    '&:not(:last-child)::after': {
        content: '""',
        position: 'absolute',
        left: '100px',
        right: '20px',
        bottom: 0,
        height: '1px',
        background: accent,
        opacity: 0.3,
        pointerEvents: 'none',
    },
    _hover: { background: highlight },
});
export const label = css({
    display: 'grid',
    placeItems: 'center',
    color: paper,
    alignSelf: 'stretch',
    background: accent,
    fontFamily: serif,
    fontSize: '48px',
    fontWeight: '600',
    lineHeight: 1,
});
export const dropzone = css({
    minWidth: 0,
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    alignContent: 'center',
    gap: { base: '.5rem', md: '.75rem' },
    padding: '.75rem 1rem',
});
export const activeDrop = css({ background: highlight });
export const entryTarget = css({ display: 'inline-flex', flexShrink: 0 });
export const card = css({
    width: 'max-content',
    flexShrink: 0,
    minHeight: '38px',
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    position: 'relative',
    padding: '.35rem .65rem .35rem 1.15rem',
    borderRadius: '5px',
    border: outline,
    color: ink,
    background: paper,
    fontSize: '14px',
    lineHeight: 1.4,
    whiteSpace: 'nowrap',
    textTransform: 'lowercase',
    userSelect: 'none',
    touchAction: 'none',
    cursor: 'grab',
    transition: 'background-color 140ms ease, color 140ms ease',
    '&::before': {
        content: '""',
        width: '5px',
        height: '5px',
        position: 'absolute',
        left: '.45rem',
        top: '50%',
        transform: 'translateY(-50%)',
        borderRadius: '50%',
        background: accent,
    },
    _hover: { background: accent, color: paper },
    '&:hover::before': { background: paper },
    _active: { cursor: 'grabbing' },
});
export const ghost = css({ opacity: 0, pointerEvents: 'none' });
export const placeholder = css({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    width: '120px',
    minHeight: '38px',
    border: `1px dashed ${accent}`,
    borderRadius: '5px',
    color: ink,
    fontSize: '13px',
    lineHeight: 1.4,
    pointerEvents: 'none',
    '&::before': { content: '"+"', color: accent, fontSize: '18px', lineHeight: 1 },
});
export const sidebar = css({
    minWidth: 0,
    minHeight: 0,
    display: 'grid',
    gridTemplateRows: 'minmax(min-content, 1fr) auto',
    gap: '16px',
    padding: 0,
    border: 0,
    borderRadius: 0,
    background: 'transparent',
});
export const panel = css({ minWidth: 0 });
export const poolPanel = css({ minHeight: 0, display: 'grid', gridTemplateRows: 'auto minmax(0, 1fr)', gap: '.75rem' });
export const sectionHeader = css({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '.75rem',
    '& h2': { color: paper },
});
export const utilityPanel = css({ paddingBottom: 0 });
export const sectionHeading = css({
    margin: 0,
    color: ink,
    fontFamily: sans,
    fontSize: '16px',
    fontWeight: '600',
    lineHeight: 1.2,
    textTransform: 'lowercase',
});
export const textarea = css({
    width: '100%',
    minHeight: '10rem',
    boxSizing: 'border-box',
    padding: '.75rem',
    resize: 'none',
    border: 0,
    borderRadius: '5px',
    outline: 'none',
    color: ink,
    background: paper,
    fontFamily: sans,
    fontSize: '14px',
    lineHeight: 1.5,
    _focusVisible: { outline: `2px solid ${accent}`, outlineOffset: '-2px' },
    '&::placeholder': { color: ink },
});
export const dialog = css({
    width: 'min(32rem, calc(100% - 2rem))',
    margin: 'auto',
    padding: '1.25rem',
    border: 0,
    borderRadius: '8px',
    color: ink,
    background: paper,
    '& button': { background: accent, color: ink, borderColor: accent },
    '&::backdrop': { background: `color-mix(in srgb, ${ink} 20%, transparent)`, backdropFilter: 'blur(2px)' },
});
export const dialogForm = css({ display: 'grid', gap: '.75rem', minWidth: 0 });
export const dialogActions = css({ display: 'flex', justifyContent: 'flex-end', gap: '.5rem' });
export const actionButton = css({
    width: 'fit-content',
    minHeight: '2.25rem',
    appearance: 'none',
    padding: '.45rem .7rem',
    border: `1px solid ${paper}`,
    borderRadius: '5px',
    color: ink,
    background: paper,
    fontFamily: sans,
    fontSize: '13px',
    fontWeight: '500',
    lineHeight: 1.4,
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'transform 150ms ease',
    _hover: { transform: 'translateY(-2px)' },
    _active: { transform: 'translateY(0)' },
    _focusVisible: { outline: `2px solid ${accent}`, outlineOffset: '2px' },
});
export const poolContent = css({
    minHeight: 0,
    minWidth: 0,
    display: 'grid',
    padding: '.75rem',
    borderRadius: '8px',
    background: paper,
    '& [data-drop-kind=end]': {
        position: 'relative',
        minHeight: 0,
        alignContent: 'start',
        padding: '.75rem',
        border: `1px dashed color-mix(in srgb, ${accent} 55%, ${paper})`,
        borderRadius: '5px',
    },
});
export const activePool = css({ background: highlight });
export const emptyPool = css({
    position: 'absolute',
    inset: 0,
    display: 'grid',
    placeItems: 'center',
    padding: '1rem',
    color: ink,
    background: 'transparent',
    fontSize: '14px',
    lineHeight: 1.5,
    textAlign: 'center',
    pointerEvents: 'none',
});
export const utilityContent = css({ display: 'grid', gap: '.75rem', minWidth: 0 });
export const actionGrid = css({
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: '.5rem',
    '& button': { width: '100%' },
});
export const voidBox = css({
    width: '100%',
    minHeight: '72px',
    border: 0,
    boxSizing: 'border-box',
    display: 'grid',
    placeItems: 'center',
    padding: '1rem',
    borderRadius: '5px',
    color: ink,
    background: paper,
    fontSize: '14px',
    lineHeight: 1.5,
    transition: 'background-color 140ms ease, color 140ms ease',
    '& span': { padding: '.25rem .5rem' },
});
export const activeVoid = css({ color: ink, background: accent });
export const status = css({ paddingTop: '.25rem', color: ink, fontSize: '12px', lineHeight: 1.45, overflowWrap: 'anywhere' });
export const hiddenInput = css({ display: 'none' });
export const overlay = css({
    position: 'fixed',
    zIndex: 1000,
    pointerEvents: 'none',
    boxSizing: 'border-box',
    cursor: 'grabbing',
    background: accent,
    color: paper,
    '&::before': { background: paper },
});

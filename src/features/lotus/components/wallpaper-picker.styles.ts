import { styled } from '@panda/jsx';

export const Swatches = styled('fieldset', {
    base: {
        border: 'none',
        margin: '0',
        paddingBlock: '0',
        display: 'flex',
        gap: '12px',
        justifyContent: { base: 'center', md: 'start' },
        marginTop: { base: '16px', md: '32px' },
        paddingInline: '5px',
    },
});
export const Swatch = styled('button', {
    base: {
        width: '40px',
        height: '40px',
        cursor: 'pointer',
        borderRadius: '8px',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        border: '1px solid rgba(255,255,255,.38)',
        outlineOffset: '3px',
        boxShadow: '0 2px 8px #0003',
        transition: 'transform 160ms ease',
        _hover: { transform: 'translateY(-2px)' },
        '&[aria-pressed=true]': { outline: '2px solid var(--preview-accent)' },
        _focusVisible: { outline: '3px double white' },
    },
});

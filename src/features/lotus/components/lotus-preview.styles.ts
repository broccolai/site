import { styled } from '@panda/jsx';

export const Desktop = styled('fieldset', {
    base: {
        position: 'relative',
        padding: '0',
        margin: '0',
        border: 'none',
        width: 'max-content',
        maxWidth: '100%',
        minWidth: '0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 'clamp(28px, 5svh, 48px)',
    },
});

export const AppSlot = styled('div', { base: { width: '100%', contain: 'inline-size' } });

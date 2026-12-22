import { styled } from '@panda/jsx';

export const IconImage = styled('img', { base: { display: 'block', width: '100%', height: '100%', objectFit: 'contain' } });

export const IconFrame = styled('span', {
    base: {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: '0',
        fontSize: '0.9375rem',
        fontWeight: '600',
        lineHeight: '1',
    },
});

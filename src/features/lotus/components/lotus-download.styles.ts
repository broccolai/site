import { styled } from '@panda/jsx';

export const Download = styled('div', { base: { display: 'grid', justifyItems: 'center', gap: '5px' } });
export const Requirements = styled('small', { base: { fontSize: '11px' } });
export const DownloadLink = styled('a', {
    base: {
        minHeight: '48px',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '9px',
        paddingInline: { base: '12px', md: '20px' },
        border: '1px solid transparent',
        borderRadius: '12px',
        color: '#3b3033',
        background: 'var(--preview-accent)',
        textDecoration: 'none',
        fontSize: { base: '13px', md: '15px' },
        fontWeight: '650',
        transition: 'background 140ms ease, transform 140ms ease',
        _hover: { background: 'color-mix(in srgb, var(--preview-accent), white 18%)', transform: 'translateY(-1px)' },
    },
});

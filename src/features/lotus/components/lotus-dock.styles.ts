import { styled } from '@panda/jsx';
import { lotusSurface } from './surface.styles';

export const Dock = styled('section', {
    base: { ...lotusSurface, display: 'flex', alignItems: 'center', width: 'max-content', padding: '8px 12px' },
});

export const SearchLauncher = styled('span', { base: { position: 'relative', display: 'flex', flexShrink: '0' } });

export const DockButton = styled('button', {
    base: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 8px',
        border: '0',
        borderRadius: '5px',
        background: 'transparent',
        color: 'inherit',
        cursor: 'pointer',
        width: '54px',
        height: '38px',
        '& > span': {
            pointerEvents: 'none',
            transform: 'translateY(0) scale(1)',
            transition: 'transform 145ms cubic-bezier(.333,1,.667,1), opacity 80ms cubic-bezier(.333,1,.667,1)',
        },
        '@media (hover: hover)': { '&:hover:where(:not(:active)) > span': { transform: 'translateY(-2.5px)' } },
        '&:active > span': { transform: 'translateY(1px) scale(.95)', opacity: '.9', transitionDuration: '80ms' },
        '@media (prefers-reduced-motion: reduce)': {
            '& > span, &:hover > span, &:active > span': { transition: 'none', transform: 'none' },
        },
        '@media (max-width: 400px)': { width: '40px', paddingInline: '1px' },
    },
});

export const DockDivider = styled('span', {
    base: { width: '2px', height: '18px', marginInline: '8px', background: 'rgba(255,255,255,.105)' },
});

export const DockApps = styled('ul', { base: { display: 'flex', listStyle: 'none', margin: '0', padding: '0' } });

export const DockItem = styled('li', { base: { position: 'relative', display: 'flex', flexShrink: '0' } });

export const RunningIndicator = styled('span', {
    base: {
        position: 'absolute',
        left: 'calc(50% - 4px)',
        bottom: '-8px',
        width: '8px',
        height: '2px',
        borderRadius: '1px',
        opacity: '.85',
        transition: 'transform 160ms ease',
        'button[aria-pressed=true] + &': { transform: 'scaleX(2.5)' },
        background: 'var(--preview-accent)',
    },
});

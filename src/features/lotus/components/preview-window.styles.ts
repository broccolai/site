import { styled } from '@panda/jsx';
import { lotusSurface } from './surface.styles';

export const WindowFrame = styled('section', {
    base: {
        ...lotusSurface,
        overflow: 'hidden',
        boxShadow: '0 18px 55px #0003, inset 0 0 0 1px #ffffff1a',
        fontSize: '12px',
        outline: 'none',
    },
});
export const WindowHeader = styled('header', { base: { display: 'flex', alignItems: 'center', paddingLeft: '14px' } });
export const WindowTitle = styled('strong', { base: { fontWeight: '500', flex: '1', marginLeft: '8px' } });
export const WindowButton = styled('button', {
    base: {
        width: '44px',
        height: '40px',
        display: 'grid',
        placeItems: 'center',
        cursor: 'pointer',
        background: 'transparent',
        border: '0',
        color: 'inherit',
        _hover: { background: '#fff2' },
        '&[aria-label="Close"]:hover': { background: '#c42b1c' },
    },
});
export const WindowIcon = styled('svg', { base: { width: '14px', stroke: 'currentColor', strokeWidth: '1.3' } });
export const WindowContent = styled('div', { base: { background: '#151821aa', padding: '12px', minHeight: '260px' } });

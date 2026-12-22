import { styled } from '@panda/jsx';

export const Browser = styled('div', {
    base: {
        backgroundImage: 'var(--wallpaper)',
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        borderRadius: '4px',
        display: 'grid',
        placeItems: 'center',
        alignContent: 'center',
        gap: '16px',
        height: '260px',
    },
});
export const AddressBar = styled('span', { base: { width: '72%', borderRadius: '20px', background: '#191a22d9', padding: '10px 15px' } });

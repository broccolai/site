import { styled } from '@panda/jsx';

export const Monitor = styled('div', {
    base: {
        backgroundImage: 'var(--wallpaper)',
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        borderRadius: '4px',
        aspectRatio: '16 / 9',
        display: 'flex',
        alignItems: 'end',
        justifyContent: 'center',
        paddingBottom: '6px',
        boxShadow: '0 0 0 4px #11131b',
    },
});
export const Studio = styled('div', { base: { display: 'grid', gridTemplateColumns: '2fr 3fr', gap: '6px', marginTop: '14px' } });
export const Panel = styled('div', { base: { background: '#30333f', borderRadius: '4px', padding: '8px' } });
export const Scene = styled('span', {
    base: { display: 'block', marginTop: '7px', background: '#375d9e', padding: '5px', borderRadius: '3px' },
});
export const AudioSource = styled('small', { base: { display: 'block', marginTop: '7px' } });
export const Level = styled('i', {
    base: {
        display: 'block',
        marginTop: '3px',
        height: '7px',
        background: 'linear-gradient(90deg, #56d599 65%, #ffce5a 65% 85%, #fa7373 85%)',
        clipPath: 'inset(0 25% 0 0)',
        animation: 'lotus-levels 1.6s steps(6) infinite alternate',
        '&[data-mic]': { animationDelay: '-0.7s', animationDuration: '2.2s' },
    },
});

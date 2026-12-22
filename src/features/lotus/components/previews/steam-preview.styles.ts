import { styled } from '@panda/jsx';

export const SteamSplash = styled('div', {
    base: {
        display: 'grid',
        placeItems: 'center',
        position: 'relative',
        isolation: 'isolate',
        overflow: 'hidden',
        height: '260px',
        margin: '-12px',
        background: '#101b2b',
        _before: {
            content: '""',
            position: 'absolute',
            zIndex: '-1',
            inset: '-32px',
            backgroundImage: 'linear-gradient(150deg, #285c82aa, #102037ee 85%), var(--wallpaper)',
            backgroundPosition: '0% 0%, center',
            backgroundSize: 'auto, cover',
            filter: 'blur(18px)',
        },
    },
});

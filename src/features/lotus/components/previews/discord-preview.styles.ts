import { styled } from '@panda/jsx';

export const Discord = styled('div', {
    base: {
        display: 'grid',
        gridTemplateColumns: '36px 26% minmax(0, 1fr)',
        gridTemplateRows: '1fr auto',
        margin: '-12px',
        minHeight: '278px',
        font: '10px / 1.4 "Segoe UI", sans-serif',
        background: '#16161a',
        color: '#bcbcc6',
        '& svg': {
            width: '13px',
            height: '13px',
            fill: 'none',
            stroke: 'currentColor',
            strokeWidth: '1.5',
            strokeLinejoin: 'round',
            strokeLinecap: 'round',
            flexShrink: '0',
        },
    },
});
export const Servers = styled('div', {
    base: { display: 'flex', alignItems: 'center', flexDirection: 'column', gap: '7px', paddingTop: '6px' },
});
export const LotusServer = styled('div', {
    base: {
        width: '24px',
        height: '24px',
        borderRadius: '8px',
        marginTop: '6px',
        position: 'relative',
        backgroundColor: '#5865f2',
        backgroundImage: 'url("/lotus/lotus.png")',
        backgroundPosition: 'center',
        backgroundSize: '70%',
        backgroundRepeat: 'no-repeat',
        _before: { content: '""', position: 'absolute', inset: '-7px 3px auto', height: '1px', background: '#ffffff24' },
        _after: {
            content: '""',
            position: 'absolute',
            inset: '2px auto 2px -6px',
            width: '3px',
            background: 'white',
            borderRadius: '0 4px 4px 0',
        },
    },
});
export const ForestServer = styled('div', {
    base: {
        width: '24px',
        height: '24px',
        borderRadius: '8px',
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        backgroundImage: 'url("/lotus/mist.avif")',
    },
});
export const SunsetServer = styled('div', {
    base: {
        width: '24px',
        height: '24px',
        borderRadius: '8px',
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        backgroundImage: 'url("/lotus/dusk.avif")',
    },
});
export const AddServer = styled('span', {
    base: {
        width: '24px',
        height: '24px',
        borderRadius: '8px',
        display: 'grid',
        placeItems: 'center',
        background: '#292930',
        fontSize: '16px',
    },
});
export const Heading = styled('div', {
    base: {
        height: '31px',
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        padding: '0 8px',
        fontWeight: '600',
        color: '#fafafa',
        borderBottom: '1px solid #ffffff10',
        '& svg': { marginLeft: 'auto', color: '#bbb' },
    },
});
export const Channels = styled('div', {
    base: {
        display: 'flex',
        flexDirection: 'column',
        background: '#1c1c21',
        borderRadius: '8px 0 0',
        fontSize: '9px',
        gridColumn: '2',
        gridRow: '1 / 3',
    },
});
export const ChannelGroup = styled('small', { base: { margin: '13px 0 4px 7px', fontSize: '8px', fontWeight: '600' } });
export const Channel = styled('div', {
    base: {
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        margin: '0 4px',
        padding: '3px',
        borderRadius: '4px',
        '&[aria-current=true]': { background: '#37373f', color: 'white' },
    },
});
export const Hash = styled('span', { base: { fontSize: '13px', color: '#97979e' } });
export const User = styled('footer', {
    base: {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        margin: '0 7px 8px',
        padding: '5px 7px',
        border: '1px solid #ffffff12',
        borderRadius: '6px',
        gridColumn: '1 / 3',
        gridRow: '2',
        background: '#28282e',
        color: 'white',
        fontWeight: '600',
    },
});
export const Avatar = styled('i', {
    base: {
        background: 'linear-gradient(145deg, #bbf7a4, #21ac74)',
        height: '21px',
        borderRadius: '50%',
        '&[data-pink]': { background: 'linear-gradient(145deg, #ffd1e4, #e95499)' },
        '&[data-online]': {
            width: '18px',
            height: '18px',
            position: 'relative',
            borderRadius: '50%',
            _after: {
                content: '""',
                position: 'absolute',
                bottom: '-1px',
                right: '-1px',
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: '#43a25a',
                border: '1px solid #28282e',
            },
        },
    },
});
export const Chat = styled('div', {
    base: {
        gridColumn: '3',
        gridRow: '1 / 3',
        display: 'grid',
        gridTemplateRows: 'subgrid',
        background: '#242429',
        borderLeft: '1px solid #ffffff0d',
    },
});
export const Conversation = styled('div', { base: { display: 'flex', flexDirection: 'column', gap: '12px', paddingBottom: '12px' } });
export const Message = styled('div', {
    base: { display: 'grid', gridTemplateColumns: '21px 1fr', gap: '6px', padding: '0 8px', color: '#e2e2e6' },
});
export const Author = styled('b', { base: { color: '#bbf7a4', fontWeight: '600', '&[data-pink]': { color: '#efa5bc' } } });
export const Timestamp = styled('time', { base: { color: '#aaaab4', fontSize: '8px', marginLeft: '2px' } });
export const Attachment = styled('div', {
    base: {
        backgroundImage: 'var(--wallpaper)',
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        borderRadius: '4px',
        display: 'grid',
        justifyItems: 'center',
        alignItems: 'end',
        aspectRatio: '16 / 9',
        maxWidth: '172px',
        marginTop: '5px',
        padding: '5px',
    },
});
export const Composer = styled('div', {
    base: {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        margin: '0 7px 8px',
        padding: '5px 7px',
        border: '1px solid #ffffff12',
        borderRadius: '6px',
        background: '#303036',
        color: '#ababba',
        fontSize: '9px',
        '& svg:last-child': { marginLeft: 'auto' },
    },
});

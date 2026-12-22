import { styled } from '@panda/jsx';

export const Dock = styled('div', {
    base: {
        display: 'flex',
        gap: '5px',
        padding: '4px 6px',
        background: '#15151cd9',
        borderRadius: '4px',
        '&[data-compact]': { display: 'flex', gap: '3px', background: '#19191cba', padding: '2px 4px', borderRadius: '2px' },
    },
});

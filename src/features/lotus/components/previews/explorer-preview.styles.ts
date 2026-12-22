import { styled } from '@panda/jsx';

export const Breadcrumb = styled('p', {
    base: { margin: '0 0 16px', borderBottom: '1px solid #fff2', padding: '6px 4px 12px', fontSize: '11px' },
});
export const Folders = styled('div', {
    base: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px 0', textAlign: 'center', paddingTop: '16px' },
});
export const Folder = styled('span', {
    base: {
        _before: {
            content: '""',
            display: 'block',
            width: '48px',
            height: '36px',
            borderRadius: '4px',
            background: 'linear-gradient(#eda83b 24%, #ffda78 24%, #ffbf44)',
            clipPath: 'polygon(0 0, 40% 0, 50% 14%, 100% 14%, 100% 100%, 0 100%)',
            margin: '0 auto 8px',
        },
    },
});

import type { ReleaseState } from '../release';
import { Download, DownloadLink, Requirements } from './lotus-download.styles';

export function LotusDownload(props: { readonly release: ReleaseState }) {
    return (
        <Download>
            <DownloadLink href={props.release.latest.installerUrl}>
                <svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'>
                    <path d='M12 3v12m0 0 4-4m-4 4-4-4M5 21h14' />
                </svg>
                {props.release.status === 'ready' ? 'download for windows' : 'all releases'}
            </DownloadLink>
            <Requirements>windows 11 · 26h2 · x64</Requirements>
        </Download>
    );
}

import { AppIcon } from '../app-icon';
import type { LotusApp } from '../types';
import { SteamSplash } from './steam-preview.styles';

export function SteamPreview(props: { readonly app: LotusApp }) {
    return (
        <SteamSplash>
            <AppIcon name={props.app.name} src={props.app.icon} size={52} />
        </SteamSplash>
    );
}

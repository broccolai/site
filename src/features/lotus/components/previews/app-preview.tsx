import type { LotusApp } from '../types';
import { DiscordPreview } from './discord-preview';
import { ExplorerPreview } from './explorer-preview';
import { ObsPreview } from './obs-preview';
import { SteamPreview } from './steam-preview';
import { ZenPreview } from './zen-preview';

const previews = {
    discord: DiscordPreview,
    explorer: ExplorerPreview,
    obs: ObsPreview,
    steam: SteamPreview,
    zen: ZenPreview,
};

export function AppPreview(props: { readonly app: LotusApp }) {
    const Preview = previews[props.app.id];
    return <Preview app={props.app} />;
}

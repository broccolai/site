import { For } from 'solid-js';
import { AppIcon } from '../app-icon';
import { previewApps } from '../preview-apps';
import { Dock } from './desktop-dock.styles';

export function DesktopDock(props: { readonly compact?: boolean }) {
    return (
        <Dock data-compact={props.compact ? '' : undefined}>
            <For each={previewApps}>{(app) => <AppIcon name={app.name} src={app.icon} size={props.compact ? 8 : 14} />}</For>
        </Dock>
    );
}

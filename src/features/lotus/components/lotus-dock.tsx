import { For, Show } from 'solid-js';
import { AppIcon } from './app-icon';
import { Dock, DockApps, DockButton, DockDivider, DockItem, RunningIndicator, SearchLauncher } from './lotus-dock.styles';
import type { LotusApp } from './types';
export interface LotusDockProps {
    readonly activeId?: string;
    readonly apps: readonly LotusApp[];
    readonly onActivate: (app: LotusApp) => void;
    readonly onOpenSearch: () => void;
}
export function LotusDock(props: LotusDockProps) {
    return (
        <Dock>
            <SearchLauncher>
                <DockButton type='button' aria-label='Open search' onClick={props.onOpenSearch}>
                    <AppIcon name='Lotus' src='/lotus/app-icons/lotus.svg' size={38} />
                </DockButton>
            </SearchLauncher>
            <DockDivider />
            <DockApps>
                <For each={props.apps} keyed={(app) => app.id}>
                    {(app) => (
                        <DockItem>
                            <DockButton
                                type='button'
                                data-app={app().id}
                                aria-label={app().name}
                                aria-pressed={props.activeId === app().id ? 'true' : 'false'}
                                title={app().name}
                                onClick={() => props.onActivate(app())}
                            >
                                <AppIcon name={app().name} src={app().icon} size={38} />
                            </DockButton>
                            <Show when={app().running}>
                                <RunningIndicator />
                            </Show>
                        </DockItem>
                    )}
                </For>
            </DockApps>
        </Dock>
    );
}

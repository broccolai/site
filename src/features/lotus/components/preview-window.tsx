import './discord-preview.css';
import './preview-window.css';
import { For, Match, Switch } from 'solid-js';
import { AppIcon } from './app-icon';
import { previewApps } from './preview-apps';
import { lotusSurface } from './surface.styles';
import type { LotusApp } from './types';

interface WindowProps {
    app: LotusApp;
    onMinimize: () => void;
    onClose: () => void;
}

export function PreviewWindow(props: WindowProps) {
    const app = props.app;
    return (
        <section class={[lotusSurface, 'lotus-window']} data-window='' aria-label={`${app.name} preview`} tabindex={-1}>
            <header>
                <AppIcon name={app.name} src={app.icon} size={17} />
                <strong>{app.name}</strong>
                <button type='button' aria-label='Minimize' onClick={props.onMinimize}>
                    <svg viewBox='0 0 16 16'>
                        <path d='M2 8h12' />
                    </svg>
                </button>
                <button type='button' aria-label='Close' onClick={props.onClose}>
                    <svg viewBox='0 0 16 16'>
                        <path d='M3 3l10 10M3 13 13 3' />
                    </svg>
                </button>
            </header>
            <div class='lotus-content' aria-hidden='true'>
                <Switch>
                    <Match when={app.id === 'obs'}>
                        <div class='lotus-monitor'>
                            <div>
                                <For each={previewApps}>{(item) => <AppIcon name={item.name} src={item.icon} size={14} />}</For>
                            </div>
                        </div>
                        <div class='lotus-studio'>
                            <div>
                                Scenes<span>Desktop</span>
                            </div>
                            <div>
                                Audio Mixer<small>Desktop Audio</small>
                                <i />
                                <small>Mic / Aux</small>
                                <i />
                            </div>
                        </div>
                    </Match>
                    <Match when={app.id === 'explorer'}>
                        <p>Home　 /　 Quick access</p>
                        <div class='lotus-folders'>
                            <For each={['Desktop', 'Downloads', 'Documents', 'Pictures', 'Music', 'Videos']}>
                                {(name) => <span>{name}</span>}
                            </For>
                        </div>
                    </Match>
                    <Match when={app.id === 'discord'}>
                        <DiscordPreview />
                    </Match>
                    <Match when={app.id === 'steam'}>
                        <div class='lotus-steam'>
                            <AppIcon name={app.name} src={app.icon} size={52} />
                        </div>
                    </Match>
                    <Match when={app.id === 'zen'}>
                        <div class='lotus-browser'>
                            <AppIcon name='Zen' src={app.icon} size={52} />
                            <span>Search the web</span>
                        </div>
                    </Match>
                </Switch>
            </div>
        </section>
    );
}

function DiscordPreview() {
    return (
        <div class='lotus-discord'>
            <div class='dc-servers'>
                <AppIcon name='Discord' src='/lotus/app-icons/discord.png' size={24} />
                <div class='dc-server' />
                <div class='dc-forest' />
                <div class='dc-sunset' />
                <span>+</span>
            </div>
            <div class='dc-channels'>
                <div class='dc-heading'>
                    lotus{' '}
                    <svg viewBox='0 0 16 16'>
                        <path d='m3 6 5 5 5-5' />
                    </svg>
                </div>
                <small>text channels</small>
                <div>general</div>
                <div class='dc-selected'>desktops</div>
                <div>music</div>
                <small>voice channels</small>
                <div class='dc-voice'>
                    <svg viewBox='0 0 16 16'>
                        <path d='M2 6h3l4-3v10l-4-3H2zM11 6q2 2 0 4m2-6q4 4 0 8' />
                    </svg>
                    lounge
                </div>
            </div>
            <footer class='dc-user'>
                <i class='dc-broccoli' />
                broccoli
            </footer>
            <div class='dc-chat'>
                <div class='dc-conversation'>
                    <div class='dc-heading'>
                        desktops
                        <svg viewBox='0 0 16 16'>
                            <path d='M4 2h8M5 2v5l-2 3h10l-2-3V2M8 10v4' />
                        </svg>
                    </div>
                    <div class='dc-message'>
                        <i class='dc-broccoli' />
                        <div>
                            <b>broccoli</b> <time>19:42</time>
                            <div>new setup</div>
                            <div class='dc-attachment'>
                                <div class='dc-mini-dock'>
                                    <For each={previewApps}>{(item) => <AppIcon name={item.name} src={item.icon} size={8} />}</For>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class='dc-message'>
                        <i class='dc-vampirina' />
                        <div>
                            <b>vampirina</b> <time>19:43</time>
                            <div>what dock is that?</div>
                        </div>
                    </div>
                </div>
                <div class='dc-compose'>
                    <svg viewBox='0 0 16 16'>
                        <circle cx='8' cy='8' r='7' />
                        <path d='M4 8h8M8 4v8' />
                    </svg>
                    Message #desktops
                    <svg viewBox='0 0 16 16'>
                        <circle cx='8' cy='8' r='7' />
                        <path d='M5 6h1m4 0h1M5 9q3 5 6 0' />
                    </svg>
                </div>
            </div>
        </div>
    );
}

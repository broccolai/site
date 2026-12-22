import { createMemo, createSignal, Show } from 'solid-js';
import { filterApps } from './interaction';
import { createLocalTime } from './local-time';
import { LotusDock } from './lotus-dock';
import { AppSlot, Desktop } from './lotus-preview.styles';
import { LotusSearch } from './lotus-search';
import { previewApps } from './preview-apps';
import { PreviewWindow } from './preview-window';
import { AppPreview } from './previews/app-preview';
import type { LotusApp } from './types';

function animateOpen(panel: HTMLElement, target: HTMLButtonElement) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const from = panel.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    const scale = panel.offsetWidth / from.width;
    const x = (to.left + to.width / 2 - from.left - from.width / 2) * scale;
    const y = (to.top + to.height / 2 - from.top - from.height / 2) * scale;
    panel.animate(
        [
            { transform: `translate(${x}px,${y}px) scale(.09)`, opacity: 0 },
            { transform: 'none', opacity: 1 },
        ],
        { duration: 220, easing: 'cubic-bezier(.2,.8,.25,1)' },
    );
}

export function LotusPreview() {
    const time = createLocalTime();
    const [query, setQuery] = createSignal('');
    const [active, setActive] = createSignal<LotusApp | undefined>(undefined);
    const [running, setRunning] = createSignal<ReadonlySet<string>>(new Set());
    let root!: HTMLFieldSetElement;
    let searchInput: HTMLInputElement | undefined;
    const apps = createMemo(() => previewApps.map((app) => ({ ...app, running: running().has(app.id) })));
    const results = createMemo(() => filterApps(apps(), query()));
    const [selectedId, setSelectedId] = createSignal<string | undefined>((previous) => {
        const currentResults = results();
        return currentResults.some((app) => app.id === previous) ? previous : currentResults[0]?.id;
    });

    const icon = (app: LotusApp) => root.querySelector<HTMLButtonElement>(`[data-app="${app.id}"]`);
    const minimize = () => {
        const app = active();
        if (!app) return;
        setActive(undefined);
        icon(app)?.focus({ preventScroll: true });
    };

    const close = () => {
        const app = active();
        if (!app) return;
        setRunning((previous) => {
            const next = new Set(previous);
            next.delete(app.id);
            return next;
        });
        minimize();
    };

    const activate = (app: LotusApp) => {
        if (active()?.id === app.id) return minimize();
        setRunning((previous) => new Set([...previous, app.id]));
        setActive(app);
        setQuery('');
        setSelectedId(app.id);
        requestAnimationFrame(() => {
            if (active() !== app || !root.isConnected) return;
            const panel = root.querySelector<HTMLElement>('[data-window]');
            const target = icon(app);
            panel?.focus({ preventScroll: true });
            if (panel && target) animateOpen(panel, target);
        });
    };

    return (
        <Desktop
            aria-label='Interactive desktop'
            ref={(element) => (root = element)}
            onKeyDown={(event) => {
                if (event.key === 'Escape' && active()) {
                    event.preventDefault();
                    minimize();
                }
            }}
        >
            <AppSlot style={{ 'min-height': `${7.25 + previewApps.length * 3.625}rem` }}>
                <Show
                    when={active()}
                    keyed
                    fallback={
                        <LotusSearch
                            apps={results()}
                            query={query()}
                            selectedId={selectedId()}
                            onQueryChange={setQuery}
                            onSelect={setSelectedId}
                            onActivate={activate}
                            inputRef={(input) => (searchInput = input)}
                            time={time()}
                        />
                    }
                >
                    {(app) => (
                        <PreviewWindow app={app} onMinimize={minimize} onClose={close}>
                            <AppPreview app={app} />
                        </PreviewWindow>
                    )}
                </Show>
            </AppSlot>
            <LotusDock
                apps={apps()}
                activeId={active()?.id}
                onActivate={activate}
                onOpenSearch={() => {
                    setActive(undefined);
                    setQuery('');
                    requestAnimationFrame(() => searchInput?.focus());
                }}
            />
        </Desktop>
    );
}

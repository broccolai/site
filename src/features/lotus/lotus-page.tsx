import './lotus-fonts.css';
import { createSignal, For, onSettled } from 'solid-js';
import { LotusChangelog } from './components/lotus-changelog';
import { LotusPreview } from './components/lotus-preview';
import {
    downloadLink,
    lotusBrand,
    lotusCopy,
    lotusDemo,
    lotusFooter,
    lotusFooterButton,
    lotusFooterLink,
    lotusFooterLinks,
    lotusHeader,
    lotusHeadline,
    lotusMiddle,
    lotusPage,
    lotusPanel,
    lotusPanelContent,
    lotusShell,
    lotusStage,
    lotusTrack,
    swatches,
} from './lotus-page.styles';
import { createReleases, repositoryUrl } from './release';

const themes = [
    { name: 'bloom', image: 'main-desktop-wallpaper.avif', accent: '#ffb6bc', glass: '34 26 36' },
    // Dave Hoefler, https://unsplash.com/photos/od287vQyufw
    { name: 'mist', image: 'mist.avif', accent: '#adeddc', glass: '12 35 40' },
    // Daniel Sessler, https://unsplash.com/photos/BoGbv69zXco
    { name: 'dusk', image: 'dusk.avif', accent: '#ffd09e', glass: '46 27 38' },
];

export default function LotusPage() {
    const [theme, setTheme] = createSignal(themes[0]);
    const releases = createReleases();
    const [activePanel, setActivePanel] = createSignal(1);
    let container: HTMLDivElement | undefined;
    let header: HTMLElement | undefined;
    let footer: HTMLElement | undefined;
    onSettled(() => {
        const updateSize = () => {
            container?.style.setProperty('--lotus-header-height', `${header?.offsetHeight ?? 0}px`);
            container?.style.setProperty('--lotus-footer-height', `${footer?.offsetHeight ?? 0}px`);
        };
        const onScroll = () => {
            const element = container;
            if (!element?.clientHeight) return;
            setActivePanel(Math.min(2, Math.max(1, Math.round(element.scrollTop / element.clientHeight) + 1)));
        };
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.defaultPrevented || event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
            if (event.target instanceof Element) {
                if (event.target.closest('a, button, input, select, textarea, [contenteditable="true"]')) return;
                for (let element: Element | null = event.target; element && element !== container; element = element.parentElement) {
                    if (element.scrollHeight > element.clientHeight && /auto|scroll/.test(getComputedStyle(element).overflowY)) return;
                }
            }
            if (event.key === 'ArrowDown' || event.key === 'PageDown') {
                event.preventDefault();
                container?.scrollTo({
                    top: container.clientHeight,
                    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
                });
            } else if (event.key === 'ArrowUp' || event.key === 'PageUp') {
                event.preventDefault();
                container?.scrollTo({
                    top: 0,
                    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
                });
            }
        };
        const observer = new ResizeObserver(updateSize);
        window.addEventListener('keydown', onKeyDown);
        container?.addEventListener('scroll', onScroll, { passive: true });
        if (header) observer.observe(header);
        if (footer) observer.observe(footer);
        updateSize();
        return () => {
            window.removeEventListener('keydown', onKeyDown);
            container?.removeEventListener('scroll', onScroll);
            observer.disconnect();
        };
    });

    return (
        <main
            class={lotusPage}
            style={{ '--wallpaper': `url("/lotus/${theme().image}")`, '--glass': theme().glass, '--preview-accent': theme().accent }}
        >
            <header ref={(element) => (header = element)} class={[lotusShell, lotusHeader]}>
                <a class={lotusBrand} href='/lotus'>
                    <img src='/lotus/lotus.png' alt='' width='28' height='28' />
                    lotus
                </a>
                <div style={{ display: 'grid', 'justify-items': 'center', gap: '5px' }}>
                    <a class={downloadLink} href={releases().latest.installerUrl}>
                        <svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'>
                            <path d='M12 3v12m0 0 4-4m-4 4-4-4M5 21h14' />
                        </svg>
                        {releases().status === 'ready' ? 'download for windows' : 'all releases'}
                    </a>
                    <small style={{ 'font-size': '11px' }}>windows 11 · 26h2 · x64</small>
                </div>
            </header>
            <div class={lotusMiddle} ref={(element) => (container = element)}>
                <div class={lotusTrack}>
                    <section class={lotusPanel} inert={activePanel() === 2}>
                        <div class={lotusPanelContent}>
                            <div class={lotusStage}>
                                <div class={lotusCopy}>
                                    <h1 class={lotusHeadline}>
                                        a new shell
                                        <br />
                                        for windows.
                                    </h1>
                                    <fieldset class={swatches} aria-label='Desktop wallpaper'>
                                        <For each={themes}>
                                            {(option) => (
                                                <button
                                                    type='button'
                                                    title={option.name}
                                                    aria-label={option.name}
                                                    aria-pressed={theme() === option ? 'true' : 'false'}
                                                    style={{ 'background-image': `url("/lotus/${option.image}")` }}
                                                    onClick={() => setTheme(option)}
                                                />
                                            )}
                                        </For>
                                    </fieldset>
                                </div>
                                <div class={lotusDemo}>
                                    <LotusPreview />
                                </div>
                            </div>
                        </div>
                    </section>
                    <section class={lotusPanel} inert={activePanel() === 1}>
                        <LotusChangelog releases={releases().releases} status={releases().status} />
                    </section>
                </div>
            </div>
            <footer ref={(element) => (footer = element)} class={[lotusShell, lotusFooter]}>
                <button
                    class={lotusFooterButton}
                    type='button'
                    onClick={() =>
                        container?.scrollTo({
                            top: activePanel() === 1 ? container.clientHeight : 0,
                            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
                        })
                    }
                >
                    {activePanel() === 1
                        ? `${releases().latest.version ? `${releases().latest.version} · ` : ''}what’s new ↓`
                        : 'back to demo ↑'}
                </button>
                <nav class={lotusFooterLinks}>
                    <a class={lotusFooterLink} href={repositoryUrl}>
                        github
                    </a>
                </nav>
            </footer>
        </main>
    );
}

import '@/shared/styles/fraunces.css';
import { createSignal, onSettled } from 'solid-js';
import { LotusChangelog } from './components/lotus-changelog';
import { LotusDownload } from './components/lotus-download';
import { LotusPreview } from './components/lotus-preview';
import { themes } from './components/themes';
import { WallpaperPicker } from './components/wallpaper-picker';
import {
    Introduction,
    LotusBrand,
    LotusDemo,
    LotusFooter,
    LotusFooterButton,
    LotusFooterLink,
    LotusFooterLinks,
    LotusHeader,
    LotusHeadline,
    LotusPanel,
    LotusPanelContent,
    LotusStage,
    LotusTrack,
    Page,
    PanelScroller,
} from './lotus-page.styles';
import { createReleases, repositoryUrl } from './release';

function ownsKeyboardInput(target: EventTarget | null, container: HTMLDivElement | undefined) {
    if (!(target instanceof Element)) {
        return false;
    }
    if (target.closest('a, button, input, select, textarea, [contenteditable="true"]')) {
        return true;
    }
    for (let element: Element | null = target; element && element !== container; element = element.parentElement) {
        if (element.scrollHeight > element.clientHeight && /auto|scroll/.test(getComputedStyle(element).overflowY)) {
            return true;
        }
    }
    return false;
}

function scrollToPanel(container: HTMLDivElement | undefined, panel: number, reducedMotion: boolean) {
    if (!container) {
        return;
    }
    container.scrollTo({ top: panel * container.clientHeight, behavior: reducedMotion ? 'instant' : 'smooth' });
}

function handlePanelKey(event: KeyboardEvent, container: HTMLDivElement | undefined) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    switch (event.key) {
        case 'ArrowDown':
        case 'PageDown':
            event.preventDefault();
            scrollToPanel(container, 1, reducedMotion);
            return;
        case 'ArrowUp':
        case 'PageUp':
            event.preventDefault();
            scrollToPanel(container, 0, reducedMotion);
            return;
    }
}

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
            if (event.defaultPrevented || event.repeat || event.ctrlKey || event.metaKey || event.altKey) {
                return;
            }
            if (ownsKeyboardInput(event.target, container)) {
                return;
            }
            handlePanelKey(event, container);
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
        <Page style={{ '--wallpaper': `url("/lotus/${theme().image}")`, '--glass': theme().glass, '--preview-accent': theme().accent }}>
            <LotusHeader ref={(element) => (header = element)}>
                <LotusBrand href='/lotus'>
                    <img src='/lotus/lotus.png' alt='' width='28' height='28' />
                    lotus
                </LotusBrand>
                <LotusDownload release={releases()} />
            </LotusHeader>
            <PanelScroller ref={(element) => (container = element)}>
                <LotusTrack>
                    <LotusPanel inert={activePanel() === 2}>
                        <LotusPanelContent>
                            <LotusStage>
                                <Introduction>
                                    <LotusHeadline>
                                        a new shell
                                        <br />
                                        for windows.
                                    </LotusHeadline>
                                    <WallpaperPicker theme={theme()} onSelect={setTheme} />
                                </Introduction>
                                <LotusDemo>
                                    <LotusPreview />
                                </LotusDemo>
                            </LotusStage>
                        </LotusPanelContent>
                    </LotusPanel>
                    <LotusPanel inert={activePanel() === 1}>
                        <LotusChangelog releases={releases().releases} status={releases().status} />
                    </LotusPanel>
                </LotusTrack>
            </PanelScroller>
            <LotusFooter ref={(element) => (footer = element)}>
                <LotusFooterButton
                    type='button'
                    onClick={() =>
                        scrollToPanel(container, activePanel() === 1 ? 1 : 0, window.matchMedia('(prefers-reduced-motion: reduce)').matches)
                    }
                >
                    {activePanel() === 1
                        ? `${releases().latest.version ? `${releases().latest.version} · ` : ''}what’s new ↓`
                        : 'back to demo ↑'}
                </LotusFooterButton>
                <LotusFooterLinks>
                    <LotusFooterLink href={repositoryUrl}>github</LotusFooterLink>
                </LotusFooterLinks>
            </LotusFooter>
        </Page>
    );
}

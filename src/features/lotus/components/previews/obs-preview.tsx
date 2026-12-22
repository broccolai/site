import { DesktopDock } from './desktop-dock';
import { AudioSource, Level, Monitor, Panel, Scene, Studio } from './obs-preview.styles';

export function ObsPreview() {
    return (
        <>
            <Monitor>
                <DesktopDock />
            </Monitor>
            <Studio>
                <Panel>
                    Scenes<Scene>Desktop</Scene>
                </Panel>
                <Panel>
                    Audio Mixer
                    <AudioSource>Desktop Audio</AudioSource>
                    <Level />
                    <AudioSource>Mic / Aux</AudioSource>
                    <Level data-mic='' />
                </Panel>
            </Studio>
        </>
    );
}

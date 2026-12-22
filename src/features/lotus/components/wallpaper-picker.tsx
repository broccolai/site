import { For } from 'solid-js';
import { type LotusTheme, themes } from './themes';
import { Swatch, Swatches } from './wallpaper-picker.styles';

interface WallpaperPickerProps {
    readonly theme: LotusTheme;
    readonly onSelect: (theme: LotusTheme) => void;
}

export function WallpaperPicker(props: WallpaperPickerProps) {
    return (
        <Swatches aria-label='Desktop wallpaper'>
            <For each={themes}>
                {(option) => (
                    <Swatch
                        type='button'
                        title={option.name}
                        aria-label={option.name}
                        aria-pressed={props.theme === option ? 'true' : 'false'}
                        style={{ 'background-image': `url("/lotus/${option.image}")` }}
                        onClick={() => props.onSelect(option)}
                    />
                )}
            </For>
        </Swatches>
    );
}

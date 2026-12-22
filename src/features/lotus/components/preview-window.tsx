import type { JSX } from '@solidjs/web';
import { AppIcon } from './app-icon';
import { WindowButton, WindowContent, WindowFrame, WindowHeader, WindowIcon, WindowTitle } from './preview-window.styles';
import type { LotusApp } from './types';

interface WindowProps {
    readonly app: LotusApp;
    readonly onMinimize: () => void;
    readonly onClose: () => void;
    readonly children: JSX.Element;
}

export function PreviewWindow(props: WindowProps) {
    return (
        <WindowFrame data-window='' aria-label={`${props.app.name} preview`} tabindex={-1}>
            <WindowHeader>
                <AppIcon name={props.app.name} src={props.app.icon} size={17} />
                <WindowTitle>{props.app.name}</WindowTitle>
                <WindowButton type='button' aria-label='Minimize' onClick={props.onMinimize}>
                    <WindowIcon viewBox='0 0 16 16'>
                        <path d='M2 8h12' />
                    </WindowIcon>
                </WindowButton>
                <WindowButton type='button' aria-label='Close' onClick={props.onClose}>
                    <WindowIcon viewBox='0 0 16 16'>
                        <path d='M3 3l10 10M3 13 13 3' />
                    </WindowIcon>
                </WindowButton>
            </WindowHeader>
            <WindowContent aria-hidden='true'>{props.children}</WindowContent>
        </WindowFrame>
    );
}

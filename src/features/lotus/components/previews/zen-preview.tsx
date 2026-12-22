import { AppIcon } from '../app-icon';
import type { LotusApp } from '../types';
import { AddressBar, Browser } from './zen-preview.styles';

export function ZenPreview(props: { readonly app: LotusApp }) {
    return (
        <Browser>
            <AppIcon name={props.app.name} src={props.app.icon} size={52} />
            <AddressBar>Search the web</AddressBar>
        </Browser>
    );
}

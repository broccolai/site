import { For } from 'solid-js';
import { Breadcrumb, Folder, Folders } from './explorer-preview.styles';

const folders = ['Desktop', 'Downloads', 'Documents', 'Pictures', 'Music', 'Videos'];

export function ExplorerPreview() {
    return (
        <>
            <Breadcrumb>Home　 /　 Quick access</Breadcrumb>
            <Folders>
                <For each={folders}>{(name) => <Folder>{name}</Folder>}</For>
            </Folders>
        </>
    );
}

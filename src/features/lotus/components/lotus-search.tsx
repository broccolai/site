import { For } from 'solid-js';
import { AppIcon } from './app-icon';
import { moveSelection } from './interaction';
import {
    Clock,
    EmptyResults,
    FooterLabel,
    IconColumn,
    ResultList,
    ResultName,
    ResultRow,
    SearchFooter,
    SearchGlyph,
    SearchInput,
    SearchPanel,
    SearchQuery,
} from './lotus-search.styles';
import type { LotusApp } from './types';
export interface LotusSearchProps {
    readonly apps: readonly LotusApp[];
    readonly query: string;
    readonly selectedId?: string;
    readonly onQueryChange: (query: string) => void;
    readonly onSelect: (id: string) => void;
    readonly onActivate: (app: LotusApp) => void;
    readonly inputRef?: (input: HTMLInputElement) => void;
    readonly time?: string;
}

function selectAdjacent(props: LotusSearchProps, direction: 1 | -1) {
    const next = moveSelection(props.apps, props.selectedId, direction);
    if (next) {
        props.onSelect(next);
    }
}

function activateSelected(props: LotusSearchProps) {
    const app = props.apps.find((candidate) => candidate.id === props.selectedId);
    if (app) {
        props.onActivate(app);
    }
}

export function LotusSearch(props: LotusSearchProps) {
    const handleKeyDown = (event: KeyboardEvent) => {
        if (event.isComposing || event.ctrlKey || event.metaKey || event.altKey) {
            return;
        }
        switch (event.key) {
            case 'ArrowDown':
                event.preventDefault();
                selectAdjacent(props, 1);
                break;
            case 'ArrowUp':
                event.preventDefault();
                selectAdjacent(props, -1);
                break;
            case 'Enter':
                event.preventDefault();
                activateSelected(props);
                break;
            case 'Escape':
                if (props.query) {
                    event.preventDefault();
                    props.onQueryChange('');
                }
                break;
        }
    };
    return (
        <SearchPanel>
            <SearchQuery>
                <SearchGlyph />
                <SearchInput
                    ref={props.inputRef}
                    type='text'
                    aria-label='Search demo apps'
                    placeholder='try searching for obs'
                    value={props.query}
                    autocomplete='off'
                    spellcheck={false}
                    onInput={(event) => props.onQueryChange(event.currentTarget.value)}
                    onKeyDown={handleKeyDown}
                />
            </SearchQuery>
            <ResultList>
                <For each={props.apps} keyed={(app) => app.id} fallback={<EmptyResults>No applications found</EmptyResults>}>
                    {(app) => (
                        <ResultRow
                            type='button'
                            tabindex={-1}
                            data-selected={app().id === props.selectedId ? 'true' : 'false'}
                            onMouseDown={(event) => event.preventDefault()}
                            onClick={() => {
                                props.onSelect(app().id);
                                props.onActivate(app());
                            }}
                        >
                            <IconColumn>
                                <AppIcon name={app().name} src={app().icon} size={26} />
                            </IconColumn>
                            <ResultName>{app().name}</ResultName>
                        </ResultRow>
                    )}
                </For>
            </ResultList>
            <SearchFooter>
                <FooterLabel>lotus</FooterLabel>
                <Clock>{props.time}</Clock>
            </SearchFooter>
        </SearchPanel>
    );
}

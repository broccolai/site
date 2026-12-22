import { For, Show } from 'solid-js';
import type { Release } from '@/shared/lotus-release';
import {
    ChangelogBadge,
    ChangelogContent,
    ChangelogDate,
    ChangelogFallback,
    ChangelogRelease,
    ChangelogReleaseHeader,
    ChangelogReleaseTitle,
    ChangelogSurface,
    ChangelogTitle,
    ReleaseItem,
    ReleaseParagraph,
} from './lotus-changelog.styles';

const prefixes = new Set(['new', 'improved', 'fix']);

interface ChangelogParagraph {
    readonly kind: 'paragraph';
    readonly text: string;
}
interface ChangelogItem {
    readonly kind: 'item';
    readonly text: string;
    readonly prefix?: string;
}
type ChangelogBlock = ChangelogParagraph | ChangelogItem;

function parseBullet(text: string): ChangelogItem {
    const match = text.match(/^([a-z]+):\s*(.*)$/i);
    const prefix = match?.[1]?.toLowerCase();
    const recognizedPrefix = prefix && prefixes.has(prefix) ? prefix : undefined;
    return {
        kind: 'item',
        text: recognizedPrefix && match ? match[2] : text,
        ...(recognizedPrefix ? { prefix: recognizedPrefix } : {}),
    };
}

function renderBlock(block: ChangelogBlock) {
    if (block.kind === 'paragraph') return <ReleaseParagraph>{block.text}</ReleaseParagraph>;
    return (
        <ReleaseItem data-unprefixed={block.prefix ? undefined : ''}>
            <Show when={block.prefix}>{(prefix) => <ChangelogBadge>{prefix()}</ChangelogBadge>}</Show>
            <span>{block.text}</span>
        </ReleaseItem>
    );
}

function parseChangelog(body: string): readonly ChangelogBlock[] {
    const blocks: ChangelogBlock[] = [];
    let paragraph: string[] = [];
    let item: ChangelogItem | undefined;
    const flushParagraph = () => {
        if (paragraph.length > 0) {
            blocks.push({ kind: 'paragraph', text: paragraph.join('\n') });
        }
        paragraph = [];
    };
    const flushItem = () => {
        if (item) {
            blocks.push(item);
        }
        item = undefined;
    };
    const appendContinuation = (line: string) => {
        if (item) {
            item = { ...item, text: `${item.text}\n${line.trimEnd()}` };
            return;
        }
        paragraph.push(line);
    };
    for (const line of body.replaceAll('\r\n', '\n').split('\n')) {
        if (!line.trim()) {
            flushItem();
            flushParagraph();
            continue;
        }
        const bullet = line.match(/^\s*-\s+(.*)$/);
        if (bullet) {
            flushParagraph();
            flushItem();
            item = parseBullet(bullet[1]);
        } else {
            appendContinuation(line);
        }
    }
    flushItem();
    flushParagraph();
    return blocks;
}

function formatDate(value: string) {
    if (!value) return '';
    const date = new Date(value);
    return Number.isNaN(date.valueOf()) ? '' : new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(date);
}

export interface LotusChangelogProps {
    readonly releases: readonly Release[];
    readonly status: 'loading' | 'ready' | 'error';
}

export function LotusChangelog(props: LotusChangelogProps) {
    return (
        <ChangelogSurface>
            <ChangelogTitle>changelog</ChangelogTitle>
            <ChangelogContent>
                <Show when={props.status === 'loading'}>
                    <ChangelogFallback>loading release notes…</ChangelogFallback>
                </Show>
                <Show when={props.status === 'error'}>
                    <ChangelogFallback>release notes are unavailable right now.</ChangelogFallback>
                </Show>
                <Show when={!props.releases.length && props.status === 'ready'}>
                    <ChangelogFallback>no release notes are available.</ChangelogFallback>
                </Show>
                <For each={props.releases}>
                    {(release) => {
                        const blocks = parseChangelog(release.body);
                        return (
                            <ChangelogRelease>
                                <ChangelogReleaseHeader>
                                    <ChangelogReleaseTitle>{release.version}</ChangelogReleaseTitle>
                                    <Show when={formatDate(release.publishedAt)}>{(date) => <ChangelogDate>{date()}</ChangelogDate>}</Show>
                                </ChangelogReleaseHeader>
                                <Show
                                    when={blocks.length}
                                    fallback={<ChangelogFallback>no release notes for this version.</ChangelogFallback>}
                                >
                                    <For each={blocks}>{(block) => renderBlock(block)}</For>
                                </Show>
                            </ChangelogRelease>
                        );
                    }}
                </For>
            </ChangelogContent>
        </ChangelogSurface>
    );
}

import type { Release } from '../../src/shared/lotus-release';

interface GitHubRelease {
    tag_name: string;
    html_url: string;
    body: string | null;
    published_at: string | null;
    draft: boolean;
    assets: { name: string; browser_download_url: string; state: string }[];
}

const upstreamHeaders = () => {
    const token = process.env.LOTUS_GITHUB_TOKEN;
    return { Accept: 'application/vnd.github+json', ...(token ? { Authorization: `Bearer ${token}` } : {}) };
};

function publishedInstaller(release: GitHubRelease): Release[] {
    const version = release.tag_name;
    if (release.draft || !release.published_at || !/^v2\.\d+\.\d+(-pre\.\d+)?$/.test(version)) return [];
    const installer = release.assets.find(
        (asset) => asset.state === 'uploaded' && asset.name === `lotus-${version}-windows-x86_64-setup.exe`,
    );
    if (!installer?.browser_download_url) return [];
    return [
        {
            version,
            releaseUrl: release.html_url,
            installerUrl: installer.browser_download_url,
            body: release.body ?? '',
            publishedAt: release.published_at,
        },
    ];
}

// GitHub can return older prereleases first. A final release outranks every preview of the same version.
function newestFirst(a: Release, b: Release) {
    const [, minorA, patchA, preA = Number.POSITIVE_INFINITY] = a.version
        .slice(1)
        .split(/\.|-pre\./)
        .map(Number);
    const [, minorB, patchB, preB = Number.POSITIVE_INFINITY] = b.version
        .slice(1)
        .split(/\.|-pre\./)
        .map(Number);
    return minorB - minorA || patchB - patchA || preB - preA || 0;
}

export async function GET() {
    try {
        const response = await fetch('https://api.github.com/repos/broccolai/lotus/releases?per_page=100', {
            headers: upstreamHeaders(),
            signal: AbortSignal.timeout(8000),
        });
        if (!response.ok) throw new Error('GitHub request failed');
        const data: GitHubRelease[] = await response.json();
        const releases = data.flatMap(publishedInstaller).sort(newestFirst).slice(0, 10);
        if (!releases.length) throw new Error('Missing Lotus installer');
        return Response.json(
            { latest: releases[0], releases },
            {
                headers: {
                    'Cache-Control': 'public, max-age=0, must-revalidate',
                    'Vercel-CDN-Cache-Control': 'public, max-age=300, stale-while-revalidate=3600',
                },
            },
        );
    } catch {
        return Response.json({ error: 'Release information is unavailable.' }, { status: 502, headers: { 'Cache-Control': 'no-store' } });
    }
}

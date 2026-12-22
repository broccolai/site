import type { LotusApp } from './types';

export const previewApps: readonly LotusApp[] = [
    { id: 'zen', name: 'Zen', icon: '/lotus/app-icons/zen.png' },
    { id: 'steam', name: 'Steam', icon: '/lotus/app-icons/steam.png' },
    { id: 'obs', name: 'OBS Studio', icon: '/lotus/app-icons/obs.png' },
    { id: 'explorer', name: 'File Explorer', icon: '/lotus/app-icons/explorer.png' },
    { id: 'discord', name: 'Discord', icon: '/lotus/app-icons/discord.png' },
] as const satisfies readonly LotusApp[];

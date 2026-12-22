export const themes = [
    { name: 'bloom', image: 'main-desktop-wallpaper.avif', accent: '#ffb6bc', glass: '34 26 36' },
    // Dave Hoefler, https://unsplash.com/photos/od287vQyufw
    { name: 'mist', image: 'mist.avif', accent: '#adeddc', glass: '12 35 40' },
    // Daniel Sessler, https://unsplash.com/photos/BoGbv69zXco
    { name: 'dusk', image: 'dusk.avif', accent: '#ffd09e', glass: '46 27 38' },
];

export type LotusTheme = (typeof themes)[number];

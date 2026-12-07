const ALEXANDER = {
  name: 'Alexander Brunswig',
  avatar: 'https://github.com/NurKeinNeid.png?size=128',
  href: '/team#alexanderbrunswig',
  github: 'https://github.com/NurKeinNeid',
}

export const blogPosts = [
  {
    slug: '2026-12-07-december',
    title: 'December source update',
    excerpt:
      'December 2026 security patches, a rebuilt Pulse visualizer with new styles and a live preview, a glow around the dynamic island, resizable home-screen folders, and a Changelog app for following source changes.',
    date: '2026-12-07',
    readMinutes: 8,
    cover: '/img/5235948928266611628.jpg',
    coverAlt: 'DerpFest Pulse settings with a live dot-grid visualizer and the navbar target turned on',
    coverPair: [
      {
        src: '/img/5235948928266611628.jpg',
        alt: 'DerpFest Pulse settings with a live dot-grid visualizer and the navbar target turned on',
      },
      {
        src: '/img/5238200728080297644.jpg',
        alt: 'DerpFest About phone page showing the December 2026 security patch and a What\'s new button',
      },
    ],
    tags: ['Android 17', 'Pulse', 'Changelog'],
    author: ALEXANDER,
  },
  {
    slug: '2026-11-09-november',
    title: 'November source update',
    excerpt:
      'November 2026 security patches, a free-layout home screen ported from Miku UI, live updates and an in-call card in the dynamic island, word-timed Apple Music lyrics, and another round of launcher, shade, and GameSpace work.',
    date: '2026-11-09',
    readMinutes: 8,
    cover: '/img/5443064019490118932.jpg',
    coverAlt: 'DerpFest About phone page with the logo over the wallpaper and the November 2026 security patch',
    coverPair: [
      {
        src: '/img/video5443064019030161681-poster.jpg',
        alt: 'DerpFest home screen in free-layout mode, rotating an app icon off the grid',
      },
      {
        src: '/img/5443064019490118932.jpg',
        alt: 'DerpFest About phone page with the logo over the wallpaper and the November 2026 security patch',
      },
    ],
    tags: ['Android 17', 'Launcher', 'Dynamic Island'],
    author: ALEXANDER,
  },
  {
    slug: '2026-10-18-october',
    title: 'October source update',
    excerpt:
      'October 2026 security patches, synced lyrics on the dynamic island, dynamic bar, and lockscreen that light up word by word as the song plays, Now Playing for every device, a reworked dual shade, and a month of DerpLauncher fixes.',
    date: '2026-10-18',
    readMinutes: 7,
    cover: '/img/5359581606286402055.jpg',
    coverAlt: 'DerpFest lock screen with synced lyrics for Rockstar by LISA above the media player',
    coverPair: [
      {
        src: '/img/video5319249101253027048-poster.jpg',
        alt: 'DerpFest dynamic island expanded into a media card with a synced lyrics card below it',
      },
      {
        src: '/img/5359581606286402055.jpg',
        alt: 'DerpFest lock screen with synced lyrics for Rockstar by LISA above the media player',
      },
    ],
    tags: ['Android 17', 'Security', 'Lyrics'],
    author: ALEXANDER,
  },
  {
    slug: '2026-09-19-mid-september',
    title: 'Mid-September source update',
    excerpt:
      'September 2026 security patches, scene-container follow-through, more blur, rewritten color pickers, a gradient dual-shade QS status chip, HD and Wi-Fi standard icons, Pixel exclusives from Fundamental OS, a redesigned recovery, and a lockscreen clock that writes the time in words.',
    date: '2026-09-19',
    readMinutes: 10,
    cover: '/img/5267227113499075516.jpg',
    coverAlt: 'DerpFest lock screen with a text clock reading It’s Two Fifty Three',
    coverPair: [
      {
        src: '/img/5260283710454572854.jpg',
        alt: 'AOSP theme picker Clock sheet with the text clock selected, previewing It’s Seventeen Nineteen',
      },
      {
        src: '/img/5267227113499075516.jpg',
        alt: 'DerpFest lock screen with a text clock reading It’s Two Fifty Three',
      },
    ],
    tags: ['Android 17', 'Security', 'Source'],
    author: ALEXANDER,
  },
  {
    slug: '2026-09-07-android-17',
    title: 'DerpFest Android 17 source is here',
    excerpt:
      'The Android 17 tree is public. QPR2 color options on QPR0, native theming and wallpaper work, a finished QS layout editor, rebuilt style pickers, Qualcomm BoostFramework, and Smartspacer in DerpFest Launcher — ported from uwuAOSP’s Launcher3 integration.',
    date: '2026-09-07',
    readMinutes: 10,
    cover: '/img/5257988497111458123.jpg',
    coverAlt: 'DerpFest Android 17 color styles Neutral, Soft, Bright, and Bold',
    coverPair: [
      {
        src: '/img/5257988497111458122.jpg',
        alt: 'DerpFest Android 17 hue slider with a live lock screen and Quick Settings preview',
      },
      {
        src: '/img/5257988497111458123.jpg',
        alt: 'DerpFest Android 17 color styles Neutral, Soft, Bright, and Bold',
      },
    ],
    tags: ['Android 17', 'Theming', 'Source'],
    author: ALEXANDER,
  },
]

export function getPostBySlug(slug) {
  return blogPosts.find((post) => post.slug === slug)
}

export function getSortedPosts() {
  return [...blogPosts].sort((a, b) => (a.date < b.date ? 1 : -1))
}

export function formatPostDate(iso, style = 'short') {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', {
    month: style === 'long' ? 'long' : 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

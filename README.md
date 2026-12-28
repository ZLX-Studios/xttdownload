# XTTDOWNLOAD — download.xtt.one

The direct57 DOWNLOAD layer. Deliberately **not** under the direct name.
Separate repo, GitHub Pages custom domain `download.xtt.one` only
(CNAME `download` → `zlx-studios.github.io` in GoDaddy). Pages hostname-gate
to `download.xtt.one` and bounce every other host there (localhost exempt for dev).

## URL scheme

    download.xtt.one/public/direct:play/?name=paper-clash/x1.5release/device=android/instant.dl

- `/public/` — catalog of everything downloadable.
- `/public/direct:play/` — the download layer route. `direct:play` is a
  provenance tag: it tells XTT where the visitor came from.
- Query, slash form: `name=<game>/<version>/device=<android|windows|web>/instant.dl`
  - `instant.dl` = auto-start the download after a 1s countdown (cancellable).
  - Omit it for a normal landing page with a big DOWNLOAD button.
- Query, normal form also works:
  `?name=paper-clash&version=x1.5release&device=android&instant=1`
- Modifiers anywhere in query/hash: `direct:stormy` (default theme),
  `direct:null` (plain white). Swear slug works site-wide as usual.
- Unknown name/version/device → NO TARGET page. `soon: true` entries show an
  honest COMING SOON state instead of a fake button.

## Adding a download

Edit the `MANIFEST` object (same copy in `public/index.html` and
`public/direct:play/index.html` — keep them in sync, shithead):

```js
'my-game': {
  title: 'My Game', blurb: '...',
  versions: { 'v2': { label: 'v2', devices: {
    android: { url: 'https://…/my-game.apk', type: 'APK', size: '12 MB', action: 'DOWNLOAD APK' },
    windows: { soon: true, type: 'EXE', action: 'COMING SOON' }
  }}}
}
```

## Binary hosting

APK/EXE files are NOT in this repo (GitHub Pages snapshot pushes are text-only
and big binaries bloat the repo). Manifest URLs point at
`https://xtt.one/downloads/…` — parent decides: GitHub Release assets
(recommended: free, 2 GB/file, direct download URL, versioned) or files
committed to the xtt-one repo. If Release assets are used, swap the manifest
URLs to the release download links; nothing else changes.

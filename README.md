# XTTDOWNLOAD — download.xtt.one

The direct57 DOWNLOAD layer. Deliberately **not** under the direct name.
Separate repo, GitHub Pages custom domain `download.xtt.one` only
(CNAME `download` → `zlx-studios.github.io` in GoDaddy). Pages hostname-gate
to `download.xtt.one` and bounce every other host there (localhost exempt for dev).

## URL scheme

    download.xtt.one/public/direct:play/?name=paper-clash/x1.5release/device=android/instant.dl

- `/public/` — catalog of everything downloadable. Design matches XTTDOCS
  (black-and-white, slim `#191919` bar, sidebar dropdowns, light mode) with
  the plain XTT logo centered, not the Docs logo.
- Provenance routes — `direct:` tells the downloader where the download
  comes from. NOT everything is direct:play:
  - `/public/direct:play/` — games, from XTTPLAY.
  - `/public/direct:sunset/` — from XTT.ONE (Sunset is the name of the XTT
    website). The XTT App lives here, not under XTTPLAY.
  - `/public/direct:docs/` — from XTTDOCS (PDFs).
  Wrong route for a file still resolves, but the page notes the real source.
- Half-baked mode: a download link missing name or device renders sharp
  corners, no sidebar, unfinished on purpose. Toggling light mode 5 times
  within 3 seconds toggles it site-wide for the session
  (`okay. half baked mode. happy?`); 5 more toggles or `?baked=full` clears.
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

Edit the `MANIFEST` object (same copy in `public/index.html` and all three
`public/direct:*/index.html` route pages — keep them in sync, shithead.
Each entry needs `provenance: 'direct:play'|'direct:sunset'|'direct:docs'`):

```js
'my-game': {
  title: 'My Game', provenance: 'direct:play', blurb: '...',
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

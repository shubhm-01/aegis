# Hosting

AEGIS is a static browser game. Build it with Node.js 24:

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm run build
```

The release is written to `dist/AEGIS.html`. For a static host that serves its root as
`index.html`, copy the release to that name:

```sh
cp dist/AEGIS.html dist/index.html
```

The Cloudflare Pages project `aegis-flight-game` is connected to this repository's
`main` branch. It runs the commands above and publishes `dist/`. Every push to
`main` triggers a production deployment; pull requests create preview deployments.

The game is self-contained in the generated HTML. Keep `test/diagnostics.html` local;
it exposes testing controls and is not part of the release.

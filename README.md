# c0re site

The website at https://www.c0re.com. The home page presents the c0re strength
iPhone app. The site also hosts support and policy pages for other c0re apps,
and the link pages that open songs and playlists in Osca.

## Pages

| Path | What it is |
| --- | --- |
| `/` | c0re strength home page |
| `/beta` | Temporary redirect to the public c0re strength TestFlight invite. Update `app/beta/route.ts` if the link changes. |
| `/strength/support` | c0re strength support |
| `/strength/privacy` | c0re strength privacy policy |
| `/support` | Support for all apps (`#strength`, `#osca`, `#c0re-focus`) |
| `/privacy-policy` | Privacy policies (`#strength`, `#osca`, `#c0re-focus`) |
| `/terms-of-service` | C0RE Focus terms |
| `/osca/song`, `/osca/playlist` | Osca link pages, served from `public/osca` |
| `/.well-known/apple-app-site-association` | Osca universal links |

Other apps link to these paths and anchors, so keep them when editing.
Old paths from the previous site (`/about`, `/changelog`, `/signin`, `/signup`,
`/reset-password`) redirect to the home page.

## Develop

Use pnpm 9 and a current Node.js release.

```sh
pnpm install
pnpm dev        # http://localhost:3000
pnpm typecheck
pnpm build
pnpm start      # serve the production build
```

## Design

Colors, type and the icon follow the c0re strength app. The tokens are in
`app/css/style.css`. The Radius wordmark lives in `components/wordmark.tsx`.
Run `sh scripts/make-icons.sh` with ImageMagick installed to generate the PNG
and ICO files from the split zero in `app/icon.svg`.

The cards in the home page hero are a drawing, not a screenshot.

## Deploy

Vercel builds and publishes the `main` branch.

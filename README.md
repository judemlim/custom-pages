# Custom pages

## Custom sign-in / sign-up pages (design)

`kindeSrc/environment/pages/(kinde)/(login)/page.tsx` and `(register)/page.tsx`
are Kinde's [Customize with code](https://docs.kinde.com/design/customize-with-code/quick-start-guide/)
pages for the sign-in and sign-up screens, space-themed. They share
`root.tsx`, `layouts/default.tsx`, `styles/styles.ts`, and `components/` with
the other auth pages under the same `kindeSrc` root (Settings > Environment >
Git repo manages this).

A `(default)` route provides the fallback for any auth screen without its
own dedicated page folder (MFA, forgot password, choose org, etc.), so those
screens also render in the space theme via the same shared `renderAuthPage`
helper in `lib/authPage.tsx`.

The login/signup pages render a logo dynamically: `components/logo.tsx`
reads `logo_host`/`logo_path` off the page's query string client-side and
`fetch()`es it against an allowlist (`ALLOWED_LOGO_HOSTS` in that file) to
match the `connect-src`/`img-src` entries in the CSP the page is served
under — widen both together, since a host missing from either one is
unreachable.

# Contributing to Meridian

Thanks for helping improve Meridian. Focused bug fixes, accessibility improvements, localization corrections, and well-scoped product refinements are welcome.

## Before opening a change

1. Search existing issues and pull requests to avoid duplicate work.
2. For a substantial behavior or interface change, open an issue first so the product direction can be discussed before implementation.
3. Keep Meridian offline-first and dependency-free at runtime. New permissions, remote requests, analytics, or third-party runtime code require an explicit product and privacy review.

## Local workflow

Use Node.js 20 or newer.

```sh
git clone https://github.com/banastas/Meridian.git
cd Meridian
npm run check
```

Load the repository root through `chrome://extensions` with Developer mode enabled. Open a new tab to exercise the extension in its real browser context.

For a quick look without installing, run `python3 -m http.server 8768` in the repository root and open `http://127.0.0.1:8768/newtab.html`. This preview has no Chrome Sync.

Before submitting a pull request, run the complete release gate:

```sh
npm run verify
```

This checks JavaScript syntax, the extension manifest, localization parity, bundled data, privacy and accessibility contracts, deterministic logic, generated package contents, and the release ZIP.

## Change expectations

- Add or update regression tests when shared logic changes.
- Update all four locale catalogs when interface copy changes.
- Preserve keyboard behavior, visible focus, reduced motion, forced colors, and text contrast.
- Keep configuration changes backward-compatible through `normalizeConfig()`.
- Do not commit `dist`; `npm run build` generates it, and CI builds the release ZIP.
- Put configuration changes in `core.js` as pure functions with tests; `newtab.js` applies them.
- Update relevant documentation when a user-facing or architectural contract changes.

## Reporting bugs

Include the browser and version, Meridian version, operating system, reproduction steps, expected behavior, and actual behavior. Screenshots are useful for visual issues, but remove personal clock arrangements or other private information first.

Security reports should follow [SECURITY.md](SECURITY.md) rather than a public issue.

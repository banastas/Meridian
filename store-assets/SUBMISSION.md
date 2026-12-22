# Chrome Web Store submission

## Steps

1. Run `npm run verify`. It builds `dist/meridian-<version>.zip`.
2. In the [developer dashboard](https://chrome.google.com/webstore/devconsole), open Meridian, choose **Package**, then **Upload new package**, and select the ZIP.
3. Compare the listing and privacy answers with the text below, then submit for review.
4. After the version is committed and pushed, push a `v<version>` tag to publish the same ZIP as a GitHub release.

## Release notes: 1.3.1

- Choosing "Keep this device's" when turning on Chrome Sync now keeps presets from all your devices.
- Importing a backup can be undone.
- Chrome Sync no longer lets an older copy replace newer edits.
- Switching to local-only storage on one device now stops syncing on your other devices too. Each one keeps its clocks.
- Adding a city to a timezone lists every city available there.
- Edited presets are labelled, and choosing one again reloads the saved version.
- Setup resumes where you left off, and changing your home city no longer drops a grouped city.
- Small text is easier to read against the sky.

## Privacy answers

**Single purpose:** Meridian replaces the new tab page with world clocks for viewing and planning across time zones.

**`storage` permission:** Saves the user's clocks, presets, and display preferences in the browser. If the user turns on Chrome Sync, the same settings are saved to the browser's sync storage.

**Remote code:** No. All code, fonts, and data are in the package.

**Data collection:** None. The developer receives no user data, and the extension makes no requests to outside servers.

## Artwork

| Listing field | File |
| --- | --- |
| Store icon | `../icons/icon128.png` |
| Screenshot | `meridian-screenshot-1280x800.png` |
| Small promo tile | `meridian-promo-small-440x280.png` |
| Marquee promo tile | `meridian-promo-marquee-1400x560.png` |

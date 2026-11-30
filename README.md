# Clip: The Paperclip Helper

Clip is a Chrome extension that brings back the Clippy paperclip as a helper for everyday web pages. It asks before it acts.

**Status:** early starter. The extension only finds form fields and shows a small demo bubble. The features (fill a form, summarise, draft a reply) are not built yet.

## Run it locally

1. Open Chrome and go to `chrome://extensions`.
2. Turn on **Developer mode** (top right).
3. Click **Load unpacked** and choose this folder.
4. Open any page with a form. A small Clip bubble should appear for six seconds.

## Permissions

- `storage`: saves your own profile on your device (planned).
- `activeTab`: lets Clip act only on the tab you are using.
- Content script on `http` and `https` pages: finds form fields so Clip can offer help. It does not send page data anywhere.

## Privacy

- Clip does not store the pages you visit.
- Profile data stays on your device (planned).
- Clip never submits a form without your confirmation (planned).

## Kiro

This section will describe how Kiro was used (the `.kiro/` folder: specs, steering, and hooks) once those files are created and used in Kiro.

## Licence

MIT. See `LICENSE`.

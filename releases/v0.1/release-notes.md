# RTS Selector Auto v0.1 — Release Notes

## Overview

Initial release of RTS Selector Auto, a desktop automation tool for product image generation.

## What's Included

- **Electron desktop app** — Double-click to launch, runs as a native Windows application
- **Settings page** — Configure Google Sheets, Google Drive, local paths, and selector settings
- **Local configuration persistence** — Settings saved to `userData/selector-config.json`, no re-entry needed
- **Product List page** — Placeholder UI with workflow guide (will be functional in future versions)
- **Version display** — Shows `v0.1` in the app header and footer
- **App packaging** — Windows x64 NSIS installer

## Build Details

| Field | Value |
|-------|-------|
| Version | 0.1.0 (semver), v0.1 (display) |
| Build File | `RTS-Selector-Auto-v0.1-win-x64.exe` |
| Size | ~79 MB |
| Platform | Windows x64 |
| Electron | 33.4.11 |
| React | 18.3.1 |
| TypeScript | 5.7.2 |
| Tailwind CSS | 3.4.17 |

## How to Install

1. Double-click `RTS-Selector-Auto-v0.1-win-x64.exe`
2. Follow the installer prompts
3. Launch from desktop shortcut or Start Menu

## How to Test

1. Open the installed application
2. Verify `v0.1` is displayed in the header and footer
3. Navigate to **Settings** page
4. Fill in Google Sheet ID, Sheet Name, and field mappings
5. Click **Save Configuration** — should show success message
6. Click **Browse** buttons to test folder/file picker dialogs
7. Switch to **Product List** page — should show placeholder with workflow instructions

## Known Issues

- Google Sheets API connection not implemented yet — Settings are configurable but no data fetching
- Google Drive scanning not implemented yet — coming in next release
- Product List page is a placeholder — buttons are disabled
- No application icon (uses default Electron icon)
- Code signing not configured

## Next Steps (v0.2)

- Implement Google Sheets connection (Feature 1)
- Field mapping validation (Feature 2)
- Google Drive folder scanning (Feature 3)

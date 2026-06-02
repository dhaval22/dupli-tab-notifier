# Duplicate Tab Notifier

A Chromium-based browser extension that detects duplicate tabs and flashes them to get your attention.

## Features

- 🔍 **Automatic Detection**: Detects duplicate tabs based on URL path (ignoring query parameters)
- ⚡ **Titlebar Flashing**: Flashes the tab title in the tab bar with ❗ indicator when a duplicate is detected
- 🔄 **Continuous Flash**: Keeps flashing until one of the duplicate tabs is closed
- 📊 **Popup UI**: Shows all duplicate tab groups with counts and management options
- 🎯 **Manual Flash**: Flash any duplicate tab manually from the popup
- 🗑️ **Quick Close**: Close duplicate tabs directly from the popup
- 🎯 **Focus-Independent**: Works even when you're viewing a different tab (like a Google search result)

## Installation

1. Open Chrome/Chromium browser and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top-right corner)
3. Click "Load unpacked"
4. Select the folder containing this extension's files
5. The extension will appear in your extensions list

## How It Works

### Automatic Detection
- When you open a new tab or navigate to a URL, the extension checks if that URL is already open in another tab
- If duplicates are found, all matching tabs will **flash in the tab bar** with a ❗ indicator
- The flashing continues indefinitely until you close one of the duplicate tabs
- **Focus-independent**: Works even when you're viewing a completely different tab (e.g., browsing Google search results)

### Visual Indicator
The tab title will alternate between:
- `❗ Page Title` (highlighted)
- `Page Title` (normal)
- `❗ Page Title` (highlighted)
- ... and so on until duplicates are resolved

### Popup Menu
- Click the extension icon to open the popup
- See all duplicate tab groups organized by URL
- Each tab shows:
  - Tab title
  - **Flash** button: Flash that specific tab and switch to it
  - **Close** button: Close that tab

## File Structure

```
dupli-tab-notifier/
├── manifest.json      # Extension configuration (Manifest V3)
├── background.js      # Service worker handling tab events
├── content.js         # Content script for visual flashing
├── popup.html         # Popup UI
├── popup.js           # Popup logic
├── popup.css          # Popup styling
└── README.md          # This file
```

## Technical Details

- **Manifest Version**: V3 (latest Chrome extension standard)
- **Tab Detection**: Compares normalized URLs (protocol + domain + path)
- **Flash Effect**: Tab title flashing with 200ms blink interval and ❗ indicator
- **Triggers**: 
  - New tab opened
  - Tab navigates to a new URL
  - Tab activated (switched to)

## Permissions

- `tabs`: Access to tab information
- `scripting`: Inject content scripts into pages
- `<all_urls>`: Access all URLs to detect duplicates

## Browser Compatibility

- Chrome 88+
- Edge 88+
- Brave
- Any Chromium-based browser supporting Manifest V3

## Troubleshooting

- **Flash not visible?** Make sure you opened the same URL in multiple tabs. Check that the URLs match exactly (protocol, domain, and path).
- **Popup not updating?** Refresh the popup by clicking the extension icon again
- **Some tabs don't flash?** Chrome/system tabs (chrome://, edge://) are intentionally excluded from detection

# Quick Start Guide

## Installation & Testing

### Step 1: Load the Extension
1. Open Chrome/Chromium and go to `chrome://extensions/`
2. Toggle **Developer mode** (top-right corner)
3. Click **Load unpacked**
4. Select this folder (`dupli-tab-notifier`)
5. The extension will load and appear in your extensions list

### Step 2: Test It Out
1. Open any website (e.g., `https://example.com`)
2. Open the same URL in a **new tab**
3. **Watch**: Both tab titles in the tab bar will start flashing with ❗ indicator
4. The flashing continues until you close one of the duplicate tabs
5. **Try this**: Stay on another tab (like Google) and you'll see the duplicates flashing in the background!

### Step 3: Use the Popup
1. Click the extension icon in the toolbar
2. See all duplicate tab groups listed
3. Try these actions:
   - Click **Flash** to flash a specific tab and switch to it
   - Click **Close** to close a duplicate tab

## Test Scenarios

### Basic Duplicate Detection (Tab Bar Flashing)
```
1. Go to https://github.com
2. Open https://github.com in a new tab
3. Watch: Tab titles in tab bar flash with ❗ indicator
4. Close one tab: Flashing stops on remaining tabs
5. Or click popup to close a duplicate
```

### Focus-Independent Flashing
```
1. Go to https://example.com (Tab 1)
2. Go to https://google.com (Tab 2) ← You're here
3. Open https://example.com again in new tab (Tab 3)
4. While viewing Tab 2 (Google), tabs 1 & 3 flash in background
5. You'll see ❗ in their titles without switching tabs!
```

### Multiple Duplicates
```
1. Open https://example.com (3 tabs)
2. Open https://github.com (2 tabs)
3. All 5 tabs will show flashing indicators in the tab bar
4. Click popup - should show 2 duplicate groups
5. Close one example.com tab - remaining 2 continue flashing
6. Close the last github.com duplicate - flashing stops
```

### Continuous Flashing Until Resolution
```
1. Go to https://example.com (Tab 1)
2. Open same URL (Tab 2)
3. Tabs 1 & 2 flash continuously with ❗
4. Close Tab 2
5. Flashing stops on Tab 1
```

## Troubleshooting

**Tab titles not flashing?**
- Make sure you opened the same URL in multiple tabs
- Check that the URLs match (protocol, domain, and path must be identical)
- Try simple URLs like https://example.com first

**Flashing doesn't stop when I close a duplicate?**
- Refresh the extension (toggle in chrome://extensions/)
- Close and reopen the popup

**Popup not updating?**
- Close and reopen the popup
- Refresh the extension (toggle in chrome://extensions/)

**Extension not loading?**
- Check that you selected the correct folder
- Look for any errors in the Extensions page

**I don't see the ❗ emoji in some tabs?**
- Some websites may have very long titles that push the emoji off-screen
- The emoji is still there but may be truncated in the tab bar
- The flashing effect is still working (title alternates)

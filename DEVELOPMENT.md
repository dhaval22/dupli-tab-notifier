# Development Guide

## Architecture Overview

### Components

1. **background.js (Service Worker)**
   - Monitors tab events (onActivated, onUpdated)
   - Detects duplicate URLs by comparing normalized paths
   - Sends "flash" messages to content scripts in duplicate tabs

2. **content.js (Content Script)**
   - Injects into every webpage
   - Listens for "flash" messages from background worker
   - Creates and animates a flashing overlay on the page

3. **popup.html/js/css (Popup UI)**
   - Shows duplicate tab groups
   - Allows manual flashing and closing of tabs
   - Updates in real-time as tabs open/close

### Data Flow

```
User opens/switches tab
    ↓
background.js detects tab event (onActivated/onUpdated)
    ↓
Finds all tabs with matching URL
    ↓
If duplicates found:
    ├→ Send "flash" message to each content.js
    └→ content.js creates + animates overlay
```

## Key Functions

### background.js

- `findDuplicateTabs(currentTabUrl)` - Query all tabs and filter by matching URL
- `flashTab(tabId)` - Send flash message to specific tab
- `handleTabActivated(tabId)` - Handler for tab switch
- `handleTabUpdated(tabId, changeInfo, tab)` - Handler for page load completion

**URL Normalization**: Compares `origin + pathname` only, ignoring:
- Query parameters (?id=123)
- Hash fragments (#section)
- Port numbers (in some cases)

### content.js

- `createFlashOverlay()` - Creates the yellow overlay div
- `flashPage()` - Manages the blinking animation
- `chrome.runtime.onMessage` listener - Handles flash requests

**Animation Details**:
- 2-second total duration
- 300ms blink interval (toggles every 300ms)
- Yellow overlay: `rgba(255, 200, 0, 0.4)`
- Border: `rgba(255, 150, 0, 0.8)`

### popup.js

- `normalizeUrl(url)` - Same URL normalization as background.js
- `updatePopup()` - Queries all tabs and rebuilds UI
- `flashTab(tabId)` - Manual flash trigger from popup

## Extension Manifest (V3)

Key permissions:
- `tabs` - Required to query tab list
- `scripting` - Required to inject content scripts
- `<all_urls>` - Required to match all URLs

## Known Limitations

1. **Chrome System Tabs**: chrome://, edge://, etc. are excluded (can't inject scripts)
2. **Query Parameters**: Treated as part of the URL for detection purposes
3. **Cross-origin Restrictions**: Content script messaging may fail on some restricted pages
4. **Z-index Wars**: High z-index websites may hide the overlay

## Future Enhancements

- [ ] Options page for customizable flash color/duration
- [ ] Audio notification option
- [ ] Tab grouping feature
- [ ] URL pattern matching (ignore certain paths)
- [ ] Statistics dashboard
- [ ] Keyboard shortcut to flash all duplicates

## Testing

### Manual Testing Checklist
- [ ] Open duplicate tabs - they flash
- [ ] Switch between duplicate tabs - they flash
- [ ] Use popup controls - Flash and Close buttons work
- [ ] Different domains - no false positives
- [ ] Same domain, different paths - treated as separate

### Debug Tips
1. Open `chrome://extensions/` and click "Details" on the extension
2. Click "Errors" to see any runtime errors
3. Use DevTools on the popup: Right-click extension icon → Inspect popup
4. Use DevTools on content script: Right-click page → Inspect, look for extension messages in console

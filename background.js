const flashingTabs = new Set();

async function findDuplicateTabs(currentTabUrl) {
  const allTabs = await chrome.tabs.query({});
  const duplicates = allTabs.filter(tab => {
    const tabUrl = new URL(tab.url || '');
    const currentUrl = new URL(currentTabUrl || '');
    return tabUrl.origin + tabUrl.pathname === currentUrl.origin + currentUrl.pathname;
  });
  return duplicates;
}

async function flashTab(tabId) {
  try {
    flashingTabs.add(tabId);
    await chrome.tabs.sendMessage(tabId, { action: 'flash' });
  } catch (error) {
    console.log(`Could not flash tab ${tabId}:`, error.message);
  }
}

async function stopFlashingTab(tabId) {
  try {
    flashingTabs.delete(tabId);
    await chrome.tabs.sendMessage(tabId, { action: 'stop-flash' });
  } catch (error) {
    console.log(`Could not stop flash on tab ${tabId}:`, error.message);
  }
}

async function handleTabActivated(tabId) {
  try {
    const tab = await chrome.tabs.get(tabId);
    if (!tab.url || tab.url.startsWith('chrome://')) {
      return;
    }

    const duplicates = await findDuplicateTabs(tab.url);

    if (duplicates.length > 1) {
      for (const dup of duplicates) {
        await flashTab(dup.id);
      }
    }
  } catch (error) {
    console.error('Error in handleTabActivated:', error);
  }
}

async function handleTabUpdated(tabId, changeInfo, tab) {
  if (changeInfo.status === 'complete' && tab.url && !tab.url.startsWith('chrome://')) {
    const duplicates = await findDuplicateTabs(tab.url);

    if (duplicates.length > 1) {
      for (const dup of duplicates) {
        await flashTab(dup.id);
      }
    }
  }
}

async function handleTabRemoved(tabId) {
  flashingTabs.delete(tabId);

  const allTabs = await chrome.tabs.query({});
  for (const tab of allTabs) {
    if (flashingTabs.has(tab.id)) {
      const duplicates = await findDuplicateTabs(tab.url);
      if (duplicates.length <= 1) {
        await stopFlashingTab(tab.id);
      }
    }
  }
}

chrome.tabs.onActivated.addListener(({ tabId }) => {
  handleTabActivated(tabId);
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  handleTabUpdated(tabId, changeInfo, tab);
});

chrome.tabs.onRemoved.addListener((tabId) => {
  handleTabRemoved(tabId);
});

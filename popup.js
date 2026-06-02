function normalizeUrl(url) {
  try {
    const urlObj = new URL(url || '');
    return urlObj.origin + urlObj.pathname;
  } catch {
    return url;
  }
}

async function updatePopup() {
  const allTabs = await chrome.tabs.query({});
  const urlMap = {};

  allTabs.forEach(tab => {
    if (!tab.url || tab.url.startsWith('chrome://')) {
      return;
    }

    const normalized = normalizeUrl(tab.url);
    if (!urlMap[normalized]) {
      urlMap[normalized] = [];
    }
    urlMap[normalized].push(tab);
  });

  const duplicateGroups = Object.entries(urlMap).filter(([_, tabs]) => tabs.length > 1);

  document.getElementById('total-tabs').innerHTML =
    `Total Open Tabs: <strong>${allTabs.filter(t => t.url && !t.url.startsWith('chrome://')).length}</strong>`;

  document.getElementById('duplicate-tabs').innerHTML =
    `Duplicate Groups: <strong>${duplicateGroups.length}</strong>`;

  const duplicatesList = document.getElementById('duplicates-list');

  if (duplicateGroups.length === 0) {
    duplicatesList.innerHTML = '<p class="empty-state">No duplicate tabs detected</p>';
    return;
  }

  duplicatesList.innerHTML = '';

  duplicateGroups.forEach(([url, tabs]) => {
    const group = document.createElement('div');
    group.className = 'duplicate-group';

    const urlDiv = document.createElement('div');
    urlDiv.className = 'url';
    urlDiv.textContent = url;
    urlDiv.title = url;

    const tabsList = document.createElement('div');
    tabsList.className = 'tabs-list';

    tabs.forEach(tab => {
      const tabItem = document.createElement('div');
      tabItem.className = 'tab-item';

      const title = document.createElement('span');
      title.className = 'tab-title';
      title.textContent = tab.title || 'Untitled';

      const flashBtn = document.createElement('button');
      flashBtn.textContent = 'Flash';
      flashBtn.className = 'flash-btn';
      flashBtn.onclick = () => flashTab(tab.id);

      const closeBtn = document.createElement('button');
      closeBtn.textContent = 'Close';
      closeBtn.className = 'close-btn';
      closeBtn.onclick = () => chrome.tabs.remove(tab.id);

      tabItem.appendChild(title);
      tabItem.appendChild(flashBtn);
      tabItem.appendChild(closeBtn);
      tabsList.appendChild(tabItem);
    });

    group.appendChild(urlDiv);
    group.appendChild(tabsList);
    duplicatesList.appendChild(group);
  });
}

async function flashTab(tabId) {
  try {
    await chrome.tabs.sendMessage(tabId, { action: 'flash' });
    await chrome.tabs.update(tabId, { active: true });
  } catch (error) {
    console.error('Error flashing tab:', error);
  }
}

updatePopup();
chrome.tabs.onUpdated.addListener(() => updatePopup());
chrome.tabs.onRemoved.addListener(() => updatePopup());
chrome.tabs.onCreated.addListener(() => updatePopup());

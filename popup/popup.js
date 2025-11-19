document.addEventListener('DOMContentLoaded', function () {
    // i18n
    document.getElementById('appTitle').textContent = chrome.i18n.getMessage("app_name");
    document.getElementById('statusActive').textContent = chrome.i18n.getMessage("status_active") || "Ready to download!";
    document.getElementById('statusInactive').textContent = chrome.i18n.getMessage("status_inactive") || "Go to Instagram to start downloading.";
    document.getElementById('goBtn').textContent = chrome.i18n.getMessage("go_btn") || "Go to Instagram";
    document.getElementById('rateUs').textContent = chrome.i18n.getMessage("rate_us") || "Rate Us";

    // Check current tab
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
        const currentTab = tabs[0];
        const isInstagram = currentTab.url && currentTab.url.includes("instagram.com");

        if (isInstagram) {
            document.getElementById('instagramState').classList.remove('hidden');
            document.getElementById('notInstagramState').classList.add('hidden');
        } else {
            document.getElementById('instagramState').classList.add('hidden');
            document.getElementById('notInstagramState').classList.remove('hidden');
        }
    });

    // Rate Us link
    document.getElementById('rateUs').addEventListener('click', () => {
        chrome.tabs.create({ url: `https://chromewebstore.google.com/detail/${chrome.runtime.id}/reviews` });
    });
});

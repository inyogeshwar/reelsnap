// Placeholder for offscreen.js
// This file is referenced by offscreen.html
// The background script expects to communicate with this document for ffmpeg operations.
// Since the user did not provide this code, this is a placeholder to prevent 404 errors.

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'start') {
        console.log('Offscreen document received start message:', message);
        // Logic for ffmpeg merging would go here
    }
});

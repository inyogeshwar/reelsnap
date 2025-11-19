# ReelSnap - Instagram Video & Audio Downloader

![ReelSnap](assets/icon128.png)

**Snap, Save, Enjoy!** Download Instagram Reels, Videos (MP4), and Audio (MP3) with a single click.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Chrome Web Store](https://img.shields.io/badge/Chrome-Web%20Store-blue)](https://chrome.google.com/webstore)
[![Edge Add-ons](https://img.shields.io/badge/Edge-Add--ons-blue)](https://microsoftedge.microsoft.com/addons)
[![Firefox Add-ons](https://img.shields.io/badge/Firefox-Add--ons-orange)](https://addons.mozilla.org)

## ✨ Features

- **📸 Snap & Save** - Download Instagram Reels and Videos in MP4 format with one click
- **🎵 Audio Extraction** - Extract and download audio from videos as MP3
- **🔒 Privacy First** - No login required, no data collection, no tracking
- **⚡ Lightning Fast** - Instant downloads with minimal resource usage
- **🌍 Multi-Language** - Supports English, Spanish, and Hindi
- **🆓 100% Free** - No hidden costs, no premium features, completely free forever
- **🛡️ Safe & Secure** - Open source, no malware, no watermarks

## 📥 Installation

### From Browser Stores

- **Chrome Web Store**: [Install for Chrome](https://chrome.google.com/webstore)
- **Edge Add-ons**: [Install for Edge](https://microsoftedge.microsoft.com/addons)
- **Firefox Add-ons**: [Install for Firefox](https://addons.mozilla.org)

### Manual Installation (Development)

#### Chrome / Edge
1. Download or clone this repository
2. Open `chrome://extensions` (Chrome) or `edge://extensions` (Edge)
3. Enable **Developer Mode** (toggle in top right)
4. Click **Load unpacked**
5. Select the `InstaReelSaver` folder

#### Firefox
1. Download or clone this repository
2. Open `about:debugging`
3. Click **This Firefox**
4. Click **Load Temporary Add-on**
5. Select the `manifest.json` file inside the `InstaReelSaver` folder

## 🚀 How to Use

1. **Navigate** to any public Instagram Reel or Video post
2. **Look** for the download buttons overlaying the video:
   - 📥 **Video icon** for MP4 download
   - 🎵 **Audio icon** for MP3 download
3. **Click** the button to instantly download
4. **Enjoy** your downloaded content offline!

## 🛡️ Privacy & Security

ReelSnap is committed to your privacy:

- ✅ **No data collection** - We don't collect any personal information
- ✅ **No tracking** - We don't track your browsing or downloads
- ✅ **No login required** - Use without Instagram credentials
- ✅ **Local processing** - All operations happen in your browser
- ✅ **Open source** - Transparent code you can review
- ✅ **No external servers** - Direct downloads from Instagram

Read our full [Privacy Policy](PRIVACY_POLICY.md)

## 🔧 Technical Details

### Supported Content
- Instagram Reels
- Instagram Feed Videos
- Instagram IGTV

### Download Formats
- **Video**: MP4 (original quality from Instagram)
- **Audio**: MP3 (extracted from video)

### Browser Compatibility
- Google Chrome (Manifest V3)
- Microsoft Edge (Manifest V3)
- Mozilla Firefox (Manifest V3)

### Permissions Explained

| Permission | Why We Need It |
|------------|----------------|
| `storage` | Save your download preferences locally |
| `downloads` | Save videos/audio files to your device |
| `activeTab` | Detect Instagram videos on current page |
| `scripting` | Inject download buttons on Instagram pages |
| `cookies` | Access Instagram's media URLs for downloading |
| `webRequest` | Intercept media requests for download |
| `instagram.com` | Allow extension to work on Instagram |

## 📁 Project Structure

```
InstaReelSaver/
├── assets/              # Icons and images
│   ├── icon16.png
│   ├── icon48.png
│   ├── icon128.png
│   └── *.svg           # UI icons
├── popup/              # Extension popup
│   ├── popup.html
│   ├── popup.js
│   └── popup.css
├── scripts/            # Core functionality
│   ├── background.js   # Service worker
│   ├── content.js      # Content script
│   └── offscreen.js    # Offscreen document
├── styles/             # Styles
│   └── content.css     # Injected button styles
├── _locales/           # Internationalization
│   ├── en/
│   ├── es/
│   └── hi/
├── manifest.json       # Extension manifest
├── README.md          # This file
├── PRIVACY_POLICY.md  # Privacy policy
└── LICENSE            # MIT License
```

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Report Bugs**: Open an issue describing the bug
2. **Suggest Features**: Open an issue with your feature request
3. **Submit Pull Requests**: Fork the repo and submit a PR
4. **Improve Documentation**: Help us improve our docs
5. **Translate**: Add support for more languages

### Development Setup

```bash
# Clone the repository
git clone https://github.com/inyogeshwar/reelsnap.git

# Navigate to the directory
cd reelsnap

# Load the extension in your browser (see Installation section)
```

## 📝 Changelog

### Version 2.0 (Current)
- ✨ Complete redesign with modern UI
- ✨ Improved download reliability
- ✨ Added audio extraction feature (MP3)
- ✨ Enhanced privacy protections
- ✨ Multi-language support (EN, ES, HI)
- ✨ Performance optimizations
- ✨ Manifest V3 compliance
- 🐛 Fixed various bugs

### Version 1.0
- 🎉 Initial release
- ✨ Basic video download functionality
- ✨ One-click download buttons

## ⚖️ Legal & Compliance

- **License**: MIT License
- **Compliance**: GDPR and CCPA compliant
- **Terms**: Respects Instagram's terms of service for personal use
- **Copyright**: Users are responsible for respecting content ownership and copyright laws

**Disclaimer**: This extension is for personal use only. Users must respect copyright laws and Instagram's terms of service. The developers are not responsible for any misuse of this extension.

## 💬 Support

Need help? Have questions?

- 📧 **Email**: Contact via [inyogeshwar.co.in](https://www.inyogeshwar.co.in/p/contact-us.html)
- 🐛 **Bug Reports**: [GitHub Issues](https://github.com/inyogeshwar/reelsnap/issues)
- 💡 **Feature Requests**: [GitHub Issues](https://github.com/inyogeshwar/reelsnap/issues)
- ⭐ **Rate & Review**: Help others discover ReelSnap by leaving a review

## 🌟 Show Your Support

If you find ReelSnap useful, please:

- ⭐ Star this repository
- 🔄 Share with friends
- ⭐ Rate on browser stores
- 📝 Leave a review
- 🐛 Report bugs
- 💡 Suggest features

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Made with ❤️ for the Instagram community**

**Snap, Save, Enjoy!** Download ReelSnap today and start saving your favorite Instagram content instantly!

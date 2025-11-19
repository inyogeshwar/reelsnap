# ReelSnap - Quick Start Guide

## 🎉 Your Extension is Ready for Publishing!

**Snap, Save, Enjoy!** All necessary files and documentation have been created with the unique "ReelSnap" branding.

## 📁 What's Been Created

### ✅ Branding Assets
- **Extension Icon**: `assets/icon128.png`, `icon48.png`, `icon16.png` (Electric Blue to Purple gradient)
- **Edge Promo**: `reelsnap_edge_promo.png` (1400x560, in artifacts folder)
- **Firefox Promo**: `reelsnap_firefox_promo.png` (1280x640, in artifacts folder)
- **Color Theme**: Electric Blue (#0EA5E9) to Vibrant Purple (#8B5CF6)

### ✅ Documentation Files
- **README.md** - Comprehensive project documentation with ReelSnap branding
- **LICENSE** - MIT License (Copyright 2025 ReelSnap)
- **PRIVACY_POLICY.md** - Privacy policy for stores
- **CHANGELOG.md** - Version history with rebrand information
- **STORE_DESCRIPTION.md** - Store listing content
- **PUBLISHING_GUIDE.md** - Complete publishing instructions

### ✅ Code Files
- **manifest.json** - Updated with "ReelSnap - Instagram Video & Audio Downloader"
- All other extension files (scripts, popup, styles)

### ✅ Tools
- **package-script.ps1** - Automated packaging script

## 🚀 Next Steps (What YOU Need to Do)

### 1. Test the Extension (5 minutes)

```powershell
# Load in Edge
# 1. Open edge://extensions
# 2. Enable Developer Mode
# 3. Click "Load unpacked"
# 4. Select the InstaReelSaver folder
# 5. Test on Instagram - look for new ReelSnap icon
```

### 2. Create Screenshots (10 minutes)

You need 3-5 screenshots showing:
1. Extension popup with ReelSnap branding
2. Download buttons on Instagram
3. Video download
4. Audio download
5. Downloaded files

**How to capture:**
- Use Windows Snipping Tool (Win + Shift + S)
- Recommended size: 1280x800 or 1920x1080
- Save as PNG files

### 3. Package the Extension (2 minutes)

```powershell
# Navigate to extension folder
cd "c:\Users\jaygu\OneDrive\Desktop\New folder\InstaReelSaver"

# Run packaging script
.\package-script.ps1
```

This creates:
- `packages/reelsnap-edge-v2.0.zip`
- `packages/reelsnap-firefox-v2.0.zip`

### 4. Create GitHub Repository (10 minutes)

```bash
# Initialize git
cd "c:\Users\jaygu\OneDrive\Desktop\New folder\InstaReelSaver"
git init

# Create .gitignore
echo "node_modules/" > .gitignore
echo "packages/" >> .gitignore
echo "*.zip" >> .gitignore

# Commit
git add .
git commit -m "Initial commit - ReelSnap v2.0"

# Create repo on GitHub as "reelsnap", then:
git remote add origin https://github.com/inyogeshwar/reelsnap.git
git branch -M main
git push -u origin main
```

### 5. Submit to Edge Store (30 minutes)

1. **Create Account**: [Microsoft Partner Center](https://partner.microsoft.com/dashboard)
   - Pay $9 USD one-time fee (you mentioned you have account)
   
2. **Submit Extension**:
   - Upload `reelsnap-edge-v2.0.zip`
   - **Name**: ReelSnap - Instagram Video & Audio Downloader
   - **Short Description**: Snap, Save, Enjoy! Download Instagram Reels, Videos (MP4) & Audio (MP3) instantly. One-click, private, no login. Fast & easy!
   - Fill store listing (use content from `STORE_DESCRIPTION.md`)
   - Upload promotional image from artifacts folder
   - Upload screenshots
   - Add privacy policy URL: `https://github.com/inyogeshwar/reelsnap/blob/main/PRIVACY_POLICY.md`
   - Submit for review

3. **Wait**: 1-3 business days

### 6. Submit to Firefox Store (30 minutes)

1. **Create Account**: [Firefox Add-ons](https://addons.mozilla.org/developers/)
   - Free registration (you mentioned you have account)
   
2. **Submit Extension**:
   - Upload `reelsnap-firefox-v2.0.zip`
   - **Name**: ReelSnap - Instagram Video & Audio Downloader
   - **Summary**: Snap, Save, Enjoy! Download Instagram Reels, Videos (MP4) and Audio (MP3) with one click. Fast, private, and easy to use. No Instagram login required. No data collection. Extract audio from videos. Works on all public posts. Free forever.
   - Fill store listing (use content from `STORE_DESCRIPTION.md`)
   - Upload promotional image from artifacts folder
   - Upload screenshots
   - Add privacy policy (paste from `PRIVACY_POLICY.md`)
   - Submit for review

3. **Wait**: 1-5 business days

## 📋 Checklist

Before submitting, make sure:

- [ ] Extension works correctly in Edge/Chrome
- [ ] Extension works correctly in Firefox
- [ ] All download features work (video and audio)
- [ ] No console errors
- [ ] Screenshots captured (3-5 images)
- [ ] ZIP packages created
- [ ] GitHub repository created and pushed
- [ ] Privacy policy URL ready
- [ ] Developer accounts ready (Edge & Firefox)

## 📞 Important URLs

### Store Submission
- **Edge**: https://partner.microsoft.com/dashboard/microsoftedge
- **Firefox**: https://addons.mozilla.org/developers/addon/submit/

### Documentation
- **Full Publishing Guide**: See `PUBLISHING_GUIDE.md`
- **Store Description**: See `STORE_DESCRIPTION.md`
- **Privacy Policy**: See `PRIVACY_POLICY.md`

### Your Extension Info
- **Name**: ReelSnap - Instagram Video & Audio Downloader
- **Tagline**: Snap, Save, Enjoy!
- **Version**: 2.0
- **Category**: Productivity (Edge) / Social & Communication (Firefox)
- **License**: MIT
- **Colors**: Electric Blue (#0EA5E9) to Vibrant Purple (#8B5CF6)

## 🎯 Quick Tips

1. **Test Thoroughly**: Make sure everything works before submitting
2. **Good Screenshots**: Clear, high-quality screenshots get more downloads
3. **Respond Quickly**: If reviewers ask questions, respond fast
4. **Be Patient**: Reviews can take a few days
5. **Update GitHub First**: So you have URLs for privacy policy and support

## ⚠️ Common Mistakes to Avoid

- ❌ Don't submit without testing
- ❌ Don't forget to update GitHub URLs in store listings
- ❌ Don't use low-quality screenshots
- ❌ Don't skip the privacy policy
- ❌ Don't forget to verify the ZIP packages

## 🎊 After Approval

Once approved:
1. ✅ Test the live extension from stores
2. ✅ Share on social media
3. ✅ Ask friends to rate and review
4. ✅ Monitor user feedback
5. ✅ Plan future updates

## 📧 Need Help?

Refer to `PUBLISHING_GUIDE.md` for detailed step-by-step instructions.

---

**Good luck! ReelSnap is ready to help thousands of users! 🚀**

**Snap, Save, Enjoy!** 📸

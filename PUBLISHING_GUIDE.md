# Fast Reel - Complete Publishing Guide

This guide will walk you through publishing Fast Reel to Microsoft Edge Add-ons Store and Firefox Add-ons Store.

## 📋 Pre-Submission Checklist

Before submitting, make sure you have:

- [x] Updated all branding to "Fast Reel"
- [x] Created extension icons (16x16, 48x48, 128x128)
- [x] Created promotional images for stores
- [x] Updated manifest.json with correct information
- [x] Created privacy policy document
- [x] Created comprehensive README
- [x] Added LICENSE file (MIT)
- [ ] Tested extension in target browsers
- [ ] Created store screenshots
- [ ] Packaged extension as ZIP files
- [ ] Created developer accounts on both stores

## 🎨 Required Assets

### Extension Icons (Already Created ✓)
- ✅ 16x16 pixels - `assets/icon16.png`
- ✅ 48x48 pixels - `assets/icon48.png`
- ✅ 128x128 pixels - `assets/icon128.png`

### Promotional Images (Already Created ✓)
- ✅ Edge Store: 1400x560 pixels - `edge_store_promo_1400x560.png`
- ✅ Firefox Store: 1280x640 pixels - `firefox_store_promo_1280x640.png`

### Screenshots (Need to Create)
You need to create 3-5 screenshots showing:
1. Extension popup interface
2. Download buttons on Instagram post
3. Video download in action
4. Audio download feature
5. Settings/preferences (if applicable)

**Screenshot Requirements:**
- **Edge**: 640x400, 1280x800, or 1920x1080 pixels
- **Firefox**: 1280x800 or 1920x1080 pixels (recommended)

## 📦 Step 1: Package Your Extension

### Option A: Using the Packaging Script (Recommended)

```powershell
# Navigate to your extension directory
cd "c:\Users\jaygu\OneDrive\Desktop\New folder\InstaReelSaver"

# Run the packaging script
.\package-script.ps1
```

This will create two ZIP files in the `packages` folder:
- `reelsnap-edge-v2.0.zip` (for Edge/Chrome)
- `reelsnap-firefox-v2.0.zip` (for Firefox)

### Option B: Manual Packaging

1. Select these files and folders:
   - `manifest.json`
   - `assets/` folder
   - `popup/` folder
   - `scripts/` folder
   - `styles/` folder
   - `_locales/` folder
   - `README.md`
   - `LICENSE`
   - `PRIVACY_POLICY.md`

2. Right-click → Send to → Compressed (zipped) folder
3. Rename to `reelsnap-edge-v2.0.zip`
4. Create a copy and rename to `reelsnap-firefox-v2.0.zip`

**Important**: Do NOT include:
- `.git` folder
- `node_modules` folder
- `package-script.ps1`
- `STORE_DESCRIPTION.md`
- `CHANGELOG.md`
- Any other development files

## 🌐 Step 2: Microsoft Edge Add-ons Store

### 2.1 Create Developer Account

1. Go to [Microsoft Partner Center](https://partner.microsoft.com/dashboard)
2. Sign in with your Microsoft account (or create one)
3. Click on "Edge" in the left sidebar
4. Click "Register" to become an Edge extension developer
5. Pay the **one-time $9 USD registration fee**
6. Complete your developer profile

### 2.2 Submit Your Extension

1. **Go to Dashboard**
   - Navigate to [Partner Center Dashboard](https://partner.microsoft.com/dashboard/microsoftedge/overview)
   - Click "Create new extension"

2. **Upload Package**
   - Click "Upload package"
   - Select `reelsnap-edge-v2.0.zip`
   - Wait for validation (should pass automatically)

3. **Fill Store Listing**

   **Basic Information:**
   - **Extension Name**: `Fast Reel - Instagram Video Downloader`
   - **Short Description** (132 chars max):
     ```
     Download Instagram Reels, Videos (MP4) and Audio (MP3) instantly. One-click downloads. Private. No login required. Fast & easy.
     ```
   - **Detailed Description**: Copy from `STORE_DESCRIPTION.md` (Full Description section)
   - **Category**: Productivity
   - **Language**: English (add more if you have translations)

   **Privacy:**
   - **Privacy Policy URL**: `https://github.com/inyogeshwar/reelsnap/blob/main/PRIVACY_POLICY.md`
     (You'll need to upload to GitHub first - see Step 4)

   **Support:**
   - **Support URL**: `https://github.com/inyogeshwar/reelsnap/issues`
   - **Support Email**: Your email address

   **Media:**
   - **Promotional Image**: Upload `edge_store_promo_1400x560.png`
   - **Screenshots**: Upload 3-5 screenshots (640x400 or larger)
   - **Icon**: Already in package (128x128)

   **Additional Details:**
   - **Version**: 2.0
   - **Age Rating**: Everyone
   - **Regions**: All regions (or select specific ones)

4. **Submit for Review**
   - Review all information
   - Click "Submit for certification"
   - Wait for review (typically 1-3 business days)

### 2.3 Review Process

- **Automated Testing**: ~30 minutes
- **Manual Review**: 1-3 business days
- **Possible Outcomes**:
  - ✅ **Approved**: Your extension goes live!
  - ⚠️ **Needs Changes**: Address feedback and resubmit
  - ❌ **Rejected**: Review reasons and make necessary changes

## 🦊 Step 3: Firefox Add-ons Store

### 3.1 Create Developer Account

1. Go to [Firefox Add-ons Developer Hub](https://addons.mozilla.org/developers/)
2. Sign in with your Firefox account (or create one)
3. **No registration fee required** ✓
4. Complete your developer profile

### 3.2 Submit Your Extension

1. **Start Submission**
   - Go to [Submit a New Add-on](https://addons.mozilla.org/developers/addon/submit/)
   - Click "Submit a New Add-on"

2. **Upload Package**
   - Select "On this site" (for listed add-on)
   - Upload `reelsnap-firefox-v2.0.zip`
   - Wait for automatic validation
   - Fix any validation errors if they appear

3. **Fill Add-on Details**

   **Basic Information:**
   - **Name**: `Fast Reel - Instagram Video Downloader`
   - **Summary** (250 chars max):
     ```
     Download Instagram Reels, Videos (MP4) and Audio (MP3) with a single click. Fast, private, and easy to use. No Instagram login required. No data collection. Extract audio from videos. Works on all public Instagram posts. Free forever.
     ```
   - **Description**: Copy from `STORE_DESCRIPTION.md` (Full Description section)
   - **Categories**: 
     - Primary: Social & Communication
     - Secondary: Download Management

   **Privacy & Legal:**
   - **Privacy Policy**: Paste content from `PRIVACY_POLICY.md` OR provide URL
   - **License**: MIT License
   - **Homepage**: `https://github.com/inyogeshwar/reelsnap`
   - **Support Email**: Your email address
   - **Support Website**: `https://github.com/inyogeshwar/reelsnap/issues`

   **Media:**
   - **Icon**: Upload `assets/icon128.png` (or it's auto-detected from package)
   - **Promotional Image**: Upload `firefox_store_promo_1280x640.png`
   - **Screenshots**: Upload 3-5 screenshots (1280x800 recommended)

   **Version Information:**
   - **Version**: 2.0
   - **Release Notes**: Copy from `CHANGELOG.md` (Version 2.0 section)
   - **Source Code**: You'll upload to GitHub in Step 4

4. **Technical Details**

   - **Platforms**: Select all (Windows, Mac, Linux, Android)
   - **Requires Payment**: No
   - **Experimental**: No
   - **Requires User Account**: No

5. **Submit for Review**
   - Review all information
   - Click "Submit Version"
   - Wait for review (typically 1-5 business days)

### 3.3 Review Process

- **Automated Validation**: Immediate
- **Manual Review**: 1-5 business days (sometimes faster)
- **Source Code Review**: Firefox may request source code
- **Possible Outcomes**:
  - ✅ **Approved**: Your add-on goes live!
  - ⚠️ **Information Requested**: Provide additional details
  - ❌ **Rejected**: Review reasons and make necessary changes

## 🐙 Step 4: GitHub Repository Setup

### 4.1 Create Repository

1. Go to [GitHub](https://github.com)
2. Click "New repository"
3. **Repository name**: `reelsnap`
4. **Description**: `Download Instagram Reels, Videos (MP4) and Audio (MP3) with one click. Fast, private, no login required.`
5. **Public** repository (required for open source)
6. **Initialize with**: None (we'll push existing code)
7. Click "Create repository"

### 4.2 Push Your Code

```bash
# Navigate to your extension directory
cd "c:\Users\jaygu\OneDrive\Desktop\New folder\InstaReelSaver"

# Initialize git (if not already done)
git init

# Add all files
git add .

# Create .gitignore file first
echo "node_modules/" > .gitignore
echo "packages/" >> .gitignore
echo "*.zip" >> .gitignore
echo ".DS_Store" >> .gitignore
echo "Thumbs.db" >> .gitignore

# Commit
git commit -m "Initial commit - Fast Reel v2.0"

# Add remote (replace with your GitHub username)
git remote add origin https://github.com/inyogeshwar/reelsnap.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### 4.3 Update Store Listings

After pushing to GitHub, update your store listings with:
- **Privacy Policy URL**: `https://github.com/inyogeshwar/reelsnap/blob/main/PRIVACY_POLICY.md`
- **Homepage URL**: `https://github.com/inyogeshwar/reelsnap`
- **Support URL**: `https://github.com/inyogeshwar/reelsnap/issues`

### 4.4 Optional: Enable GitHub Pages

To host your privacy policy on GitHub Pages:

1. Go to repository Settings → Pages
2. Source: Deploy from branch
3. Branch: main, folder: / (root)
4. Save
5. Your privacy policy will be available at:
   `https://inyogeshwar.github.io/reelsnap/PRIVACY_POLICY`

## ✅ Step 5: Post-Submission

### Monitor Review Status

**Edge Store:**
- Check [Partner Center Dashboard](https://partner.microsoft.com/dashboard/microsoftedge/overview)
- You'll receive email notifications

**Firefox Store:**
- Check [Developer Hub](https://addons.mozilla.org/developers/addons)
- You'll receive email notifications

### Respond to Feedback

If reviewers request changes:
1. Make the required changes to your code
2. Update the version number in `manifest.json` (e.g., 2.0 → 2.0.1)
3. Re-package the extension
4. Upload the new version
5. Respond to reviewer comments

### After Approval

1. **Test the Live Extension**
   - Install from the store
   - Verify all functionality works
   - Check for any issues

2. **Promote Your Extension**
   - Share on social media
   - Add store badges to your GitHub README
   - Ask friends to rate and review

3. **Monitor Reviews**
   - Respond to user reviews
   - Address bug reports quickly
   - Consider feature requests

## 🎯 Quick Reference

### Store URLs

| Store | Developer Dashboard | Submit URL |
|-------|-------------------|------------|
| **Edge** | [Partner Center](https://partner.microsoft.com/dashboard/microsoftedge) | [Submit Extension](https://partner.microsoft.com/dashboard/microsoftedge/publishapi/new) |
| **Firefox** | [Developer Hub](https://addons.mozilla.org/developers/) | [Submit Add-on](https://addons.mozilla.org/developers/addon/submit/) |

### Required Information

| Field | Edge | Firefox |
|-------|------|---------|
| **Name** | Fast Reel - Instagram Video Downloader | Fast Reel - Instagram Video Downloader |
| **Version** | 2.0 | 2.0 |
| **Category** | Productivity | Social & Communication |
| **Fee** | $9 one-time | Free |
| **Review Time** | 1-3 days | 1-5 days |

### Support Contacts

- **Email**: https://www.inyogeshwar.co.in/p/contact-us.html
- **GitHub Issues**: https://github.com/inyogeshwar/reelsnap/issues
- **Privacy Policy**: https://github.com/inyogeshwar/reelsnap/blob/main/PRIVACY_POLICY.md

## 🚨 Common Issues & Solutions

### Issue: Package Validation Failed

**Solution**: 
- Check manifest.json for syntax errors
- Ensure all required permissions are declared
- Verify icon files exist and are correct sizes

### Issue: Privacy Policy Required

**Solution**:
- Upload PRIVACY_POLICY.md to GitHub
- Use the GitHub URL in store listing
- Or host on your own website

### Issue: Screenshots Not Accepted

**Solution**:
- Ensure correct dimensions (see requirements above)
- Use PNG or JPG format
- Show actual extension functionality
- No placeholder or stock images

### Issue: Review Taking Too Long

**Solution**:
- Edge: Usually 1-3 days, be patient
- Firefox: Can take up to 5 days
- Check for any emails from the review team
- Respond promptly to any requests

## 📞 Need Help?

- **Edge Support**: [Edge Add-ons Support](https://support.microsoft.com/microsoft-edge)
- **Firefox Support**: [Firefox Add-ons Support](https://developer.mozilla.org/docs/Mozilla/Add-ons)
- **GitHub Issues**: Create an issue in your repository

---

**Good luck with your submission! 🚀**

Once approved, your extension will help thousands of users download Instagram content easily and privately!

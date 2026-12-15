# CPMAI Exam Prep: free mobile app

This folder is a complete app that installs from a website and works offline after the first visit. It runs on Android and iPhone, and hosting it is free.

## 1. Put it online for free (GitHub Pages, about 10 minutes)

1. Create a free account at https://github.com
2. Click **New repository**. Name it `cpmai-app`, set it to **Public**, and click **Create**.
3. Click **uploading an existing file**. Drag in **everything inside this folder**, including the `data` folder, then click **Commit changes**.
4. Go to **Settings → Pages**. Under *Branch*, choose `main` and `/ (root)`, then click **Save**.
5. After a minute or two, your app is live at:
   `https://YOUR-USERNAME.github.io/cpmai-app/`

Share that link with anyone.

## 2. Install it on a phone

- **Android (Chrome):** open the link, then tap the ⋮ menu and choose **Install app** (or **Add to Home screen**).
- **iPhone (Safari):** open the link, tap **Share**, then **Add to Home Screen**.

It opens full screen with its own icon. Once it has been opened online one time, it also works with no internet connection.

## 3. Updating questions later

Edit the files in `data/` (u0.js to u7.js are the units; mock1.js and mock2.js are the mock exam). Upload the changed files to the same repository.
In `sw.js`, change `cpmai-v1` to `cpmai-v2` so that phones download the new version.

## Optional: Google Play Store

The same files can be wrapped as an Android app using a free tool such as PWABuilder (https://www.pwabuilder.com). Paste in your GitHub Pages link and download the Android package. To publish on Google Play, you need a Google Play developer account, which has a one-time fee of about US $25. To publish on Apple's App Store, you need a paid Apple developer account and a Mac.

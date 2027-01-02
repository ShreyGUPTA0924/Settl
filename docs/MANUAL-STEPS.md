# What you do by hand

## Before prompt 1

1. **Node.js.** Install the LTS version from nodejs.org. Check in PowerShell: `node -v` (22 or newer).
2. **Git.** Install from git-scm.com. Check: `git --version`. The first push opens a browser window to sign in to GitHub.
3. **Long file names.** Run `git config --global core.longpaths true`. React Native has deeply nested files and Windows limits path length.
4. **Expo Go on your Android phone.** Install it from the Play Store. If it says the project's SDK is not supported, get the matching version from expo.dev/go.
5. **Same Wi-Fi.** Phone and laptop on one network. Hostel and college Wi-Fi often blocks this. Then use your phone's hotspot, or start the app with `npx expo start --go --tunnel`.

You do not need Android Studio, an Expo account or Supabase yet.

**About the folder.** `Shrey Gupts` contains a space, which can break Android builds made on the laptop. This plan builds in Expo's cloud, so the folder is fine. If you ever want to build locally, move the project to something like `C:\dev\settl` first.

## Before prompt 5

6. **Expo account.** Free at expo.dev. Then in `mobile/`: `npx eas-cli@latest login`.
7. **Allow installing the APK.** When you open the file on your phone, Android asks for permission to install from that source.

## Before Phase 3

8. **Supabase.** Free project, region Mumbai. Save the database password somewhere safe.
9. **Google Cloud.** One project, a consent screen with only name, email and profile, then two client IDs: Web and Android. The Android one needs the app's signing fingerprint (SHA-1), which Expo shows after the first build.
10. **A small web page for invite links** on GitHub Pages, free. WhatsApp and Gmail only make normal web links tappable, so invites need one. You send invites from your own Gmail or WhatsApp through the share menu, so no email service or paid domain is needed.

## Before Phase 4

11. **Gemini API key** from Google AI Studio, for reading receipts. It goes into Supabase, never into the app.
12. **UPI test.** Two phones and a few ₹1 payments with Google Pay, PhonePe and Paytm. Apps differ in how they handle links from other apps.

## Before Phase 5

13. **Sharing with friends.** Sending the APK directly is free. Google Play's internal testing track needs a developer account (one-time $25) but updates itself.

You can skip everything to do with Apple.

## Keep private

The GitHub repo is public. Never commit keys, passwords or `.env` files. If one slips in, replace the key at once. Deleting the file is not enough, because old versions stay visible. To make the repo private: GitHub, Settings, General, Danger Zone, Change visibility. Free GitHub Pages needs a public repo, so the invite page in step 10 would then live in its own small public repo.

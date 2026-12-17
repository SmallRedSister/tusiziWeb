---
title: Star Map Privacy Policy
updated: 2026-12-17
---

Star Map ("the app") is an astronomy app developed and operated by Guizhou Cuscuta Science and Technology Co., Ltd. ("we", "us"). This policy explains what information the app handles, why, who receives it, and how you can control it. Please read it before using the app.

## 1. Summary

- The app needs no account. We run no servers of our own and do not collect your name, phone number, contacts, messages or call logs.
- We do not run usage analytics or send push messages.
- Location, camera and other permissions are optional. The app asks only when you use the related feature, and everything else keeps working if you decline.
- The app shows ads. The ad SDK starts only after you accept this policy. See section 3.

## 2. Information we handle

### Location (optional)

The sky view, tonight's targets, the object catalog, moonrise and moonset, space station passes and the Polaris hour angle are calculated for your location.

- Used only after you grant permission. After each launch, the app reads the system's last known location once, the first time you open the sky, catalog, tonight or space station page. All pages then reuse it for that session; tapping or switching pages does not read it again.
- If you have set a place by hand, the app uses that place and does not read the system location. It reads again only when you tap "Use current location" or grant permission again.
- The launch, onboarding and privacy policy screens never read your location.
- Your location is used only for calculations on your phone. It is not sent to us and not given to the ad SDK.

### Sensors

The compass, level and the sky view's "follow device direction" use the orientation sensors, only while those features are open. The app does not read the sensor list before you accept this policy.

### Camera (optional)

Requested only when you turn on the flashlight, to control the flash. No photos are taken, saved or uploaded.

### Storage and images

You can save astronomy pictures to your gallery or set them as wallpaper. If you turn on automatic download of the daily astronomy picture, the app downloads new pictures on a schedule in the background, which may start a background task. Turning the option off stops it.

### Online content

Survey images, cloud maps, earthquakes, typhoons, space station orbits and the daily picture come from the public services of each data provider. When the app requests them, those servers see your IP address and other ordinary request details. Sources are listed in the app under "About Star Map → Data and image sources".

## 3. Advertising

The app shows ads to support development. The ad SDK starts only after you accept this policy.

<!-- china -->
The version published in app stores in mainland China uses the Pangle (CSJ) ad SDK:

- **Provider**: Beijing Juliang Engine Network Technology Co., Ltd.
- **Purpose**: ad delivery and anti-fraud
- **Information**: OAID, Android ID, IP address, OS version and network type. After you accept, it may read the sensor list for anti-fraud only.
- **Android ID**: read once by the app itself while it is in the foreground after you accept, stored on your device and passed to the SDK. It is never read in the background; the SDK's own Android ID access is turned off.
- **Turned off**: access to IMEI, IMSI, MAC address, the list of installed apps and location.
- **App-download ads**: some ads download apps, so the app declares the "install unknown apps" permission (REQUEST_INSTALL_PACKAGES). It is used only when you tap such an ad and confirm the installation.
- **Website**: https://www.csjplatform.com/
- **Privacy policy**: https://www.csjplatform.com/privacy/partner
<!-- /china -->

<!-- play -->
The version published on Google Play uses the Google Mobile Ads SDK (AdMob):

- **Provider**: Google LLC
- **Purpose**: ad delivery, ad measurement and fraud prevention
- **Information**: advertising ID, App Set ID, IP address (which may be used to infer approximate location), device model, OS version, network type, ad impressions and clicks, and crash and performance logs. The app does not give your precise location to the ad SDK.
- **Consent**: in the European Economic Area, the UK, Switzerland and other regions that require it, the app first asks for your consent to personalized ads through Google's consent form (User Messaging Platform). You can change your choice at any time under "About Star Map → Ad privacy choices".
- **Advertising ID**: you can reset it or opt out of personalized ads in your phone's system settings.
- **Privacy policy**: https://policies.google.com/privacy
- **How Google uses information from partner apps**: https://policies.google.com/technologies/partner-sites
<!-- /play -->

For every third-party SDK in the app, see the [third-party SDK list]({{sdk}}).

## 4. Permissions

| Permission | Required | Purpose |
|---|---|---|
| Network (INTERNET, ACCESS_NETWORK_STATE) | Yes | Load images, cloud maps, earthquakes, orbits and other online content; check connectivity |
| Location (ACCESS_COARSE_LOCATION, ACCESS_FINE_LOCATION) | Optional | Calculate the sky, moonrise, tonight's targets and passes for your location |
| Camera (CAMERA) | Optional | Flashlight |
| Set wallpaper (SET_WALLPAPER) | Optional | Use an astronomy picture as wallpaper |
| Storage (READ/WRITE_EXTERNAL_STORAGE, Android 9 and earlier only) | Optional | Save astronomy pictures |
| Notifications (POST_NOTIFICATIONS) | Optional | Tell you about new pictures when automatic download is on |
<!-- china -->
| Install unknown apps (REQUEST_INSTALL_PACKAGES) | Optional | Install an app you chose to download from an ad |
<!-- /china -->

## 5. Storage and security

We have no servers. Your location and settings stay on your phone and are deleted when you uninstall the app or clear its data. Information handled by third-party SDKs is kept under their own privacy policies. Almost all network requests use HTTPS; a few weather image sources that only offer HTTP are the exception.

## 6. Your choices

- **Revoke permissions** at any time in your phone's system settings.
- **Ad settings**: reset your advertising ID or opt out of personalized ads in system settings<!-- play -->; change your consent under "About Star Map → Ad privacy choices"<!-- /play -->.
- **Delete data** by uninstalling the app or clearing its data.
- **Withdraw consent**: if you no longer accept this policy, stop using and uninstall the app.

## 7. Children

The app is for a general audience and is not directed at children. If you are a minor, please use it with the knowledge and consent of a parent or guardian.

## 8. Changes to this policy

When this policy changes, we update the date at the top and let you know in the release notes or a notice at launch. For significant changes we will ask for your consent again.

## 9. Contact us

- **Developer**: Guizhou Cuscuta Science and Technology Co., Ltd.
- **Website**: {{site}}
- **Email**: {{email}} (please mention "Star Map")

We reply within 15 business days.

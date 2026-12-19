# Privacy Policy for WriteIn

**Effective Date:** December 20, 2026  
**Last Updated:** December 20, 2026

WriteIn ("the Application", "we", "our", or "us") is a local-first desktop writing application developed by Carlo Dandan (`carlodandan/writein`). We are committed to protecting your privacy and ensuring you maintain complete ownership and control over your creative work.

This Privacy Policy explains how WriteIn handles data when you use the Application, whether downloaded from the Microsoft Store, GitHub Releases, or other distribution platforms.

---

## 1. Summary

* **No Account Required:** You do not need to create an account or sign in to use WriteIn.
* **Local-First Storage:** All your manuscripts, characters, notes, locations, timelines, worldbuilding entries, attachments, and settings are stored **locally on your device**.
* **No Telemetry or Tracking:** We do not collect analytics, usage statistics, crash reports, advertising identifiers, or personal information.
* **No Cloud Sync by Default:** Your writing is never uploaded to our servers.

---

## 2. Information We Do Not Collect

WriteIn does **not** collect, transmit, or store any of the following on external servers:
* Personal identifying information (name, email address, phone number, etc.)
* Content you write, import, or attach within the Application
* Device fingerprints, IP addresses, or location data
* Behavioral analytics, telemetry, or diagnostic logs

---

## 3. How Your Data Is Stored (Local Data)

All data created or imported in WriteIn is stored locally in an SQLite database and associated application directories on your operating system. This includes:
* Manuscripts, chapters, scenes, and version history
* Story elements (characters, relationships, locations, timelines, worldbuilding, notes, and tags)
* Writing sessions, word counts, and goals
* Attachments and reference files you explicitly add
* Local backups, trash/deleted items, and editor preferences

Because this data resides entirely on your device, **you are responsible for backing up your files** and securing access to your device.

---

## 4. Network Activity & Optional Features

While WriteIn is designed to work completely offline, certain features initiate network requests strictly for functionality:

### A. Encrypted Device-to-Device Transfer (Optional)
If you choose to use the **Device Transfer** feature to move your projects between your own devices:
* Data is encrypted directly on your device (`transferCrypto`) before being transferred.
* The transfer is initiated only when you explicitly start it and is used solely to deliver your selected project data to your destination device.
* We do not inspect, store, or retain your transferred data on any server.

### B. Application Updates
WriteIn includes an update checker (`useUpdater` / `updater`) that periodically checks for newer versions of the Application (e.g., via GitHub Releases).
* This check only transmits standard HTTP request metadata (such as your IP address, which is inherent to any internet request, and the app version/user agent) to the update host (e.g., GitHub) to determine if a newer version is available.
* No personal data or writing content is ever sent during update checks.
* Note: If you installed WriteIn through the Microsoft Store or another app store, updates may be managed directly by that store under their respective privacy policies.

### C. Deep Links
WriteIn supports custom deep links (`deepLinkService`) to allow opening the Application or navigating to specific views from external links or the companion website. Deep links are processed locally on your device and do not transmit your project data externally.

---

## 5. File System & Permissions

To provide core writing functionality, WriteIn accesses files and directories only as needed:
* **Local App Data:** To read and write your project database, settings, and local backups.
* **User-Selected Files:** When you explicitly import documents (e.g., manuscripts, attachments) or export/compile your work (e.g., `.docx`, backups), WriteIn only accesses the files and folders you choose through your operating system's file dialog.

---

## 6. Third-Party Services & App Stores

If you download WriteIn from a third-party distribution platform such as the **Microsoft Store**, that platform may collect certain diagnostic, installation, or purchase-related information in accordance with its own privacy policy. We do not have control over or access to personal data collected by third-party app stores.

* For Microsoft Store privacy practices, please refer to the [Microsoft Privacy Statement](https://privacy.microsoft.com/privacystatement).

---

## 7. Data Deletion & User Control

You have full control over your data at all times:
* You can edit, export, or permanently delete projects, attachments, and backups directly within WriteIn (including emptying the in-app Trash).
* Uninstalling WriteIn removes the Application, though your local database/backups may remain in your OS user data directory until you manually delete them, ensuring you do not accidentally lose your writing.

---

## 8. Children's Privacy

WriteIn does not knowingly collect any personal information from anyone, including children under the age of 13 (or the equivalent minimum age in your jurisdiction). Because the Application operates locally without data collection, it is safe for general audiences.

---

## 9. Changes to This Privacy Policy

We may update this Privacy Policy from time to time to reflect changes in WriteIn's features or legal requirements. Any updates will be posted in the `PRIVACY.md` file in the repository and on the official website, with the "Last Updated" date revised accordingly.

---

## 10. Contact Information

If you have any questions or concerns about this Privacy Policy or WriteIn's data practices, please reach out via:

* **Developer:** Carlo Dandan
* **GitHub Repository:** [https://github.com/carlodandan/writein](https://github.com/carlodandan/writein)
* **Issues / Support:** [https://github.com/carlodandan/writein/issues](https://github.com/carlodandan/writein/issues)
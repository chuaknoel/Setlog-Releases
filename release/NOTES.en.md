# Setlog 1.2.0

[한국어](./NOTES.ko.md) | **English** | [日本語](./NOTES.ja.md) | [Français](./NOTES.fr.md) | [Deutsch](./NOTES.de.md)

**Official release** · Android 8+

[Download APK](https://github.com/chuaknoel/Setlog-Releases/releases/download/v1.2.0/Setlog-1.2.0.apk) · [Website](https://chuaknoel.github.io/Setlog-Releases/)

If you installed the previous GitHub build, update it with the new APK without uninstalling the app. The signing certificate is unchanged.

Installs alongside 1.1. Records do not transfer automatically. Keep the old app and its data. Device testing is pending. Automatic error reporting is off. The QA build stores data separately.

## What changed

- Adding a set while editing an earlier workout now saves it to that date. The limit is five sets per exercise per day.
- Search recognizes more spellings and spacing variations in exercise names.
- The app reads commas and periods according to your language. It asks you to confirm ambiguous weights, weights over 500 kg or counts over 300 reps. Timed exercises skip the rep warning.

## Your records and backups

Records stay on your phone. Export completed sets before switching phones. **Backups are unencrypted.** Keep them private. Each file holds up to 4 MiB. If there are several parts, restore each file separately. If the exercise already has a record for that date, the import skips that exercise.

## Language and error reporting

The app uses the first supported language in your phone’s preferences and falls back to English if none match. You can select any of the five languages above in the app or switch back to automatic selection.

This release does not send automatic error reports.

## Still to test on a phone

Editing across midnight, entering decimals on the phone keyboard and retrying a multi-file export after canceling.

[About the app](../README.en.md)

## Copyright and credits

© 2026 chuaknoel. All rights reserved.

Third-party artwork and software remain under their respective licenses.

Some exercise illustrations are adapted from [Greg Priday / Everkinetic](https://github.com/everkinetic/data), with changes to colors, linework and spacing. The adaptations are licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

[Third-party notices](../THIRD_PARTY.md)

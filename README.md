# Teams meeting zZZ

Tampermonkey userscript for the Teams web app. While a call or meeting is active, all icons in the left app rail fade to grey, count badges are hidden, and a small "zZZ" pill shows why; it all fades back when the meeting ends.

| Before (no meeting) | After (in a meeting) |
| --- | --- |
| ![Rail with colourful icons and count badges](docs/before.png) | ![Rail greyed out, badges hidden, zZZ pill](docs/after.png) |

## Install

Open the raw file with Tampermonkey installed: https://raw.githubusercontent.com/christoph-teichmeister/teams-meeting-zzz/main/teams-meeting-zzz.user.js

Tampermonkey then updates it from the same URL. Versions are CalVer `YYYY.MM.V` (V counts per month); bump `@version` on every change, or no update is offered.

## How it works

- Meeting = a hang-up button exists in the DOM (`IN_MEETING` selectors at the top of the script).
- Rail selectors (`RAIL`) are guesses (`app-bar`); adjust if Teams renames them.
- The script polls once per second; one `querySelector` costs microseconds.

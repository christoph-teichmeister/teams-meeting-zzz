# Teams meeting zZZ

Tampermonkey userscript for the Teams web app. While a call or meeting is active, red notification badges turn into a grey "zZZ" pill, the icon underneath fades to grey, and everything fades back when the meeting ends.

## Install

Open the raw file with Tampermonkey installed: https://raw.githubusercontent.com/christoph-teichmeister/teams-meeting-zzz/main/teams-meeting-zzz.user.js

Tampermonkey then updates it from the same URL. Versions are CalVer `YYYY.MM.V` (V counts per month); bump `@version` on every change, or no update is offered.

## How it works

- Meeting = a hang-up button exists in the DOM (`IN_MEETING` selectors at the top of the script).
- Badge selectors are guesses (`.fui-CounterBadge`, `*badge*`); presence dots are excluded. If Teams renames things, adjust the selector lists.
- The script polls once per second; one `querySelector` costs microseconds.

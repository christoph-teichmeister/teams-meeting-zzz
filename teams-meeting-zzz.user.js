// ==UserScript==
// @name         Teams: mute red badges during meetings
// @namespace    chris
// @version      2026.12.8
// @description  While a Teams call/meeting is active, show "zZZ" instead of notification badges and grey out their icons.
// @match        https://teams.microsoft.com/*
// @match        https://teams.cloud.microsoft/*
// @match        https://teams.live.com/*
// @run-at       document-idle
// @updateURL    https://raw.githubusercontent.com/christoph-teichmeister/teams-meeting-zzz/main/teams-meeting-zzz.user.js
// @downloadURL  https://raw.githubusercontent.com/christoph-teichmeister/teams-meeting-zzz/main/teams-meeting-zzz.user.js
// @icon         https://raw.githubusercontent.com/christoph-teichmeister/teams-meeting-zzz/main/icon.png
// @grant        GM_addStyle
// ==/UserScript==

(function () {
  'use strict';

  // Meeting = a hang-up / leave button exists. Add selectors here if Teams renames them.
  const IN_MEETING = [
    '#hangup-button',
    '[data-tid="hangup-button"]',
    '[data-tid="call-hangup"]',
    '[data-tid="calling-unified-bar"]',
    '[data-tid="meeting-stage"]',
  ].join(',');

  // Badge selectors: Fluent CounterBadge + Teams' own "*badge*" data-tids / classes.
  const BADGES = [
    '.fui-CounterBadge',
    '[data-tid*="badge" i]',
    '[class*="badge" i]',
    '[class*="unread" i] [class*="count" i]',
  ];
  // Presence dots are badges too: leave them alone.
  const NOT = ':not([class*="presence" i]):not([data-tid*="presence" i])';
  const sel = BADGES.map((s) => s + NOT);
  const ANY = BADGES.slice(0, 3).join(','); // siblings of a badge = the icon; dim only those, not the badge
  const M = 'html.tm-in-meeting ';
  GM_addStyle(`
    ${sel.map((s) => M + s).join(',')} {
      font-size: 0 !important; color: transparent !important;
      background: #888 !important; 
      padding: 0 !important; text-indent: 0 !important; text-align: center !important; display: inline-flex !important;
      align-items: center; justify-content: center; box-sizing: border-box !important;
      height: 14px !important; width: 26px !important; min-width: 26px !important; max-width: none !important;
      border-radius: 7px !important; overflow: visible !important; white-space: nowrap;
    }
    ${sel.map((s) => M + s + ' > *').join(',')} { display: none !important; }
    ${sel.map((s) => M + s + '::after').join(',')} {
      content: "zZZ"; display: block; width: 100%; text-align: center; font-size: 9px; font-weight: 600; line-height: 1; margin-top: 1px; color: #fff; /* margin-top = vertical nudge */
    }
    ${sel.map((s) => M + ':has(> ' + s + ') > :not(' + ANY + ')').join(',')} {
      opacity: .5 !important; filter: grayscale(1) !important;
    }
    ${sel.map((s) => ':has(> ' + s + ') > :not(' + ANY + ')').join(',')} {
      transition: opacity .6s, filter .6s;
    }
    ${sel.map((s) => M + s).join(',')} { animation: tm-fade-in-a .6s; }
    ${sel.map((s) => 'html.tm-was:not(.tm-in-meeting) ' + s).join(',')} { animation: tm-fade-in-b .6s; }
    @keyframes tm-fade-in-a { from { opacity: 0 } }
    @keyframes tm-fade-in-b { from { opacity: 0 } }
  `);

  let last = null;
  setInterval(() => {
    const now = !!document.querySelector(IN_MEETING);
    if (now !== last) {
      last = now;
      document.documentElement.classList.toggle('tm-in-meeting', now);
      if (!now) document.documentElement.classList.add('tm-was'); // enables fade-in after a meeting
    }
  }, 1000);
})();

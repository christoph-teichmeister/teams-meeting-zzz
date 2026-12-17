// ==UserScript==
// @name         Teams: mute red badges during meetings
// @namespace    chris
// @version      2026.12.12
// @description  While a Teams call/meeting is active, grey out all icons in the left app rail.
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

  // Left app rail. Guesses: add selectors here if Teams renames them.
  const RAIL = [
    '[data-tid="app-bar-wrapper"]',
    '[data-tid="app-bar"]',
    '#app-bar',
  ].join(',');
  // Badges (counts) are hidden in meetings. Guesses; presence dots are left alone.
  const BADGES = RAIL.split(',').flatMap((r) =>
    ['.fui-CounterBadge', '[data-tid*="badge" i]', '[class*="badge" i]']
      .map((b) => 'html.tm-in-meeting ' + r + ' ' + b + ':not([class*="presence" i]):not([data-tid*="presence" i])'));
  GM_addStyle(`
    ${BADGES.join(',')} { visibility: hidden !important; }
    ${RAIL} { transition: opacity .6s, filter .6s; }
    ${RAIL.split(',').map((s) => 'html.tm-in-meeting ' + s).join(',')} { opacity: .5 !important; filter: grayscale(1) !important; }
    html.tm-in-meeting::after {
      content: "zZZ"; position: fixed; left: 34px; transform: translateX(-50%); bottom: 12px; z-index: 2147483647; pointer-events: none;
      padding: 2px 8px; border-radius: 9px; background: #888; color: #fff; font: 600 11px/14px sans-serif;
      animation: tm-fade-in .6s; /* shortcut: fixed, centred on an assumed 68px rail, not anchored to it; move if it overlaps */
    }
    @keyframes tm-fade-in { from { opacity: 0 } }
  `);

  let last = null;
  setInterval(() => {
    const now = !!document.querySelector(IN_MEETING);
    if (now !== last) {
      last = now;
      document.documentElement.classList.toggle('tm-in-meeting', now);
    }
  }, 1000);
})();

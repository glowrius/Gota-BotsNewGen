// ==UserScript==
// @name         Gota Bots New Gen – Control Panel
// @namespace    https://gota.io/
// @version      1.1.0
// @description  Adds a UI-only Start/Stop and mode selection panel to Gota.io.
// @match        https://gota.io/*
// @match        https://www.gota.io/*
// @run-at       document-end
// ==/UserScript==

(() => {
  'use strict';

  const PANEL_ID = 'gota-bots-newgen-panel';

  function createPanel() {
    if (document.getElementById(PANEL_ID)) return;

    const panel = document.createElement('div');
    panel.id = PANEL_ID;
    panel.style.cssText = `
      position: fixed;
      top: 16px;
      right: 16px;
      z-index: 2147483647;
      display: flex;
      flex-direction: column;
      gap: 8px;
      min-width: 160px;
      padding: 12px;
      border-radius: 10px;
      background: rgba(20, 20, 20, 0.92);
      color: white;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);
      font: 14px Arial, sans-serif;
    `;

    const title = document.createElement('strong');
    title.textContent = 'Gota Bots NewGen';

    const modeLabel = document.createElement('label');
    modeLabel.textContent = 'Mode';
    modeLabel.style.cssText = 'display:flex; flex-direction:column; gap:4px;';

    const modeSelect = document.createElement('select');
    modeSelect.setAttribute('aria-label', 'Mode');
    modeSelect.style.cssText = `
      width: 100%;
      box-sizing: border-box;
      border: 0;
      border-radius: 6px;
      padding: 8px;
      color: #222;
      background: white;
      font: 14px Arial, sans-serif;
    `;

    [
      { value: 'feeder-mode', text: 'Feeder Mode' },
      { value: 'mega-boss', text: 'Mega Boss' },
    ].forEach(({ value, text }) => {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = text;
      modeSelect.appendChild(option);
    });
    modeLabel.appendChild(modeSelect);

    const status = document.createElement('span');
    status.id = `${PANEL_ID}-status`;
    status.textContent = 'Status: Stopped';

    const controls = document.createElement('div');
    controls.style.cssText = 'display:flex; gap:8px;';

    const start = document.createElement('button');
    start.type = 'button';
    start.textContent = 'Start';

    const stop = document.createElement('button');
    stop.type = 'button';
    stop.textContent = 'Stop';

    [start, stop].forEach((button) => {
      button.style.cssText = `
        flex: 1;
        border: 0;
        border-radius: 6px;
        padding: 8px;
        cursor: pointer;
        color: white;
        background: #3a7bd5;
        font: 14px Arial, sans-serif;
      `;
    });

    stop.style.background = '#b64b4b';

    start.addEventListener('click', () => {
      status.textContent = 'Status: Running';
      status.style.color = '#72d572';
    });

    stop.addEventListener('click', () => {
      status.textContent = 'Status: Stopped';
      status.style.color = 'white';
    });

    controls.append(start, stop);

    const copyright = document.createElement('small');
    copyright.textContent = '© 2026 Gota-BotsNewGen';
    copyright.style.cssText = 'opacity:0.7; text-align:center;';

    panel.append(title, modeLabel, status, controls, copyright);
    document.documentElement.appendChild(panel);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createPanel, { once: true });
  } else {
    createPanel();
  }
})();

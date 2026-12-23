// ==UserScript==
// @name         RFD - RealFlight Dispatcher (for SimBrief)
// @namespace    https://dispatch.simbrief.com/
// @version      2.2
// @description  RFD is now called TarmacSync. This last version only tells you how to switch.
// @match        https://dispatch.simbrief.com/*
// @updateURL    https://raw.githubusercontent.com/vPilotMcWillem/RFD-Realflight-Dispatcher-for-SimBrief/main/RFD.user.js
// @downloadURL  https://raw.githubusercontent.com/vPilotMcWillem/RFD-Realflight-Dispatcher-for-SimBrief/main/RFD.user.js
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  // RFD is now TarmacSync. This last version does nothing but say so. The AirLabs key and
  // settings stay in the browser (localStorage), and TarmacSync uses the same ones.
  const INSTALL = 'https://vpilotmcwillem.github.io/TarmacSync/install.html';
  const LATER = 'rfd_moved_later';

  function show() {
    let hidden = false;
    try { hidden = !!sessionStorage.getItem(LATER); } catch (e) { /* no storage: just show it */ }
    if (hidden || document.getElementById('rfd-moved')) return;
    const hasNew = !!document.getElementById('tsync-toolbar');
    const box = document.createElement('div');
    box.id = 'rfd-moved';
    Object.assign(box.style, {
      position: 'fixed', bottom: '146px', right: '16px', zIndex: 99999, width: '340px', boxSizing: 'border-box', padding: '14px 16px',
      background: '#16243F', color: '#EDFAFF', border: '1px solid #FFB323', borderRadius: '10px',
      font: '13px/1.45 sans-serif', boxShadow: '0 4px 20px rgba(0,0,0,.4)',
    });
    const title = document.createElement('strong');
    title.textContent = 'RFD is now TarmacSync';
    const list = document.createElement('ol');
    list.style.cssText = 'margin:6px 0 10px;padding-left:18px';
    if (!hasNew) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = INSTALL; a.target = '_blank'; a.rel = 'noopener'; a.style.color = '#FFB323';
      a.textContent = 'Install TarmacSync';
      li.append(a, ' (free, one click). Your API key and settings stay.');
      list.append(li);
    }
    const remove = document.createElement('li');
    remove.textContent = 'Remove RFD: Tampermonkey icon, Dashboard, the bin at "RFD - RealFlight Dispatcher (for SimBrief)".';
    list.append(remove);
    const later = document.createElement('button');
    later.type = 'button';
    later.textContent = 'Later';
    later.style.cssText = 'height:32px;padding:0 10px;color:#EDFAFF;background:#16243F;border:1px solid #2C4170;border-radius:6px;cursor:pointer';
    later.addEventListener('click', () => { try { sessionStorage.setItem(LATER, '1'); } catch (e) { /* fine */ } box.remove(); });
    box.append(title, list, later);
    document.body.appendChild(box);
  }

  // A moment later, so that TarmacSync, when it is installed too, has made its toolbar.
  setTimeout(show, 2000);
})();

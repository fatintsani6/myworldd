/**
 * letter.js
 * Handles the "open the bottle" interaction and typewriter reveal.
 * Letter text comes from OCEAN_SETTINGS.letterParagraphs (config/settings.js).
 */
(function (window, document) {
  'use strict';

  const OCEAN    = window.OCEAN;
  const SETTINGS = window.OCEAN_SETTINGS || {};

  const LETTER_PARAGRAPHS = (SETTINGS.letterParagraphs && SETTINGS.letterParagraphs.length)
    ? SETTINGS.letterParagraphs
    : [
        'I wanted to send this the way old sailors sent word home — sealed up, set adrift, and trusted to find its way to you.',
        "Today is your day. I hope it's easy, warm, and full of little things that make you smile. You deserve all of that.",
        'Thank you for making ordinary days feel worth remembering. This little corner of the internet is just my way of saying you mean a lot to me.',
        'Whatever you do today, I hope you are surrounded by people who love you. Happy birthday, Nabila.'
      ];

  let typed = false;

  function typeParagraphs(container, paragraphs, onDone) {
    if (OCEAN.config.prefersReducedMotion) {
      container.innerHTML = paragraphs.map((p) => `<p>${p}</p>`).join('');
      onDone?.();
      return;
    }

    container.innerHTML = '';
    let pIndex = 0;
    let cIndex = 0;
    let currentP  = null;
    let textNode  = null;
    const caret = document.createElement('span');
    caret.className = 'letter__caret';

    function typeChar() {
      if (pIndex >= paragraphs.length) {
        caret.remove();
        onDone?.();
        return;
      }
      if (!currentP) {
        currentP = document.createElement('p');
        textNode = document.createTextNode('');
        currentP.appendChild(textNode);
        currentP.appendChild(caret);
        container.appendChild(currentP);
      }

      const text = paragraphs[pIndex];
      cIndex++;
      textNode.data = text.slice(0, cIndex);

      if (cIndex >= text.length) {
        pIndex++;
        cIndex = 0;
        currentP = null;
        setTimeout(typeChar, 320);
      } else {
        const lastChar = text[cIndex - 1];
        let delay = 13 + Math.random() * 16;
        if ('.!?'.includes(lastChar))  delay += 220;
        else if (',;:—'.includes(lastChar)) delay += 110;
        setTimeout(typeChar, delay);
      }
    }

    typeChar();
  }

  function initLetter() {
    const stage = document.querySelector('.letter__bottle-stage');
    const panel = document.querySelector('.letter__panel');
    const body  = document.querySelector('.letter__body');

    if (!stage || !panel || !body) return;

    function openLetter() {
      if (typed) return;
      typed = true;
      stage.classList.add('is-opened');
      panel.classList.add('is-open');
      setTimeout(() => {
        typeParagraphs(body, LETTER_PARAGRAPHS, () => {
          OCEAN.bus.emit('letter:revealed');
        });
      }, OCEAN.config.prefersReducedMotion ? 0 : 380);
    }

    stage.addEventListener('click', openLetter);
    stage.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLetter();
      }
    });
    stage.setAttribute('role', 'button');
    stage.setAttribute('tabindex', '0');
    stage.setAttribute('aria-label', 'Open the letter');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLetter);
  } else {
    initLetter();
  }
})(window, document);

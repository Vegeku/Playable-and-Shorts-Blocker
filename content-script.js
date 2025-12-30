(() => {
  "use strict";

  const KEYWORD_PATTERNS = [/playables?/i, /\bshorts?\b/i];
  const CONTAINER_SELECTOR = [
    "ytd-guide-entry-renderer",
    "ytd-mini-guide-entry-renderer",
    "ytd-reel-shelf-renderer",
    "ytd-rich-section-renderer",
    "ytd-rich-item-renderer",
    "ytd-reel-item-renderer",
    "ytd-item-section-renderer",
    "ytd-video-renderer",
    "ytd-grid-video-renderer",
    "ytd-grid-playlist-renderer",
    "ytd-compact-video-renderer",
    "ytd-compact-playlist-renderer",
    "ytd-shelf-renderer"
  ].join(",");
  const ATTRIBUTE_SELECTOR = "[aria-label],[title]";
  const SHORTS_LINK_SELECTOR = 'a[href*="/shorts"]';

  const removedContainers = new WeakSet();

  function isElement(node) {
    return node && node.nodeType === Node.ELEMENT_NODE;
  }

  function canQuerySelectorAll(node) {
    return node && typeof node.querySelectorAll === "function";
  }

  function textMatchesKeyword(text) {
    if (!text) return false;
    return KEYWORD_PATTERNS.some((re) => re.test(text));
  }

  function elementHasKeywordAttribute(element) {
    return (
      textMatchesKeyword(element.getAttribute("aria-label")) ||
      textMatchesKeyword(element.getAttribute("title"))
    );
  }

  function findContainerFor(node) {
    if (!isElement(node)) return null;
    return node.closest(CONTAINER_SELECTOR) || node;
  }

  function isProtectedContainer(container) {
    return container === document.body || container === document.documentElement;
  }

  function removeContainerFor(element) {
    const container = findContainerFor(element);
    if (!container) return;
    if (isProtectedContainer(container)) return;
    if (removedContainers.has(container)) return;

    removedContainers.add(container);
    container.remove();
  }

  function scanTextNodes(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        return textMatchesKeyword(node.nodeValue)
          ? NodeFilter.FILTER_ACCEPT
          : NodeFilter.FILTER_SKIP;
      }
    });

    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      removeContainerFor(node.parentElement);
    }
  }

  function scanAttributes(root) {
    if (!canQuerySelectorAll(root)) return;

    const candidates = root.querySelectorAll(ATTRIBUTE_SELECTOR);
    for (const el of candidates) {
      if (elementHasKeywordAttribute(el)) removeContainerFor(el);
    }

    const shortsLinks = root.querySelectorAll(SHORTS_LINK_SELECTOR);
    for (const el of shortsLinks) {
      removeContainerFor(el);
    }
  }

  function scan(root) {
    if (!root) return;
    scanTextNodes(root);
    scanAttributes(root);
  }

  scan(document);

  const observer = new MutationObserver((mutationRecords) => {
    for (const mutation of mutationRecords) {
      for (const node of mutation.addedNodes) {
        if (isElement(node)) scan(node);
      }
    }
  });

  observer.observe(document.documentElement, { childList: true, subtree: true });
})();

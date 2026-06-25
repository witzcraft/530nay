const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "TEXTAREA", "INPUT", "NOSCRIPT"]);
const MARKER = "data-530nay";

// Match only "Trump" when it directly precedes "Account"/"Accounts", and replace
// just that word — the "Account(s)" on the page is left untouched, so plurals
// (and any custom term) work automatically with no special-casing.
const TARGET_REGEX = /\bTrump(?=\s+Accounts?\b)/gi;

const DEFAULT_REPLACEMENT = "530A";

let replaceFn = null;

function buildReplaceFn(replacement) {
  const term = (replacement || "").trim() || DEFAULT_REPLACEMENT;
  return () => term;
}

function replaceInTextNode(node) {
  if (!replaceFn) return;

  const parent = node.parentElement;
  if (!parent || parent.hasAttribute(MARKER)) return;
  if (SKIP_TAGS.has(parent.tagName)) return;

  const text = node.nodeValue;
  TARGET_REGEX.lastIndex = 0;
  if (!TARGET_REGEX.test(text)) return;

  TARGET_REGEX.lastIndex = 0;
  const newText = text.replace(TARGET_REGEX, replaceFn);
  if (newText === text) return;

  const span = document.createElement("span");
  span.setAttribute(MARKER, "true");
  span.textContent = newText;
  parent.replaceChild(span, node);
}

function walkDOM(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      if (SKIP_TAGS.has(parent.tagName)) return NodeFilter.FILTER_REJECT;
      if (parent.hasAttribute(MARKER)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(replaceInTextNode);
}

function observe() {
  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (node.nodeType === Node.TEXT_NODE) {
          replaceInTextNode(node);
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          walkDOM(node);
        }
      }
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });
}

chrome.storage.sync.get(["active", "replacement"], (result) => {
  // Active by default — works out of the box with no configuration.
  const active = result.active !== false;
  if (!active) return;

  replaceFn = buildReplaceFn(result.replacement);
  walkDOM(document.body);
  observe();
});

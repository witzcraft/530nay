# 530Nay

A Chrome extension that renames **"Trump Account"** to **"530A Account"** on every
web page you read.

The newborn savings account for children born 2025–2028 is real money: $1,000 from
the U.S. Treasury, growing tax-deferred. 530Nay just takes the name off, so the
branding isn't a reason to skip a genuine benefit for your kid.

## Install

- **Chrome Web Store:** _(link coming once the listing is live)_
- **From source:** clone this repo, open `chrome://extensions`, turn on
  **Developer mode**, click **Load unpacked**, and select this folder.

## How it works

A small content script runs on each page. It matches "Trump" only where it directly
precedes "Account"/"Accounts" and replaces just that word with "530A" — the
surrounding text and plurals are left alone. Content that loads after the page does
is handled with a `MutationObserver`.

Open the toolbar popup to pause it or set your own replacement word.

## Privacy

No accounts, no tracking, no servers. The only things stored are your on/off toggle
and optional custom replacement, kept in your browser via `chrome.storage.sync`. The
extension sends nothing anywhere.

## Permissions

- `storage` — remember your toggle and custom replacement.
- Host access (`<all_urls>`) — the replacement has to run on whatever page you're
  reading; it can't know in advance which sites mention the term.

## Landing page

<https://530nay.com>

## License

MIT — see [LICENSE](LICENSE).

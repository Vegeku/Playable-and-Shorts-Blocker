# YouTube Playables/Shorts Remover

Lightweight Chrome extension that removes YouTube sections containing Playables or Shorts
so the main browsing surfaces stay focused and less noisy.

## Tech stack

![JavaScript](https://img.shields.io/badge/JavaScript-ES2020-F7DF1E?logo=javascript&logoColor=000)
![Chrome Extension](https://img.shields.io/badge/Chrome%20Extension-MV3-4285F4?logo=googlechrome&logoColor=fff)

## Why this exists

I built this because I could not find a Chrome extension that reliably removes Playables and
Shorts across YouTube surfaces (home feed, shelves, sidebar, and rich sections) at the time.
This is a small, focused solution that does one job well.

## Current solutions

When I looked, most options I found focused on hiding Shorts or required manual channel
filtering, but did not address Playables or remove matching sections across multiple YouTube
surfaces. This extension focuses on removing both Playables and Shorts wherever they appear.

These links are based on current Chrome Web Store search results and can change over time.

### Shorts-focused extensions (Chrome Web Store)

- <img src="https://lh3.googleusercontent.com/yhceWQbXd08xDwZHIUQIdrzWOaEokadUOqKfwAkDBMWFSXaE583AYXIDVG-ALC_YyBfvaUjklCzjSApNe9D_v51Q=s128-rj-sc0x00ffffff" alt="Chrome Web Store" width="16" height="16"> [Remove YouTube Shorts](https://chrome.google.com/webstore/detail/remove-youtube-shorts/mgngbgbhliflggkamjnpdmegbkidiapm)
- <img src="https://lh3.googleusercontent.com/Oo2cDEqxrhnVKGQXY-0kX_AZ8XYZqFcfZXfd029GwN2j17UvZCsqJJ3B_6oGpjKAa81Fd3dJ6ZrDGNNWluHa57Hl8Q=s128-rj-sc0x00ffffff" alt="Chrome Web Store" width="16" height="16"> [ShortsBlocker - Remove Shorts from YouTube](https://chrome.google.com/webstore/detail/shortsblocker-remove-shor/oahiolknhkbpcolgnpljehalnhblolkm)
- <img src="https://lh3.googleusercontent.com/GI6o93ckEhswmuKfPJi8fgSLE74kCGE37KvyaSg4axeBurp2jy6Ec6Pn6DA5eWDeUvrmpuke0gs8EguFDztIx6tp2Uc=s128-rj-sc0x00ffffff" alt="Chrome Web Store" width="16" height="16"> [Unhook - Remove YouTube Recommended & Shorts](https://chrome.google.com/webstore/detail/unhook-remove-youtube-rec/khncfooichmfjbepaaaebmommgaepoid)
- <img src="https://lh3.googleusercontent.com/1oNTDjGq9GpVdyVh8yJnRpxUROtL3g5bZhMwpD2yRcxaMa0PDgX8pNF6CKd2orUNxRCl7Y1AGbaObWeM4wta4wmrUg=s128-rj-sc0x00ffffff" alt="Chrome Web Store" width="16" height="16"> [Youtube-shorts block](https://chrome.google.com/webstore/detail/youtube-shorts-block/jiaopdjbehhjgokpphdfgmapkobbnmjp)
- <img src="https://lh3.googleusercontent.com/1k4Kp88UE4whPtgbE6T8KRvU3odH4lcenesEq-3SzrayZE8RJvfTPZ8JacGY1Crt2OSOyctKTylWtZ31yEfPKQPBMQ=s128-rj-sc0x00ffffff" alt="Chrome Web Store" width="16" height="16"> [Shorts Remover for YouTube Subscriptions](https://chrome.google.com/webstore/detail/shorts-remover-for-youtub/apdnbhhgdaocpnifchcoejbekkdjpgnj)
- <img src="https://lh3.googleusercontent.com/olNsYinI1LrQkHkg60ze1t3QyIXNZsXBeLozyDGdX7pd_fF1QrQzrwy14rYWF24gGX3mNDeCwhWR_-o5yduIDhJO=s128-rj-sc0x00ffffff" alt="Chrome Web Store" width="16" height="16"> [Delete YouTube Shorts From History](https://chrome.google.com/webstore/detail/delete-youtube-shorts-fro/ofblaconiohlgkhkpihnhfcjcnmgjmfi)
- <img src="https://lh3.googleusercontent.com/2AXr1B5CXh4V_8ONkOEAhKI_v9dIR4w3jbsUxsrkgClJb2MxP7y350jFAFvFqfg8kYOWqDepjOvk7dUOu0dY1cel3w=s128-rj-sc0x00ffffff" alt="Chrome Web Store" width="16" height="16"> [YouTube Shorts Remover](https://chrome.google.com/webstore/detail/youtube-shorts-remover/ocfhhjkjmnhkmjiljgngmhepmpckpgfm)
- <img src="https://lh3.googleusercontent.com/pShFXfSx3khC1BmCiOW0CCDI6kxpxg_ti812YG6IotJtzxHgtKpVNNCF3MP7cszAHPXouWcZBRQAtzhscooyIf-_rg=s128-rj-sc0x00ffffff" alt="Chrome Web Store" width="16" height="16"> [Youtube Shorts Remover](https://chrome.google.com/webstore/detail/youtube-shorts-remover/dfohmjemkkjcachimcobiffbdfcpafph)
- <img src="https://lh3.googleusercontent.com/5fvyRcNw7ooVVIqqDXE8qTvBgPe5HoxB5i_GrpIF1uMzH4UZzELDCWbCqA_q3mAQhr9WQeijO3Ms5xklG6XTezMuHpc=s128-rj-sc0x00ffffff" alt="Chrome Web Store" width="16" height="16"> [remove shorts for youtube](https://chrome.google.com/webstore/detail/remove-shorts-for-youtube/mdfinipnjnpgkdhmopphfgbnjhbipelk)
- <img src="https://lh3.googleusercontent.com/GvYxTMLfihhECLM1fNkwf1wYyxlWwE4LXT19EYMvVe1MuzAHX7F4lwPopVok3mske3zv-uysqX5Pxc887ge-An5y2w=s128-rj-sc0x00ffffff" alt="Chrome Web Store" width="16" height="16"> [YouTube Shorts Remover](https://chrome.google.com/webstore/detail/youtube-shorts-remover/idpjokbphjogopagafnehimljmngbhkm)

### Playables or declutter-focused extensions (Chrome Web Store)

- <img src="https://lh3.googleusercontent.com/mJ8MPDv1guma7lijlYkYVjrSDkddwFN6ywtoD30eN4VTK5FUzUriw-H3w_73YBqMioTEFP8ALiFh13IfbX7uwhWQ=s128-rj-sc0x00ffffff" alt="Chrome Web Store" width="16" height="16"> [YouTube Shorts & Playables Blocker](https://chrome.google.com/webstore/detail/youtube-shorts-playables/mpadobaandjjefljldhakgkelhgdeohe)
- <img src="https://lh3.googleusercontent.com/fFcgsQpKkhuFD6MDXwK5x11I95chEl7OUi8OJPzZ0OrZPV9loe5mGPD3_SF-_zjE0LcNysGd5zSfAf5rKJXrPBAizg=s128-rj-sc0x00ffffff" alt="Chrome Web Store" width="16" height="16"> [Hide YouTube Playables](https://chrome.google.com/webstore/detail/hide-youtube-playables/nbcmceicbebchjdgcmjkecboabbjeffo)
- <img src="https://lh3.googleusercontent.com/C1a6uNj5GMTA5wOPsUdKBXcCfus-0PDQZcFFyGVgIxb4EMaXyBSeAvCQJ2JYL0g5pE-s2KbJ8r3HBLzzSAY4dqU8=s128-rj-sc0x00ffffff" alt="Chrome Web Store" width="16" height="16"> [YouTube Shorts & Playables Remover](https://chrome.google.com/webstore/detail/youtube-shorts-playables/dilmoegnonbiadmhbmaehnhogjlkikdp)
- <img src="https://lh3.googleusercontent.com/mxzOYZnr_q0acHtpOHwRJ4H3z6Tfn82jinuszR7-3Th3ei4HZP1cqPEqDAzkmppGo8BPOWbT3OkpE3yPJrrpoFLpCgU=s128-rj-sc0x00ffffff" alt="Chrome Web Store" width="16" height="16"> [YouTube Grid Enhancer](https://chrome.google.com/webstore/detail/youtube-grid-enhancer/ahkcoaikbkcfofgfelocidgmnafdholk)
- <img src="https://lh3.googleusercontent.com/zKTOISND9rpYb2jr-wQ9HMJ72NeJzs-iSwA-kviUXFMP-DZN0a4NBz949lcgCkiohrK-XeJyL_v85Q3SyVcSfciO=s128-rj-sc0x00ffffff" alt="Chrome Web Store" width="16" height="16"> [YouTube Shorts Blocker - Remove Shorts, Games, and more from YouTube](https://chrome.google.com/webstore/detail/youtube-shorts-blocker-re/hdegkidfaoiaecampdlcejabdhnhaclg)
- <img src="https://lh3.googleusercontent.com/2tnRHxlY5B_Mvqbcb_OCB_wkipZqRLshI_jUALC9zpeHhE2HKz6Hy80lPiyoCQlSk48CkX9xTx9ilSEN4TGeik-0qA=s128-rj-sc0x00ffffff" alt="Chrome Web Store" width="16" height="16"> [FocusTube: Distraction Blocker for YouTube](https://chrome.google.com/webstore/detail/focustube-distraction-blo/dnnpgmbhdojpjkpeeafgdelohfhbpiga)
- <img src="https://lh3.googleusercontent.com/4iYq_3PP24B_0MoFy1PVlim_iVrezB3Zwz6CeW5GEwVLUWMmtaG03uBBeyyTjWkoT54Bl93SQicD7IxkAKdpiWFs0g=s128-rj-sc0x00ffffff" alt="Chrome Web Store" width="16" height="16"> [YT De-Clutter: Hide Shorts, Playables, and Distractions](https://chrome.google.com/webstore/detail/yt-de-clutter-hide-shorts/ehijhgllingnfmcgdlphkbcpchcgbdcf)
- <img src="https://lh3.googleusercontent.com/egq0wOWzdvuTvIvZLabh79nICJ8N9tC-gruheK6Fc2PS4DN9lz4861m05xu7Pfzon0sxlBNA4tovM02kqVPAIU2R3A=s128-rj-sc0x00ffffff" alt="Chrome Web Store" width="16" height="16"> [YouTube Focus](https://chrome.google.com/webstore/detail/youtube-focus/dppgailgbpncddkeccgfiplmdonfloja)
- <img src="https://lh3.googleusercontent.com/dzRJvF5EgyyyLIxfqxzpnZV-8Il4BTuCBcWocDtKp99MLrSJ8znd-KXaubbL0ehW8fSTRUP26zc8d22dzdkWb9ORbA=s128-rj-sc0x00ffffff" alt="Chrome Web Store" width="16" height="16"> [YouTube Focus Mode - No Distractions](https://chrome.google.com/webstore/detail/youtube-focus-mode-%E2%80%93-no-d/iojlgfppmfhnlmmohajhofjjgnhkcmbg)
- <img src="https://lh3.googleusercontent.com/eTSIjXQ1X5NkhMKdtQulpaq_i_QKqSLeTbBLq6rfgtz7RvZusmQrsUbUIwKSD1qvotVl17MbS0LgIgzqa4dw4-B2=s128-rj-sc0x00ffffff" alt="Chrome Web Store" width="16" height="16"> [Hide YouTube Shorts](https://chrome.google.com/webstore/detail/hide-youtube-shorts/faijehadbemklcdcnjnfdnfhdcbofmfl)

## What it does

- Removes sections that contain the words "playable(s)" or "short(s)"
- Removes sections that include links to `/shorts`
- Continues to clean up as new content loads

## How it works

- A content script runs on `youtube.com` at `document_idle`
- It scans text nodes and element attributes (`aria-label` and `title`)
- If a match is found, it removes the nearest YouTube container element
- A `MutationObserver` keeps watching for newly injected content

## Installation (unpacked)

1) Open `chrome://extensions/`
2) Enable "Developer mode"
3) Click "Load unpacked"
4) Select the `playbabla_chrome_extension` folder

## Usage

There is no UI. Install it and browse YouTube normally.

## Current options

These are code-level options you can edit in `content-script.js`:

- **Keyword patterns:** Change the words or languages matched.
- **Container selectors:** Expand or narrow which YouTube containers are removed.

Limitation: this does not delete Playables themselves; it removes containers that match
the keywords or `/shorts` links.

## Customization

If you want to tweak matching rules:

- Edit keyword patterns in `content-script.js`
- Add or remove container selectors in the same file

## Gaps and limitations

- Keyword matching is English-only ("playable(s)" and "short(s)")
- No UI to toggle behavior or whitelist channels
- Relies on YouTube DOM structure, which can change without notice
- Removes containers rather than hiding them, which can change layout flow
- No options page or settings sync
- Does not delete Playables themselves; it removes matching sections

## Privacy

This extension does not collect data or make network requests. All logic runs locally in the
content script.

## Compatibility

- Chrome (Manifest V3)
- Should work on Chromium-based browsers, but not tested

## Roadmap ideas

- Optional toggle / pause button
- Localization support for non-English labels
- Per-channel or per-section allowlist


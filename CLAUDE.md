# Gaon Saathi: context and working rules

A village help app: government schemes and mandi prices, with voice. Plain HTML and JavaScript, no libraries or build step. It must also work from `file://`, offline and on old phones. Live at https://vardansingh06k-png.github.io/gaon-saathi/ (GitHub Pages, `main`, root folder).

## How the user wants the work done

- Reply in simple Hinglish (Hindi in Roman script).
- Use Graphify first for every code lookup, however small (repository `vardansingh06k-png/gaon-saathi`), with narrow questions and small budgets. It indexes `main` only, so read unmerged branch changes directly.
- Do not waste tokens.
- Report each step as it finishes, not everything at the end.
- Finish the pending work first. Run the full A to Z app test last.
- Use official mandi names only, and no photos.
- Never put the data.gov.in API key in the app, the repository or a chat. It lives in a git-ignored file and a GitHub secret.

## What the user asked for

- When a state is selected, its schemes appear in that state's official language. The app already switches language when the state changes (`STATES` in `app.js`).
- Whatever language is chosen, everything in all three tabs (my schemes, all schemes, mandi prices) and in search answers appears in that language automatically: schemes, crops, districts and mandis.
- No separate hand-written translations. The user stopped that work, so do not write the remaining ones.
- Asking for a scheme by voice must find it.

## Where the work stands (26 December 2026)

Pull requests 5 and 6 and branch `yojana-hindi-voice` are combined on one branch. Check GitHub for whether it is merged and live.

- Spoken Hindi names match English scheme names (`heard`, `POPULAR` and `popular` in `app.js`), and well-known schemes come first. Not checked with a real microphone.
- Central schemes in Hindi: `lang/yojana-central.js` has 121 in full, `lang/naam-central.js` has the names of the other 563, and `lang/laabh-central.js` has a one-line benefit for 411 of those. These are our own translations, not official text.
- Still in English: the details of those 563, the central schemes in the other languages, and the schemes of every state except Uttar Pradesh.

### Automatic translation: tried, not proven

The Google Translate website widget (`translate.google.com/translate_a/element.js`) was tried from the browser console only. No code for it is in the repository.

- It loaded and offered 249 languages.
- With `notranslate` on `body`, nothing was translated. Marking only the parts that are already translated was tried next, but the Google bar had been closed by then, so that result says nothing. A clean retry was stopped before it gave a result.
- To settle: does it translate cards added later (More button, search, tab change), does the bar cover the sticky header, and does it work on a phone?
- It needs internet and sends the visible page text to Google. Tell the user this before it goes live, and keep the original text when offline.
- "Listen" and search use the original data, not the translated page, so they need their own check.

## Next steps

1. Get automatic translation working in all three tabs and in the answer box.
2. Check district and mandi names in each language.
3. Run the A to Z test: every state, language, tab, theme, phone width, offline, voice.
4. Ask the user before merging to `main`, because that changes the public link.

## Known issues

- Pull requests 5 and 6 show a failed Cloudflare build. The cause is only in the Cloudflare log, which has not been read. GitHub Pages is not affected.
- `lang/bol-uttar-pradesh.js`, entry `nfbsup`: Graphify reports an income limit of 56,450 rupees where other entries say 56,460. Check the official figure.
- The visit counter calls an outside service (Abacus), which can see visitors' IP addresses.
- The step in `mandi-bhav.yml` that rebuilds Pages after the daily price update has not run yet.
- In English, mandi addresses show the state name in Hindi.

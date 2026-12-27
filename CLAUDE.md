# Gaon Saathi: context and working rules

A village help app: government schemes and mandi prices, with voice. Plain HTML and JavaScript, no libraries or build step. It must also work from `file://`, offline and on old phones. Live at https://gaon-saathi.gaonsaathi.workers.dev/ (Cloudflare, built from `main`). The owner does not want their name in links and asked for the old github.io address (GitHub Pages) to be turned off: never put it back in the app.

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

Pull request 7 combined pull requests 5 and 6 and branch `yojana-hindi-voice`.

- Spoken Hindi names match English scheme names (`heard`, `POPULAR` and `popular` in `app.js`), and well-known schemes come first. Not checked with a real microphone.
- Central schemes in Hindi: `lang/yojana-central.js` has 121 in full, `lang/naam-central.js` has the names of the other 563, and `lang/laabh-central.js` has a one-line benefit for 411 of those. These are our own translations, not official text.
- Still in English: the details of those 563, the central schemes in the other languages, and the schemes of every state except Uttar Pradesh.

### Asking by voice in any language

- The rule from the user: whatever language is selected, speech in any language must be understood and the answer comes in the selected one.
- On the public site the mic records (`record` in `app.js`, stops when the speaker does) and posts to `/suno` (`worker.js`, Cloudflare Workers AI). Whisper finds the language, but often writes Marathi, Bengali or Kannada by sound in Devanagari.
- `best` picks the version in which a crop, place or scheme is found. `suno` turns words heard by sound into Hindi ones (`BOLI` in `lang/khoj.js`).
- If a word is still unknown (`saaf` is false), the recording goes again with `deep`: Whisper also assumes Telugu and Malayalam and Gemma returns one Hindi line, or "नहीं" when it is not a question. Its prompt is `KAAM`.
- Free limit: 10,000 neurons a day for the account. Whisper takes about 4 for five seconds, so a clear question uses about 4 and a deep one about 20. At the limit, offline, on `file://` or old phones the app falls back to the browser mic (`listen`), which hears one language at a time (`ears`).
- Odia is unknown to Whisper. Nothing is stored. Rate limit: 20 requests a minute per address.
- Tested with synthetic speech in 11 languages, not with real speakers.

### Automatic translation (`anuvaad.js`), went live with pull request 7

- Order: our own files first, then place names written in the chosen script (`lang/lipi.js`), then the Google Translate website widget for text that is still English.
- The widget loads only when English is visible and the phone is online. It sends the visible page text to Google. Offline, that text stays in English.
- The widget cannot switch back to English, so the page reloads for that. It does not translate `<select>` lists, so `lists()` does it through an invisible layer.
- `mark()` splits text only when there is more than one piece. Otherwise the MutationObserver loops forever.
- Spoken and typed search words for all languages are in `lang/khoj.js`. These are for matching and are not shown, except three used in the search box hint.
- `akshar()` in `lang/lipi.js` spells leftover Latin words ("DOB", names without a Hindi form) in the chosen script. Web addresses stay as they are.
- "Listen" reads the translated text on the screen where the original is English.
- No native speaker has checked the place names, search words or machine translation. Not tried on a real phone.

### Apply button and corrected schemes

- Every scheme card has "अप्लाई करें". About 2,340 open the site for applying directly. About 2,350 have no direct link, so the button opens the steps and the form or official page in the card. "Not online" is shown only when the steps mention no website.
- `build-apply.py` makes `data/apply/` (links, loaded with the state) and `data/kaise/` (steps, loaded only on demand) from the dataset named in the file. The links come from myScheme's data and were not all opened.
- `data/aur.js` holds schemes added or corrected by hand from official pages. It wins over `data/<state>.js` when the slug is the same.
- The Translate widget notices new text only at the next page change, so `applyTo` adds an empty span after opening the steps.

### Offline, install and slow phones

- `sw.js` keeps every opened file on the phone: network first, saved copy if that fails. No version number to bump. `manifest.webmanifest` and the icons allow installing. A new root file must be added to `build-site.sh` and `serve.ps1`.
- `scene.js` turns the 3D view off on very slow phones (8 frames in a row over 180 ms).
- The Google widget loads only if visible text is English (`needed()`), so plain Hindi use does not call Google.
- The footer "ऐप के बारे में" states what is sent where, and the data sources.

### Android app (`android/`)

- The APK shows the live site in its own WebView window: no address bar, no "Running in Chrome". Site changes reach it without a new APK. Links to other sites open in the phone's browser.
- A WebView has no `speechSynthesis` or `SpeechRecognition`. `android/assets/pul.js` supplies both under the same names from the phone's own services, so `app.js` needs no Android code. It must be in place before `app.js` runs.
- `android/build.sh` builds it. The signing key is never in the repository; the owner's copy is in the project's private files. Another key means installed apps cannot be updated. Raise `CODE` in `build.sh` for each new APK.
- `android/jaanch.mjs` tests a debug build on an emulator (`apk-jaanch.yml`). Not tried on a real phone.
- An earlier APK (pull request 17, package `app.gaonsaathi`) opened the site through Chrome and showed the address, because its `assetlinks.json` was never live. This one is `com.gaonsaathi.app`, so the old one must be uninstalled by hand.

### Layout and scheme details

- The three main buttons (`nav`) come first in `main`. Tapping one scrolls to its page. District and crop (`#mform`) sit under state and language and show only on the mandi tab.
- The 3D backdrop (`#hawa`) is CSS only. `scene.js` pauses it (class `soya` on the header) and turns it off on slow phones (`dheema`).
- Chrome hides closed `<details>` with `content-visibility` and then keeps telling the Translate widget that the opened text is not visible, so it stayed English. The CSS hides it with `display` instead: keep that rule.
- The app title has its own coloured row (`#naam`) above the picture.
- The app never speaks by itself: only "Listen" starts speech, and a new question stops it (the user asked for this). Do not bring back automatic reading after a mic question.
- Every "Listen" button has a "सुनना बंद करें" button beside it (`stopper`). Stop speech through `hush()`, which also cancels one still waiting for translation. The label in 13 languages was not checked by native speakers.
- All search and selection controls come above the answer (`#ans`) and results: `#sform` (all schemes) and `#varibox` (varieties) sit right after the ask box. Changing one hides the old answer.
- Mic on iPhone (`listen`, `IOS`): WebKit never marks results final and does not end the session, so the app asks after 1.8 s of silence with whatever was heard. After the first session the mic goes deaf (bugs.webkit.org 321436), so `cue()` says one word ("बोलिए") just before it starts; do not remove it as "speaking by itself". If nothing is heard for 7 s it restarts itself once (`again`), then offers typing. Confirmed from the owner's videos, but the fix was tested only with a simulated iPhone.
- Misheard crops ("Gudu", "guru" for गुड़) match by one letter against what is sold at the asked place (`priceAnswer`). Words not understood are shown in the answer.
- "Listen" first translates the part of the card below the screen (`gsPoora` in `anuvaad.js`).
- A similar-sounding crop counts only if a price was asked or it is the only word. If all words are in a scheme's name (`named` in `app.js`), the answer is the scheme.

### Crop varieties in mandi prices

- Choosing a crop lists its varieties under each mandi with low, high, usual price and date (`kindItem`, `byMarket`). "किस्म चुनें" (`#vari`) appears below the ask box only when the crop has more than one variety there. A spoken or typed variety ("शरबती गेहूँ") selects it (`askedKind`).
- Variety names come from `kind` and `kindName`: whole names, then single words, both at the end of `lang/places.js`. A new unknown word is spelled by sound. In other languages, names like Lokwan only change script; words like "Red" are translated by the Google widget and stay English offline.
- In `answer()`, text between `PART` marks becomes its own element, so the widget translates only that and leaves mandi names alone.
- The "किस्म चुनें", "सभी किस्में" and "अन्य किस्म" labels in 13 languages and the Hindi variety names were not checked by native speakers.

### Help and feedback

- The "मदद और सुझाव" card asks its questions in the chosen language and posts to the owner's Google Form (`MADAD`, `PARTS` in `app.js`). The form mails the owner about new answers. The owner's address is not in the app and must stay out.
- The post cannot tell whether Google accepted the answer. If the form's questions or options change, change the entry numbers and `PARTS` too, or answers are lost silently.

## Next steps

1. Check "Listen" on a real phone in each language (many phones lack some voices).
2. Have speakers check place names.
3. Open the most used Apply links on a phone. The A to Z test and a random test of all 36 states (over 580 rounds) were run in Chromium on 26 December 2026; Safari and Firefox were not tried.
4. Ask the user before merging to `main`, because that changes the public link.

## Known issues

- `lang/bol-uttar-pradesh.js`, entry `nfbsup`: Graphify reports an income limit of 56,450 rupees where other entries say 56,460. Check the official figure.
- The visit counter calls an outside service (Abacus), which can see visitors' IP addresses.
- Phones that opened an old address keep a saved copy of the app there (`sw.js`), which opens until its site data is cleared in the browser.

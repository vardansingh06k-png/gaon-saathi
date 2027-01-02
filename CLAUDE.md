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

- The language changes only when the person changes it. Choosing a state, or naming one in a question, changes the state and never the language (28 December 2026; this replaced the older rule of switching to the state's language).
- Whatever language is chosen, everything in all three tabs (weather, mandi prices, schemes) and in search answers appears in that language automatically: schemes, crops, districts and mandis.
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
- The user wants at least 90% of spoken questions right, and asked to keep improving until then.
- Whisper alone picks the wrong language for most non-Hindi speech. So the first request also runs it with the selected language and the state's language, each with a line of common crop names in that script (`SUCHI` in `worker.js`). This made the text far clearer. `saaf` in `worker.js` drops an answer that only repeats that line.
- If a word is still unknown (`saaf` is false) and Hindi or English is selected, `aur` hears the recording again in four other languages, southern or northern by script.
- Then `milte` in `app.js` compares sounds. When one crop and one place match closely and nothing else is near, that is the answer (`pakka`). Otherwise `deep` sends only the words to Gemma, which returns one Hindi line, or "नहीं" when it is not a question. Its prompt is `KAAM`. Gemma guesses badly alone, so `milte` sends the crops and places that sound closest to what was heard (`doori` counts g/k, d/t, b/p/v, l/r and vowel swaps as small), each with the local name and the matching piece. Local crop names for this are in `SUNI` in `lang/khoj.js`, in Roman by sound: when a crop is misheard in some language, add its spoken name there first.
- A price answer names the words it did not understand when the place is missing (`chhuta` in `priceAnswer`), instead of silently showing the selected state.
- Voice test by three agents on 27 December 2026, before these two changes: 25 of 54 synthetic questions right (Kannada, Bengali, Nepali and Assamese none). Assamese and Odia have no synthetic voice, so a Bengali one read them.
- The same test after those changes went live: 39 of 54 right. Weak: Kannada and Nepali 1 of 4, Odia 0 of 2. Of the 15 wrong, 14 were confident prices for another place or crop, not "not understood".
- With Whisper told the language (pull request 26), 38 new questions on the live site: 31 right (82%). The run in the selected language sometimes came too late, so the worker now waits up to 4 s for it (`chuni`) and starts it a second time after 1.5 s. Districts with no price data (Jorhat) still show the state's prices without saying so.
- `milte` therefore puts places of the selected state first and sends it (`rajya`) to Gemma, which leaves out a place that fits neither the language nor that state. Not for Hindi states: Uttar Pradesh is the default, and Marathi "पुण्यात" would become Puwayan. Speech written in a southern script prefers southern states (`DAKSHIN`), also with their word endings cut off.
- Free limit: 10,000 neurons a day for the account. Whisper takes about 2.6 per run and Gemma about 9, so a question uses about 6 to 25. At the limit, offline, on `file://` or old phones the app falls back to the browser mic (`listen`), which hears one language at a time (`ears`).
- Speed (the user found the wait too long): `record` runs a second recorder, `jaldi`, which is sent after 0.6 s of silence while the main one still waits 1.5 s; if the speaker goes on, it is dropped and the full recording is sent. In `worker.js`, `tez` starts a second Whisper run when the first takes over 1.5 s, and `within` stops waiting for a language guess after 2.5 s, because Whisper gets stuck for 5 to 10 s on the wrong language. A slow or paused question therefore costs up to twice the neurons above.
- The first request asks for `dhara=1`: the worker sends each transcript as its own line (`{"ek":…}`), then the full list (`{"text":[…]}`). `dhara` in `app.js` answers from the first transcript that is clean and complete (`saaf` and `poora`: crop and place, or a scheme) without waiting for the other. Without `dhara=1` the worker still answers with one JSON list, for pages opened before this change.
- `milte` is tried before `aur`: when crop and place are certain (`pakka`), the recording is not heard again.
- `taiyaari` loads the state's prices and the schemes (central file about 420 KB) while the person speaks, but not on 2G or with data saving on.
- On 40 synthetic questions the old and new flow gave the same answers. About 25 of them, mostly not Hindi, still need Gemma (about 3 s), so other languages gain little.
- Sarvam first (the user chose this on 28 December 2026): with the Cloudflare secret `SARVAM_KEY` set, the worker sends the recording to Sarvam (`sarvam`, model saaras:v4, language found by itself) and returns `{"text":[…],"lc":"ta"}`. Without the key, at zero credit (402), on an error or after 1.5 s, Whisper answers as described above. Never put the key in the app, the repository or a chat.
- Sarvam wrote 80 of 80 synthetic questions correctly in 12 languages, median 0.5 s. It costs about 4 paise a question from prepaid credit. The user set its data retention to 1 day; the note under the mic says so in every language (not checked by native speakers).
- `lc` is the spoken language. `usiBhasha` in `app.js` cuts the endings (`JUDA`) and looks only at that language's crop names and at places in its states, so Gemma is rarely needed. Of 40 questions it had not been tuned on, the first try got 32 right, 2 wrong and left 6 to Gemma; those cases were then fixed. A missing name goes into `SUNI` (crops, `lang/khoj.js`) or the second list of `lang/ask.js` (places).
- Odia is unknown to Whisper. The worker stores nothing. Rate limit: 20 requests a minute per address.
- Tested with synthetic speech in 11 languages, not with real speakers.

### State named in a question

- A state named by voice, in the ask box or in the scheme search box is selected by itself and its schemes come before the central ones. `rajyaMein` and `rajyaKa` in `app.js` find it in any script and with endings; a missing spelling goes into `RAJYALIPI`. In the search box the last word counts only after Enter ("goa" may become "goat").
- A scheme named without its state ("लाडली बहना") is looked up in `data/naam.js` (names only, loaded on demand): one state is selected, several are offered as buttons (`kiskiYojana`, `kisRajya`). Run `python3 build-naam.py` after changing `data/<state>.js`.
- `best` treats a scheme question with a state as complete, so it is not sent to Gemma, which used to lose it.
- Known misses: "कन्याश्री" and "कृषक बंधु" stay in the selected state, and "मंईयां सम्मान" is not found.

### Loading sign and asking from any tab

- From the tap on the mic until the answer is complete, `shuru` puts class `ruko` on the body: `#micmsg` becomes a large box with a spinner, and schemes, prices and the old answer are hidden (the user asked for this). `khatam` removes it. Each start takes a number, so an older job cannot remove a newer sign. Every new way out of `record` or `listen` must call `khatam`.
- The answer does not depend on the open tab (the user asked for this). Only a bare state name keeps the tab, and an age, income or reply to "also tell us" fills the form on the first tab (`puchha`).
- Enter in the scheme search box (`#q`) with a price question, or with no scheme found, goes to `ask`.
- The loading text in 13 languages was not checked by native speakers.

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

### Weather (`mausam.js`, `data/zile.js`)

- Three tabs: weather (opens first), mandi prices, schemes. The user asked for this order and for one schemes tab: the form "which scheme is for you" is the closed box `#mere` above the search. In code "yojana" still means that form and "all" the list; both are on the page "all".
- The phone asks Open-Meteo directly (free without a key for apps with no ads, limit per IP address). 16 daily days from `api.open-meteo.com`; if that fails, the same days from the EC46 average on `seasonal-api.open-meteo.com`. That average smears rain, so a rainy day there needs 2.5 mm. Not seen working yet with the first address: it refused our test machine's shared IP, so its answer was tested with a made-up reply.
- Nobody can give daily weather a month ahead. After day 16 only "warmer or colder, more or less rain than usual" per week is shown, marked as an estimate. Do not turn this into daily weather.
- Crop effects (`FASAL`, `asar`): limits from the IMD Kanpur unit's Crop Weather Calendar 2025, CPRI (potato blight), TNAU (wheat heat) and IMD bulletins. Months and states per crop are rough and the sowing date is unknown. Crops without `sahi` only get rain, cold and heat warnings. No agriculture expert has checked this.
- Text is in Hindi and English (`B`); the Google widget translates the English for other languages. Weekday names are our own (`VAAR`), because the widget turned "Sun" into the sun.
- 778 districts with Hindi names and positions, partly from GeoNames, the rest by hand, not checked one by one. A weather question with an unknown place says so and does not show another district.
- District in a weather question (`zilaMool`, `mausamAnswer`): a nearly exact district of the spoken language's states wins, then an exact full district name, then the mandi or town list (which would turn Sultanpur into Amethi). Endings come from `JUDA`. Weather words are removed first, because Odia "ପାଣିପାଗ" sounded like Panipat. Voice test on 2 January 2027 before this change: 11 of 14 computer-voice questions right.

### Offline, install and slow phones

- `sw.js` keeps every opened file on the phone: network first, saved copy if that fails. No version number to bump. `manifest.webmanifest` and the icons allow installing. A new root file must be added to `build-site.sh` and `serve.ps1`.
- `scene.js` turns the 3D view off on very slow phones (8 frames in a row over 180 ms). The page adds it only after `load`, and `init` pauses between steps (`saans`), so the buttons work first.
- The Google widget loads only if visible text is English (`needed()`), so plain Hindi use does not call Google.
- The footer "ऐप के बारे में" states what is sent where, and the data sources.

### Layout and scheme details

- The three main buttons (`nav`) come first in `main`. Tapping one scrolls to its page. Today's weather (`#wupar`) sits right below them on the weather tab. District and crop (`#mform`) sit under state and language and show only on the mandi tab.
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

### Government price (MSP) between the mandi prices

- The user chose this design on 2 January 2027: with a crop chosen, prices above MSP are green, those below are orange, and a dark MSP band sits between them (`patti`, `tile` in `app.js`). Crops without MSP keep the old cards. A tile opens to the difference, range, listen and map.
- `data/msp.js` holds the prices with start and end dates: kharif 1 October to 30 September, rabi 1 April to 31 March. New prices are announced months early, so never replace the current line: add the next one. When a period ends and there is no next one, the band disappears (`sarkari`) instead of showing an old price. The rabi line changes by itself on 1 April 2027; kharif needs new prices by 1 October 2027.
- Add a price only after checking two official places (PIB release and the ministry's notification or statement), and ask the user before it goes live.
- Paddy, jowar and cotton have two MSPs. The data rarely says which applies, so prices between the two get their own group. Varieties the MSP does not cover, or not surely (basmati, split pulses, kabuli, seed, ginned cotton), are in `no` and listed apart.
- Left out: copra and jute (season dates and grades not confirmed), sugarcane (no MSP), state bonuses.
- The labels in 13 languages were not checked by native speakers.

### Daily price update (`update-mandi.ps1`, `mandi-bhav.yml`)

- Runs three times a day: about 00:40, 6:07 and 16:37 IST (GitHub often starts late). The log line "Tareekh ke hisaab se" shows how many rows of each date came, to tune the times.
- The history feed shuffles rows on every call, so both feeds are asked for a fixed order. Do not remove the `sort` parts: prices get lost without them. The today feed needs `.keyword` in the field names.
- Failed days are asked for again twice. If one is still missing, `Keep` leaves the previous price in place instead of going back to an older one.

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

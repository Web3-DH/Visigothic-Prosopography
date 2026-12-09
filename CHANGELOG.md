# Changelog

## v1.2 (December 2026)

Spanish edition of the site. The data (`data.json`, 1,419 entries) is unchanged from v1.0 and v1.1.

### Spanish translations

- **New file:** `translations/es.json` holds Spanish translations of the description and other comments of the 1,250 entries that have them. The English in `data.json` remains the reference version and was not edited.
- **Tied to the English:** each translation records the SHA-256 of the English it was made from. If the English is corrected later, the site shows the English with a note until the translation is updated.
- **Unreviewed until checked:** all translations are drafts, labeled "traducción no revisada" on the site, with a link to show the English original.
- **Conventions:** translated only from the English text. People of Visigothic and late Roman Hispania appear in their established Spanish forms (Recaredo, Leovigildo, Isidoro, Leandro, Hidacio); Franks, Ostrogoths, Arabs, popes and others outside Hispania, Latin terms, reference sigla and citations are as written in the English.
- **Places:** place names written in English (Seville, Narbonne, Ebro valley) are shown in Spanish, both in the text and in the place field, through a places table in `translations/es.json`. The place values in `data.json` are unchanged.

### Site

- **Language switch:** an EN | ES switch next to the tabs translates the interface on both pages, including filter labels, religion and gender values, date notes and review flags. The site always opens in English; a reader's choice of Spanish is remembered, and `?lang=es` links open the Spanish version.
- **Unreviewed notice:** in Spanish mode, a notice across the top of the prosopography page says the translations are unreviewed drafts and that the English is the reference version.
- **Search:** in either language, search covers both the English and the Spanish text.
- **Contribute page:** in Spanish, a suggestion's text, GitHub title and onchain payload are written in Spanish.

## v1.1 (December 2026)

Site changes only. The data (`data.json`, 1,419 entries) is unchanged from v1.0.

### Contribute page

- **New page:** `contribute.html` lets readers suggest a correction to an entry, propose a missing person, point to a source or reference, or leave a general comment. The page shows the exact text before it is sent.
- **Two ways to send.**
  - **GitHub:** a public issue, filled in through a suggestion form (`.github/ISSUE_TEMPLATE/suggestion.yml`) and labeled `suggestion`. Blank issues are switched off.
  - **Bitcoin:** an OP_RETURN payload in the `onchain-text/1` format, readable with the [Bitcoin Text Reader](https://web3-dh.github.io/Bitcoin-text-reader/). The page gives the payload hex, the output script, the SHA-256 of the text, the estimated size and fee in sats, and the Bitcoin Core console commands to publish it.
- **Matching the two routes:** a GitHub issue can carry the onchain payload and its SHA-256, so the editors can publish exactly those bytes later, and a contributor can add the transaction ID once it is broadcast.
- **Other transports:** the payload is plain hex, so it can travel by any route, such as a mesh network, to someone able to broadcast it.

### Prosopography page

- **Navigation:** tabs at the top right link the prosopography and the Contribute page.
- **Corrections:** each expanded entry has a "Suggest a correction to this entry" link, which opens the Contribute page with that entry selected.
- **Wording:** the site no longer calls the list a "register." The tab is named "Prosopography," and the subtitle reads "Persons attested in the sources of early medieval Iberia, c. 400–800."

## v1.0 (December 2026)

First tagged release. Built from the master workbook (`Visigothic_Prosopography_-_new_with_IDs.xlsx`).

### Entries

- **1,419 entries** (previously 1,403).
- Every entry now has a permanent ID. The 1,403 previously published entries keep their earlier catalog numbers.
- **16 new entries**, IDs 1404–1419: Floresindus (1404), Malaricus (1405), Scipio (1406), Sisuldus (1407), Siverinus (1408), Tecla (1409), Teudefredus (1410), Teudila (1411), Theodomirus (1412), Theudemundus (1413), Valdericus (1414), Virimar (1415), Vitulus (1416), Wildigernus (1417), Wimar (1418), Xixa (1419).
- **Source corrections:** 119 Apollinaris (name corrected; the NAME cell previously held his biographical note; REF 2 updated), 1388 Wiliulfus (REF 3 added), 1390 Wistrimirus (REF 2 added), 1400 Zerezindus (REF 3 added).

### Correction to inferred fields

The keyword rules used for the gender and religion guesses matched cue words inside other words: “her” inside *other*, *rather* or *further*; “his” inside *this*; “Arian” inside *barbarian*; “king” inside *kingdom*. Cues now have to match as whole words. Religious terms may still take an ending (Arianism, *catholicam*, bishops) or an arch-/sub- prefix (archdeacon). The rules are otherwise unchanged. The guesses below changed as a result.

#### Gender (112 entries)

| ID | Name | Before | After |
|---|---|---|---|
| 14 | Achila [II | female (high, “her”) | male (high, “king”) |
| 40 | Afrila | female (low) | male (high, “count”) |
| 42 | Agapius | female (high, “her”) | male (high, “bishop”) |
| 61 | Akilas | female (high, “her”) | male (high, “father of”) |
| 67 | Aldericus | male (low) | male (high, “count”) |
| 113 | Anterius | female (high, “her”) | male (high, “bishop”) |
| 119 | Apollinaris | female (high, “her”) | male (high, “his”) |
| 133 | Ardabastus | female (high, “her”) | male (high, “king”) |
| 134 | Ardabastus | female (high, “her”) | male (high, “son of”) |
| 167 | Asfalus | female (high, “her”) | male (high, “bishop”) |
| 171 | Astaldus | male (low) | male (high, “count”) |
| 186 | Athaulf | female (high, “her”) | male (high, “king”) |
| 188 | Audemundus | male (low) | male (high, “count”) |
| 213 | Avitus | female (high, “her”) | male (high, “he was”) |
| 219 | Babilo | male (low) | male (high, “count”) |
| 221 | Bachiarius | female (high, “her”) | male (high, “bishop”) |
| 233 | Basilius Graecus | female (high, “her”) | male (low) |
| 244 | Bigesuindus | male (low) | male (high, “count”) |
| 269 | Camalus | female (high, “her”) | male (low) |
| 272 | Cantaber | female (high, “her”) | unknown (none) |
| 302 | Chindaswinth | female (high, “her”) | male (high, “king”) |
| 303 | Chintila | female (high, “her”) | male (high, “king”) |
| 308 | Ciricus | female (high, “her”) | male (high, “father of”) |
| 317 | Claucus | female (high, “her”) | male (high, “bishop”) |
| 329 | Constans | female (high, “her”) | male (high, “son of”) |
| 347 | Cyrila | female (high, “her”) | male (high, “duke”) |
| 355 | Deudatus | female (high, “her”) | male (high, “bishop”) |
| 361 | Dictinius | female (high, “her”) | male (high, “bishop”) |
| 363 | Didymus | female (high, “her”) | male (low) |
| 444 | Euric | female (high, “her”) | male (high, “king”) |
| 500 | Flav[ia]nu[s] | female (high, “her”) | male (high, “monk”) |
| 510 | Florentia | female (low) | female (high, “nun”) |
| 513 | Florianus | female (high, “her”) | male (low) |
| 529 | Fredericus | female (high, “her”) | male (high, “governor”) |
| 559 | Gaiseric | female (high, “her”) | male (high, “king”) |
| 568 | Geminus | female (high, “her”) | male (high, “bishop”) |
| 572 | Gerasimos | female (high, “her”) | male (high, “father of”) |
| 583 | Givarius | female (high, “her”) | male (high, “his”) |
| 606 | Guidrigildus | female (high, “her”) | male (high, “dux”) |
| 609 | Guldimirus | female (high, “her”) | male (high, “count”) |
| 614 | Gumildus | female (high, “her”) | male (high, “bishop”) |
| 631 | Heldefredus | female (high, “her”) | male (low) |
| 633 | Helias | female (high, “her”) | male (high, “bishop”) |
| 637 | Herenas | female (high, “her”) | male (high, “bishop”) |
| 641 | Hilarus | female (high, “her”) | male (high, “bishop”) |
| 643 | Hildigisus | female (high, “her”) | male (high, “he was”) |
| 658 | Hydatius | female (high, “her”) | male (high, “bishop”) |
| 665 | Ibrahim | female (high, “her”) | male (high, “son of”) |
| 671 | Ildericus | female (high, “her”) | male (high, “bishop”) |
| 677 | Innocentius | female (high, “her”) | male (low) |
| 687 | Iohannes | female (high, “her”) | male (high, “son of”) |
| 688 | Iohannes | female (high, “her”) | male (high, “bishop”) |
| 691 | Iohannes | female (high, “her”) | male (high, “monk”) |
| 696 | Irenaeus | female (high, “her”) | male (high, “bishop”) |
| 697 | Isa ibn Muzahim | female (high, “her”) | male (high, “father of”) |
| 710 | Iudas | female (high, “her”) | male (high, “father of”) |
| 713 | Iulianus | female (high, “her”) | male (high, “son of”) |
| 718 | Iulianus Pomerius | female (high, “her”) | male (high, “abbot”) |
| 719 | Iulius | female (high, “her”) | male (low) |
| 727 | Iustinianus | female (high, “her”) | male (high, “bishop”) |
| 733 | Iustus | female (high, “her”) | male (high, “bishop”) |
| 740 | Lagodius | female (high, “her”) | male (low) |
| 758 | Leontinus | female (high, “her”) | male (high, “his”) |
| 780 | Liuva I | female (high, “her”) | male (high, “king”) |
| 782 | Liuvigild | female (high, “her”) | male (high, “king”) |
| 784 | Liuvirit[us] | female (high, “her”) | male (high, “count”) |
| 808 | Magnus | female (high, “her”) | male (high, “father of”) |
| 811 | Maldras | female (high, “her”) | male (high, “king”) |
| 839 | Marcianus | female (high, “her”) | male (high, “bishop”) |
| 856 | Massilia | female (high, “her”) | male (high, “father of”) |
| 881 | Meletius | female (high, “her”) | male (high, “his”) |
| 894 | Montanus | female (high, “her”) | male (high, “bishop”) |
| 900 | Munnuza (Uthman ibn Abu Nisah) | male (high, “king”) | unknown (none) |
| 918 | Nikolaos | female (high, “her”) | male (high, “father of”) |
| 930 | Nundinarius | female (high, “her”) | male (high, “bishop”) |
| 935 | Oivesulus | female (high, “her”) | male (high, “father of”) |
| 936 | Olimpius | female (high, “her”) | male (high, “bishop”) |
| 937 | Olmund | female (high, “her”) | male (high, “son of”) |
| 941 | Oppa | female (high, “her”) | male (high, “bishop”) |
| 946 | Optatus | female (high, “her”) | male (high, “bishop”) |
| 952 | Orontius | female (high, “her”) | male (high, “bishop”) |
| 977 | Paulus | female (high, “her”) | male (high, “king”) |
| 1007 | Polynikos | female (high, “her”) | male (high, “father of”) |
| 1049 | Ranimirus | female (high, “her”) | male (high, “bishop”) |
| 1052 | Ranosindus | female (high, “her”) | male (high, “bishop”) |
| 1059 | Reccared I | female (high, “her”) | male (high, “king”) |
| 1060 | Reccared II | female (high, “her”) | male (high, “king”) |
| 1061 | Recceswinth | female (high, “her”) | male (high, “king”) |
| 1063 | Reccimer | female (high, “her”) | male (high, “king”) |
| 1110 | Sagittius | female (high, “her”) | male (high, “bishop”) |
| 1117 | Sambatios | female (high, “her”) | male (high, “father of”) |
| 1169 | Severus | female (high, “her”) | male (high, “bishop”) |
| 1208 | Stephanos | female (high, “her”) | male (high, “father of”) |
| 1215 | Sumeric | female (high, “her”) | male (high, “dux”) |
| 1220 | Swinthila | female (high, “her”) | male (high, “king”) |
| 1221 | Syagrius | female (high, “her”) | male (high, “bishop”) |
| 1222 | Syagrius | female (high, “her”) | male (high, “bishop”) |
| 1224 | Sylvanus | female (high, “her”) | male (high, “bishop”) |
| 1225 | Symphosius | female (high, “her”) | male (high, “bishop”) |
| 1230 | Tariq ibn Ziyad | male (high, “king”) | unknown (none) |
| 1242 | Teudefredus | female (high, “her”) | male (high, “father of”) |
| 1255 | Theoderic II | female (high, “her”) | male (high, “king”) |
| 1264 | Theodosiolus | female (high, “her”) | male (low) |
| 1274 | Thoribius | female (high, “her”) | male (high, “bishop”) |
| 1278 | Titianus | female (high, “her”) | male (high, “bishop”) |
| 1303 | Urbana | female (low) | female (high, “nun”) |
| 1347 | Verinianus | female (high, “her”) | male (low) |
| 1354 | Victorius | female (high, “her”) | male (high, “duke”) |
| 1356 | Victura | female (low) | female (high, “nun”) |
| 1392 | Witteric | female (high, “her”) | male (high, “king”) |
| 1393 | Wittiza | female (high, “her”) | male (high, “king”) |
| 1403 | Name on an epitaph | female (high, “her”) | male (high, “father of”) |

#### Religion (14 entries)

| ID | Name | Before | After |
|---|---|---|---|
| 296 | Cerasia | Christian (Arian) | not stated |
| 428 | Eucharius | Christian (Arian) | not stated |
| 456 | Eutropius | Christian (Arian) | Christian (clergy, denomination unspecified) |
| 510 | Florentia | not stated | Christian (clergy, denomination unspecified) |
| 661 | Iacob | not stated | Jewish |
| 677 | Innocentius | Christian (Arian) | Jewish |
| 1110 | Sagittius | Christian (Arian) | Christian (clergy, denomination unspecified) |
| 1142 | Senior | not stated | Jewish |
| 1179 | Simeon | not stated | Jewish |
| 1221 | Syagrius | Christian (Arian) | Christian (clergy, denomination unspecified) |
| 1222 | Syagrius | Christian (Arian) | Christian (clergy, denomination unspecified) |
| 1278 | Titianus | Christian (Arian) | Christian (clergy, denomination unspecified) |
| 1303 | Urbana | not stated | Christian (clergy, denomination unspecified) |
| 1356 | Victura | not stated | Christian (clergy, denomination unspecified) |

### Known limitation

A cue word counts even when it describes someone else in the entry. For example, Theudemundus (1413) is marked clergy because his entry mentions the Bishop of Mérida. These guesses stay marked as inferred on the site.

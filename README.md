# Visigothic Prosopography

Persons attested in the sources of early medieval Iberia, c. 400–800.

**Maintainers:** Dr. Javier Martínez Jiménez, Dr. Michael J. Kelly, and Jessica Haynes.

**Contributors:** Dr. Fernando C. Ruchesi, Dr. Sabrina Orlowski, and Reed Johnston Morgan.

The Visigothic Prosopography is a free, unfunded and fully open-source project. We encourage all of our colleagues to contribute to verifying and expanding this list and to fork from this repo to build projects and publish research from this public archive.

This repository uses SHA-256 object hashing, which makes any change to the data detectable and is more resistant to future quantum attacks than Git's default SHA-1. Suggestions from GitHub accounts younger than 30 days are filtered out to prevent spam. Copies of the data are kept offline on local servers and on decentralized distributed ledgers which can operate offline and through secure mesh networks, Bluetooth and IoT systems; for this reason the Contribute page encodes suggestions as hex. The latter parts are what make this a Web3 Digital Humanities project. We are happy to elaborate and always invite security suggestions in addition to data-entry and user-experience suggestions and feedback.

## Acknowledgments

We thank Professors Luis A. García Moreno and Purificación Ubric Rabaneda for allowing us to use the data in their prosopographies for this one: García Moreno's *Prosopografía del reino visigodo de Toledo* (Acta Salmanticensia, Filosofía y Letras 77, Universidad de Salamanca, 1974), cited in the entries as GMPros, and Ubric Rabaneda's “Anexo prosopográfico,” in *La Iglesia y los Estados bárbaros en la Hispania del siglo V (409–507)* (PhD diss., Universidad de Granada, 2003), 559–719, [hdl.handle.net/10481/4589](http://hdl.handle.net/10481/4589), cited as PUR.

## Contents

| Path | What it is |
|---|---|
| `index.html` | The searchable prosopography (served by GitHub Pages) |
| `lang.js` | The English / Spanish switch shared by both pages |
| `translations/es.json` | Spanish translations of each entry's description and comments, kept separate from the English |
| `glossary.html` | The Glossary page: reference abbreviations and contributors' initials |
| `glossary.json` | Glossary data, built from the workbook's Sources and Legend tabs |
| `contribute.html` | The Contribute page: suggestions sent as GitHub issues or as Bitcoin OP_RETURN payloads |
| `.github/ISSUE_TEMPLATE/` | The suggestion form used for GitHub issues; blank issues are switched off |
| `data.json` | The dataset: 1,419 entries, one block per entry |
| `fonts/` | Self-hosted typefaces (SIL Open Font License 1.1; licenses in `fonts/licenses/`) |
| `.nojekyll` | Tells GitHub Pages to serve the files as-is |

## Data fields

`data.json` is generated from the master workbook (List tab). It holds the permanent `id`, the source columns (`name`, `date`, `place`, `ref1`–`ref4`, `description`, `other_comments`, `auth`) plus normalized fields:

- `start_year`, `end_year`, `date_confidence`, `date_parse_note`: integer year range parsed from `date`
- `gender_guess`, `gender_confidence`, `gender_evidence`: `high` = explicit textual cue; `low` = name-ending heuristic
- `religion_guess`, `religion_confidence`, `religion_evidence`: recorded only where the source text states it
- `needs_review`, `has_data_gap`, `review_notes`: editorial flags

Inferred values are editorial guesses, not attestations, and are marked as such on the site.

## Spanish translations

`translations/es.json` holds a Spanish version of each entry's description and other comments. The English in `data.json` is the reference version and is never edited for translation. Each translated entry carries `source_sha256`, the SHA-256 of the English text it was made from (`JSON.stringify([description, other_comments])`). If the English later changes, the site sees that the hashes differ and shows the English with a note instead of an outdated translation.

Every translation starts as `unreviewed` and is labeled "traducción no revisada" on the site until a reviewer marks it `reviewed`. Readers choose the language with the EN | ES switch, and a link can set it with `?lang=es`.

## Suggestions

Readers suggest corrections and additions on the Contribute page. A suggestion can go to GitHub as a public issue labeled `suggestion`, or it can be published in a Bitcoin OP_RETURN output in the `onchain-text/1` format, which the [Bitcoin Text Reader](https://web3-dh.github.io/Bitcoin-text-reader/) decodes. An onchain suggestion carries the SHA-256 of its text, so a GitHub issue and a transaction can be matched exactly.

## Links

`index.html?id=<id>` opens an entry, and `index.html?q=<text>` opens the list searched for that text.

## Citing a version

This repository uses SHA-256 object hashes. Cite a specific version by its tagged release and commit hash.

## Viewing locally

Browsers block `data.json` when the pages are opened directly from disk. Run `python3 -m http.server` in this folder and open `http://localhost:8000`.

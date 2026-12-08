# Visigothic Prosopography

Persons attested in the sources of early medieval Iberia, c. 400–800.

## Contents

| Path | What it is |
|---|---|
| `index.html` | The searchable prosopography (served by GitHub Pages) |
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

## Suggestions

Readers suggest corrections and additions on the Contribute page. A suggestion can go to GitHub as a public issue labeled `suggestion`, or it can be published in a Bitcoin OP_RETURN output in the `onchain-text/1` format, which the [Bitcoin Text Reader](https://web3-dh.github.io/Bitcoin-text-reader/) decodes. An onchain suggestion carries the SHA-256 of its text, so a GitHub issue and a transaction can be matched exactly.

## Citing a version

This repository uses SHA-256 object hashes. Cite a specific version by its tagged release and commit hash.

## Viewing locally

Browsers block `data.json` when `index.html` is opened directly from disk. Run `python3 -m http.server` in this folder and open `http://localhost:8000`.

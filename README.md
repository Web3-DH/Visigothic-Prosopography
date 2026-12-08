# Visigothic Prosopography

A register of persons attested in the sources of early medieval Iberia, c. 400–800.

**Current Editors and maintainers**:
Javier Martínez Jiménez,
Michael J. Kelly, and
Jessica Haynes

## Contents

| Path | What it is |
|---|---|
| `index.html` | The searchable register (served by GitHub Pages) |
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

## Citing a version

This repository uses SHA-256 object hashes. Cite a specific version by its tagged release and commit hash.

## Viewing locally

Browsers block `data.json` when `index.html` is opened directly from disk. Run `python3 -m http.server` in this folder and open `http://localhost:8000`.

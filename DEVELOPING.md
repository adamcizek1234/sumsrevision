# Working on GEM Revision

The app is one web page: HTML, CSS and plain JavaScript, with no framework. `build.py` reads the content files, checks them and puts them into `template.html`. The Mac and Windows apps show that same page in a window.

## Build and test

```sh
python3 build.py              # makes lo-revision.html (everything in one file) and dist/web/ (a page plus picture files)
node tests/check-quiz.js      # questions, marking, hints and progress
node tests/check-sync.js      # saving, syncing between devices and tabs, and backups
sh tests/check-notes.sh       # note editing, spotter, clinical signs and moving around, on screen (Mac only)
sh mac/build-mac.sh           # dist/GEM Revision.dmg (Mac only, needs Apple's Command Line Tools)
sh windows/build-windows.sh   # windows/dist/*.exe (run on a Mac, needs Node and Apple's Command Line Tools)
```

The build needs only Python 3, on a Mac or Linux. It stops, or lists the problem, if a content file is broken: for example a question that points at a learning outcome that doesn't exist, or a hint that gives away the answer. With `--strict` a listed problem also makes it fail; both app builds use that, so an app can't be made from broken content. Open `lo-revision.html` in a browser to try the result.

## What's where

| Path | What it is |
| --- | --- |
| `template.html` | The page: styles, layout and all the app code |
| `build.py` | Reads and checks the content, then builds the page |
| `los.json`, `anatomy.json`, `icm.json` | The learning outcomes: Years 1 and 2, anatomy, ICM |
| `icm_systems.txt` | Which ICM outcomes go on which page |
| `notes/` | Notes, one file per week or topic, in `y1`, `y2`, `anat` and `icm` |
| `quiz/` | Short-answer (`sa-*.md`), number, put-in-order (`ladders.md`) and list questions |
| `quiz/cover-*.md` | Short answers tied to a line of the notes, so that every line has a question. After editing notes, run `python3 build.py pin`; `python3 build.py left <file>` lists lines with no question |
| `quiz/pictures.txt` | Pictures that go with written questions: `<question id> <picture> …`. A `?` before a picture shows it with the question; the rest come with the answer |
| `diagrams/` | Labelled pictures: `pictures/*.avif`, `pictures.jsonl` (title, size, region, areas) and `labels.jsonl` (each label, where it sits, and its questions). The format is above `parse_diagrams` in `build.py` |
| `drugs.md` | The drug reference; drug questions are made from it |
| `conditions.md` | The MLA content map conditions used by My notes |
| `calendar.md` | The year's dates, for the countdown on the home page (format at the top of the file) |
| `quiz/yield.txt` | Optional yield tags, one `<question id> h`, `m` or `l` a line (high, mid, low). Untagged questions count as mid |
| `anatomy/` | Muscle, nerve and artery cards; the format is at the top of `1-muscles-upper.md` |
| `quickfire/` | Nerve quick-fire questions ([format](quickfire/README.md)) |
| `signs/` | Clinical signs, their pictures and drawings ([format](signs/README.md)) |
| `spotter/` | Anatomy spotter pictures, pins and questions ([format and sources](spotter/README.md)). `spotter/guides.md` pairs each number on the lab models with its pin |
| `mac/`, `windows/` | The Mac and Windows apps around the page |
| `tests/` | The three test suites |
| `factcheck.md` | What was fact-checked, how, and what to recheck when guidance changes |

## Changing content without losing progress

- Progress is stored against a question's id, which is made from its wording. Changing an answer, hint or explanation is safe. Changing the wording of a question, or the title of a list or put-in-order question, starts its history again.
- Changing the wording of a question also drops its tag in `quiz/yield.txt`; the build lists tags that no longer match.
- Questions on a labelled picture have their own ids in `diagrams/labels.jsonl`, so rewording one is safe. Write `labelled ?` where the question points at the label; the app draws the “?” and puts the full stop or question mark after it.
- For the lab photo questions, add the old wording to `was` in `spotter/rhodri/data.json` to keep the id.
- Learning outcomes are referred to as `<week id>-<number>`, for example `y1-102-1`. Renumbering one breaks its links and drops its saved rating.
- The same fact is often in several places. When guidance changes, search the notes, questions and drugs together.

## How the app saves progress

Everything is kept in the browser's `localStorage`, under keys that start with `lorev:`. Nothing is sent anywhere. If the browser can't save (full, or switched off), the page says so.

`KEPT` in `template.html` lists the maps that matter: ratings, answers, notes and so on. Each entry in them has the time it was made, and `mergeMap()` keeps the newer of two. The same merge is used in three places:

- **Two tabs**: each takes in what the other saves.
- **Backups** (Progress page): one JSON file with everything. Loading one adds to what's there and leaves out anything damaged.
- **Claude artifact only**: `initSync()` copies progress to the viewer's own Claude account so it follows them between devices. An account document holds 256 KB at most, so each group of maps is split over several (`DOCS`), and each is read and merged just before it's written. The number of documents in a group can go up later, but not down. The single documents used before v66 (`OLD`) are still read, never written.

Something new to keep needs a line in `KEPT`, one in `DOCS` and one in `SHAPE` (what a good backup entry looks like).

## Releasing

Downloads are attached to a [release](https://github.com/adamcizek1234/sumsrevision/releases), not kept in the repo, because the Windows files are over GitHub's 100 MB limit. Use the same four file names each time so the README's links keep working: `GEM_Revision.dmg`, `GEM_Revision_Setup.exe`, `GEM_Revision_Portable.exe` and `GEM_Revision.html`. Tag it with the build date shown in the app, for example `v2026.12.23`.

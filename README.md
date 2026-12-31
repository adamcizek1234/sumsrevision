# GEM Revision

An offline app for revising the Swansea GEM course, Years 1 and 2, on Mac, Windows or in a browser.

## Download

| | File | How to open it |
| --- | --- | --- |
| **Mac** | [GEM_Revision.dmg](https://github.com/adamcizek1234/sumsrevision/releases/latest/download/GEM_Revision.dmg) | [Mac steps](#mac) |
| **Windows** | [GEM_Revision_Setup.exe](https://github.com/adamcizek1234/sumsrevision/releases/latest/download/GEM_Revision_Setup.exe) | [Windows steps](#windows) |
| **Windows, without installing** | [GEM_Revision_Portable.exe](https://github.com/adamcizek1234/sumsrevision/releases/latest/download/GEM_Revision_Portable.exe) | Double-click it |
| **Any browser** | [GEM_Revision.html](https://github.com/adamcizek1234/sumsrevision/releases/latest/download/GEM_Revision.html) | Save it, then open it |

These links always give the newest version. The [Releases page](https://github.com/adamcizek1234/sumsrevision/releases) lists what changed.

### Mac

Needs macOS 12 (Monterey) or newer, on an Apple silicon or Intel Mac.

1. Open the downloaded file and drag **GEM Revision** onto the **Applications** folder.
2. Open Applications and double-click **GEM Revision**. macOS will say it can't check the app for malicious software. Click **Done** (or **OK**).
3. Open **System Settings → Privacy & Security**, scroll down to **Security** and click **Open Anyway** next to "GEM Revision". Confirm with your password or Touch ID.

### Windows

Needs 64-bit Windows 10 or 11.

1. Double-click **GEM_Revision_Setup.exe**.
2. If Windows says it protected your PC, click **More info**, then **Run anyway**.

The warnings appear because the app isn't signed with a paid Apple or Microsoft certificate. You only see them once for each version.

## What's in it

- **Learning outcomes**: notes for all 972 Year 1 and Year 2 learning outcomes, week by week. Rate each one and edit the notes to make them your own.
- **Anatomy**: 51 topics, plus reference cards for 192 muscles, 46 nerves and 72 arteries with drills on each.
- **Anatomy spotter**: pinned 3D models, lab photos and labelled diagrams and scans you can zoom, with a written answer at every station. On a labelled picture the labels are covered, and a “?” marks the one you're asked about. It asks about the structures on the university's lab models unless you choose everything. There is a practice mode, a timed exam mode, and one that takes you through every pin on one model. Pick regions, organs and areas (the heart, the knee, the larynx), or exact structures, and narrow it to nerves or muscles, or to questions on blood supply, action and so on. A slider sets how much of a round comes from Year 1 and how much from Year 2. Where there is no photo of a model yet, a 3D picture stands in.
- **ICM**: notes arranged by body system and core skill, and 166 clinical signs with pictures.
- **Drugs**: 138 drugs and drug classes, with how each one works, uses, side effects and contraindications.
- **Quiz**: more than 25,000 questions, some with a picture, each labelled Year 1 or Year 2 and high, mid or low yield. Every line of the notes has a question. Modes include Daily 10, a 60-second sprint, nerve quick-fire, put-in-order questions, spaced repetition and quizzes you build yourself, with a yield filter. Weeks you haven't reached yet stay out: each kind of quiz can follow the course calendar, stop at a week you choose, or cover the whole course. Every quiz has a search, so you can be asked about one topic, and one search covers them all.
- **My notes**: quick notes filed under the conditions in the GMC's MLA content map, each turned into questions for you.
- **Home page**: a countdown to the next exam, placement or deadline of the 2026/27 Year 2 calendar.
- **Progress**: how far you've got in every year, week and topic.

The app starts empty. Ratings, quiz history and notes are saved on your own device, and installing a newer version keeps them. The Progress page can save it all to a backup file and load it on another device. It needs no internet connection and no account.

## Good to know

This is not an official Swansea University resource. The content was fact-checked in December 2026; [factcheck.md](factcheck.md) lists what was checked and the limits. Always check against your course materials and current guidelines.

Five anatomy outcomes about recognising structures on scans and X-rays don't have notes yet.

## Credits

- **Lab photos**, and the questions based on them: Rhodri Davies, [Swansea GEM anatomy](https://rhodridavies7.github.io/swansea-gem-anatomy/). The models shown belong to the medical school.
- **Labelled diagrams, scans and model photos**, and the questions that go with them: from revision cards shared between Swansea GEM students. Most of the pictures belong to the textbooks, websites and teaching collections named on them, among them TeachMeAnatomy, Kenhub, Gray's Anatomy for Students (Elsevier), Geeky Medics and Radiology Masterclass. They're here for revision only and aren't under an open licence, so please don't reuse them. If one is yours and you'd like it credited or removed, please [open an issue](https://github.com/adamcizek1234/sumsrevision/issues).
- **3D anatomy pictures**: adapted from the [Z-Anatomy](https://www.z-anatomy.com) atlas by Lluis Vinent and contributors, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The adapted pictures are shared under the same licence.
- **Male perineum, bladder arteries, groin gap and psoas minor**: adapted from the Pelvic Floor and Perineum model by Marco DeRuiter, Eungyeol Lee, Daniël Jansma and colleagues, Leiden University Medical Center, CC BY-SA. The adapted pictures are shared under the same licence.
- **Spleen model**: BodyParts3D, © The Database Center for Life Science, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- **Female pelvis and breast models**: [Human Reference Atlas](https://humanatlas.io/3d-reference-library), HuBMAP, by Kristen Browne, Heidi Schlehlein and colleagues, CC BY 4.0.
- **Clinical sign photos**: collected from the web for revision, and their owners aren't recorded. If one is yours and you'd like it credited or removed, please [open an issue](https://github.com/adamcizek1234/sumsrevision/issues).
- **Fonts**: in `mac/fonts/`, from Google Fonts, under the SIL Open Font License 1.1.

## Working on the code

[DEVELOPING.md](DEVELOPING.md) explains how the files are organised and how to build the app.

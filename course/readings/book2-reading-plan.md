# Book 2 reading path — plan before implementation

Request: give Book 2 the same Reading Path as Book 1, at the same quality. Book 1
has a reading in every unit from 10 to 48, on a fixed three-unit rhythm. Book 2
currently has one reading set (Unit 4) and nothing for Units 5–60.

Baseline: main ddb4d31, 69 readings. Every existing payload, ID, version, answer,
saved-progress key and lesson step stays byte-for-byte unchanged. New readings are
appended to the same registry and use the same ReadingCheckpoint engine, Reading
Path dialog, whole-unit unlock and device-local progress. Nothing is inserted into a
lesson, so lesson indices, completion, sync and the database need no migration.

## Rhythm

Book 1 repeats a three-unit cycle: a reading set (three readings), then a dense
reading, then a mini reading. Book 2 Unit 4 already holds a set, so the cycle simply
continues into Book 2:

| Book 2 units | Format | Count |
|---|---|---|
| 5, 8, 11, …, 59 | Dense reading (8 connected lines, 4 questions, 4 options) | 19 |
| 6, 9, 12, …, 60 | Mini reading (4 lines, 2 questions, 4 options) | 19 |
| 7, 10, 13, …, 58 | Reading set: authored main reading + two phrase-backed readings | 18 × 3 |

That is 92 new readings (161 total), and every Book 2 unit from 4 to 60 has at least
one. IDs follow Book 1: `reading-book-2-unit-N-dense`, `reading-book-2-unit-N-mini`,
and `reading-book-2-unit-N`, `-b`, `-c` for a set.

## Formats (identical to Book 1)

- **Dense**: original, 8+ connected lines, ≥100 characters, one presentation
  (dialogue, LINE-style messages, schedule, notice), four questions with answers in
  four different positions, at least one question needing two or more lines, at most
  one unfamiliar-character gloss. Line notes explain structure and reference.
- **Mini**: original, exactly 4 lines and 2 questions with four options, one question
  needing two lines, no unfamiliar-character gloss.
- **Set, main**: original passage of 5–6 lines, four questions with three options,
  sentence notes and two transferable tips (the Book 1 `reading-unit-N` / Book 2
  Unit 4 format).
- **Set, -b / -c**: five canonical course phrases, unchanged text, pinyin and meaning
  (`sourcePhraseId` on every line), two content questions plus the two
  "Which English meaning matches line N?" checks Book 1 uses. `-b` draws on the
  unit's own model sentences; `-c` is a coherent recap of the previous one or two
  units (Book 2 units have six model sentences, too few for two fresh sets).

## Topics

| Unit | Format | Reading task |
|---|---|---|
| 5 | Messages | Settle when and where to meet for the computer show, and how to get there |
| 6 | Mini · messages | Follow a changed route: transfer line, and who should hurry |
| 7 | Set | Meimei's trip from France, changing planes, and getting downtown |
| 8 | Notice | Green Island trip: routes, EasyCard, boat or plane, an unhurried day |
| 9 | Mini · dialogue | Exam morning: what is on the test and what was studied before |
| 10 | Set | Only half a year: progress, fluency and a Chinese-speaking environment |
| 11 | Dialogue | A forgotten speech and homework, and a late night |
| 12 | Mini · messages | A weekend hike with new friends; chatting a little |
| 13 | Set | Introducing yourself to a language-center director |
| 14 | Schedule | A TA's week: mornings, afternoons, besides-also, summer plans |
| 15 | Mini · notice | A job notice: how pay is worked out and what to bring |
| 16 | Set | The interview result: office, pay day, who said what to whom |
| 17 | Messages | Wedding invitation: dress code, guests still on the way |
| 18 | Mini · notice | Wedding photo captions: who wears what and who is holding what |
| 19 | Set | Choosing a wedding day, relatives, red envelopes, seeing guests home |
| 20 | Dialogue | At the banquet: toasts, adults and kids, wishes, leaving |
| 21 | Mini · messages | Moving nearer school before or after the lease runs out |
| 22 | Set | Studio hunting: what matters most, a pity, a willing landlord |
| 23 | Messages | Moving day: who drives, what goes where, the flash drive |
| 24 | Mini · dialogue | Quieter and cheaper too: reassuring a worried friend |
| 25 | Set | Garbage rules: pickup days, recycling, a wrong assumption |
| 26 | Dialogue | Chasing the garbage truck: otherwise, put down, take out |
| 27 | Mini · notice | A street scene: sudden music, who is standing where, what drives over |
| 28 | Set | A clean city: set times, sorting, why people recycle |
| 29 | Schedule | Gym kungfu class: hearing and understanding the teacher |
| 30 | Mini · dialogue | Tai Chi with a master: can and can't, light movements |
| 31 | Set | Too tired to get up, but it is a real interest |
| 32 | Notice | A practice club notice: keep going, finish, energy, effects |
| 33 | Mini · messages | Spring break in Thailand: booked, found, colours, temples |
| 34 | Set | Compared with France: like … just as, sour Thai dishes, diving |
| 35 | Messages | A country town versus Taipei: extremely, much more, atmosphere |
| 36 | Mini · notice | Department store: crowds, what someone can afford, more and more |
| 37 | Set | At the teacher's place: shoes, the door, can't tell it is homemade |
| 38 | Dialogue | Dumpling night: seats for ten, burst dumplings, flat dumplings |
| 39 | Mini · notice | A recipe card: wash, add, stir, eat it all up |
| 40 | Set | End of term: while there is time, taste, easy to make |
| 41 | Schedule | Holiday options: beach, hot springs, other places, tickets |
| 42 | Mini · messages | Taichung on the way back: one trip, twice, and then again |
| 43 | Set | Watch your wallet: lucky booking, a missing wallet, worth it |
| 44 | Messages | A scooter trip south: tried it, dusk, fell in love with it |
| 45 | Mini · dialogue | Vegetarian, not fast food: a mishearing and letting someone choose |
| 46 | Set | Greasy food: getting fat, a curious roommate, too salty |
| 47 | Dialogue | Western food habits: fried and grilled, as long as, not religion |
| 48 | Mini · notice | An organic shop sign: the simpler the better, hygiene, nutrition |
| 49 | Set | My phone is missing: looked down, sent a text, someone found it |
| 50 | Messages | After the lost phone: told to rest, stop being careless, charging |
| 51 | Mini · messages | News through the internet: only just happened and already known |
| 52 | Set | Face to face: checking mail every few minutes, only when asleep |
| 53 | Notice | A school job advert: about to graduate, speaking of, I think |
| 54 | Mini · dialogue | A branch office abroad: even foreigners, not only … but also |
| 55 | Set | Learning Chinese back then: tones, pronunciation, a new department |
| 56 | Dialogue | Goals after study: graduate school, translator, don't forget it |
| 57 | Mini · messages | New Year's Eve dinner invitation: troubling hosts, chatting until late |
| 58 | Set | Red envelopes: like our own children, one at a time, same age |
| 59 | Notice | New Year preparations: cleaning, couplets, food, each day busier |
| 60 | Mini · notice | First day of the year: firecrackers, going out, prices going up |

## Language boundary and checks

- Allowed language at Book 2 Unit N: every word and character taught through Book 1
  and Book 2 Unit N, and grammar first taught by then. Later words are never used,
  even when their characters are known. Multi-character forms that are not course
  words get a contextual gloss built only from known characters. `台` is used for
  new content (as in 台北, 台灣). Questions and options stay in English.
- Explicit `|` segmentation and grammar IDs per authored line; the generator writes
  the registry and contracts (`book2-source.mjs` → `checkpoints.json` /
  `contracts.json`, same command and `--check` as Book 1).
- Every authored line's pinyin is cross-checked syllable by syllable against the
  app's own word and character pinyin (book-verified in the Book 2 build), allowing
  only tone sandhi on 一/不 and neutral-tone forms; every mismatch is reviewed by hand.
- Phrase-backed lines are taken from the canonical phrase at generation time, so their
  text, pinyin and translation cannot drift.
- Tests: counts and rhythm for Book 2, full existing reading validation for every new
  reading (help for every token, future-word guard, ≤3 unfamiliar characters, notes,
  evidence, unlock gates), dense/mini rules, generator sync, and reviewed material
  fingerprints with an editorial review note (`book2-reading-review.md`).

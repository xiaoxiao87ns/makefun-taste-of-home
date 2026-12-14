# Candidate lines — Taste of Home: One Line, One Trick

Brief: one home recipe line (max 200 chars) naming a dish + the single trick
that makes it taste like home. Judged on: (1) names dish AND trick,
(2) mouth-watering on the page, (3) humour, (4) specific/doable trick.
Gate: `/output/entry.txt` must be UTF-8 text, 1–200 chars, not all whitespace.

## Candidates

| # | Line | Chars |
|---|------|-------|
| 1 | Tomato egg stir-fry tastes like home when you crack the eggs straight into the hot tomato juice and let them set like little clouds — sweet, sour, and gone in ninety seconds. | 174 |
| 2 | Grandma's braised pork belly tastes like home because she finishes it with a spoon of hot garlic oil over the rice and declares 'eat now, philosophy later' — the trick is the oil, not more sauce. | 195 |
| 3 | Mapo tofu tastes like home when you bloom the doubanjiang in oil until it turns brick-red and smells like a dare, then add the tofu so it drinks up every drop of that spicy oil. | 177 |
| 4 | Chicken soup tastes like home because Mom drops in a charred ginger coin and refuses to skim the fat — 'clear broth is for guests, cloudy broth is for family.' The trick: char the ginger first. | 193 |
| 5 | Fried rice tastes like home when you use day-old rice, blast it dry in a screaming-hot wok, and finish with a whisper of sesame oil — no clumps, no soggy regrets, just smoky golden grains. | 188 |
| 6 | Braised pork belly tastes like home when you finish with hot garlic oil over the rice and say 'eat now, philosophy later' — the trick is the sizzling oil, not extra sauce. | 171 |

## Pick

**Candidate 2** (195 chars):

> Grandma's braised pork belly tastes like home because she finishes it with a spoon of hot garlic oil over the rice and declares 'eat now, philosophy later' — the trick is the oil, not more sauce.

Why it wins against the field:

- **Dish + trick, both explicit.** Dish: "Grandma's braised pork belly".
  Trick: "finish with a spoon of hot garlic oil over the rice … the trick is
  the oil, not more sauce." The closing clause states the trick outright, so
  the judge never has to infer it.
- **Mouth-watering.** "hot garlic oil over the rice" plus rich braised pork
  belly is an instantly craveable image; "sizzling spoon of oil" energy reads
  in a thumbnail line.
- **Humour.** "'eat now, philosophy later'" gives the line a voice and a smile
  without derailing the recipe.
- **Specific and doable.** One spoon of hot garlic oil over rice is a concrete
  finish anyone can copy tonight — no special equipment, no vague "add love".

Runner-up notes: #4 has the funniest quote but buries the trick in a second
sentence and needs the reader to connect "char the ginger first" back to the
dish. #5's trick (day-old rice + dry blast) is excellent but the humour is
only in the tail. #1 was the v1 pick — sweet and clear, but the trick is a
cooking step rather than a memorable finishing move, and it lacks a joke.

## Revision notes

- **v1** (`main.ts` first write): Candidate 1, 174 chars. Ran it, verified
  `output/entry.txt` at 174 chars. Felt too gentle — no humour, trick easy to
  skim past.
- **v2** (`main.ts` revised): Candidate 2, 195 chars. Added the named trick
  clause ("the trick is the oil, not more sauce"), the Grandma voice line for
  humour, and the hot-oil-over-rice finish for mouth-watering specificity.
  Re-ran, verified 195 chars, UTF-8, non-whitespace. This is the final line in
  `output/entry.txt`.

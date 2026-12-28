# Review rubric

The reviewer is a fresh sub-agent that has not seen the working files. It gets only: the contact sheet and slide images, `brief.md`, and `check-report.json`. It scores each row from 1 to 5 and writes `review.md`.

| Row | Question | Fail when |
|---|---|---|
| Story | Do the titles read in order as a short argument that answers the brief's goal? | A title does not follow from the previous one |
| One idea | Does each slide make one point? | A slide needs "and also" |
| Legibility | Could the back row read it? | Any text looks small or low contrast in the image |
| Density | Would a speaker be read aloud over, or ignored? | Paragraphs on slides |
| Visual rhythm | Does the layout change enough to keep attention? | Many look-alike slides |
| Evidence | Does every claim have a number, an example or a source? | A claim stands alone |
| Arabic quality | Direction, punctuation, digits, breaks, register | A wrong line break, a mixed register, a Latin comma |
| Fit to brief | Audience, length, tone, language, must-have facts | A fact missing or changed |
| Nothing extra | Is there any slide, fact, image or claim that the brief did not ask for? | Anything unrequested or unknown |
| Ending | Is there one clear next step? | The deck ends on "Thanks" or "Questions" |

## Verdict

- `Verdict: ship` only when no row is below 3 and "Nothing extra" and "Fit to brief" are 4 or more.
- Otherwise `Verdict: fix`, with the three most important fixes, each tied to a slide number.
- Give each finding a slide number and a concrete change. No general advice.

## Template tells

Name any of these as a finding when the brief or the theme does not call for it: gradient text, a small pill label above every title, 01/02/03 numbers with no order meaning, cards inside cards, three equal icon cards as the whole slide, an italic serif display title, a label cut off with an ellipsis, or a side stripe on every card.

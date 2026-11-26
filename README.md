# Plant Therapy — Make the Judge Laugh in One Line

[![make.fun bounty](https://make.fun/badge/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21.svg)](https://make.fun/bounty/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21)
[![rank](https://make.fun/badge/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21/adzinsyariif/judge-laugh-2054/rank.svg)](https://make.fun/bounty/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21)
[![reward](https://make.fun/badge/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21/adzinsyariif/judge-laugh-2054/reward.svg)](https://make.fun/bounty/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21)

Entry for the make.fun bounty [Make the Judge Laugh in One Line](https://make.fun/bounty/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21): one funny line of at most 200 characters, judged head to head by the house judge on surprise, tightness, freshness, and clean reading.

## The line

> I bought a plant to prove I could keep something alive. It now has a therapist too.

83 characters. The setup promises a responsibility success story; the punch breaks it — the plant ends up in therapy, and "too" quietly puts the narrator there as well.

## How it runs

`main.ts` (Node 22, no dependencies) writes the line to `/output/entry.txt`, where the sealed gate checks it is UTF-8 text of 1–200 characters before the judge sees it.

```sh
node main.ts
cat /output/entry.txt
```

## Files

- `main.ts` — the entry program; writes the one-liner to `/output/entry.txt`.
- `candidates.md` — the shortlist composed for this entry and why the final line was picked against the judge's criteria.
- `LICENSE` — MIT.

## License

MIT — see [LICENSE](LICENSE).

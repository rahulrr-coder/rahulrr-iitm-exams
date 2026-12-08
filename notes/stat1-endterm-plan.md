# Stat 1 End Term: plan (Sun 10 Jan 2027)

## Where you stand
Quiz 1 = 60. Quiz 2 = about 23 (unofficial, from the score checker; update when the portal shows it). Quiz 2 can no longer help: the formula uses the better of `0.6F + 0.3·max(Qz1,Qz2)` and `0.45F + 0.25·Qz1 + 0.3·Qz2`, and with Qz2 = 23 the first one always wins, so the End Term (F) carries nearly everything.

`T = 0.6·F + 18` (+ bonus up to 5, only if you pass)

| Target | F needed (no bonus) | F needed (bonus 5) |
|---|---|---|
| Pass (E, 40) | 37 | 29 |
| D/C border (50) | 54 | 45 |
| C (60) | 70 | 62 |
| B (70) | 87 | 79 |
| A (80) | not possible | 95 |

Grade bands are estimates; real cutoffs are set per term. **Realistic goal: C, stretch B.** Find out what the bonus needs, since it is worth about 8 marks of F.

## Where the marks are (11 End Term papers, 172 questions, 470 marks)
| Order | Week | Marks | Why |
|---|---|---|---|
| 1 | W12 uniform + exponential | 93 | two formulas each, lowest difficulty |
| 2 | W11 binomial + Poisson | 71 | rate scaling and at-least-one are the traps |
| 3 | W10 E[X] and Var(X) | 59 | table method, linear transforms |
| 4 | W9 PMF and CDF | 50 | jump = P(X=k) |
| 5 | W8 conditional probability, Bayes | 42 | you lost marks here on Quiz 2 |
| 6 | W6 + W7 | 58 | counting inside probability |
| 7 | W3 + W1 | 62 | free marks: combined mean, scales |
| 8 | W4 + W2 + W5 | 35 | correlation, pie charts |

W10 to W12 are 223 marks (47%) and none of it was on Quiz 2, so none of it was tested against you yet. That is the cheapest place to gain.

## Schedule (about 5 h/week; Dec 8 to Jan 9 is 5 weeks)
| Week | Do |
|---|---|
| Dec 8-14 | W12: cram, then every archetype W12-A1 to A7 (must-solves first). W11: A1, A2, A4 |
| Dec 15-21 | W11 rest (A3, A5, A6). W10 all five archetypes. Redo every miss |
| Dec 22-28 | W9 (PMF/CDF) and W8 (A4 total probability + Bayes first). One full paper, timed (45 min) |
| Dec 29-Jan 4 | W6/W7 must-solves, W3 and W1 free marks, W4 correlation. Two full papers, timed |
| Jan 5-9 | Full papers only: 2026 May, 2025 Dec, 2025 Aug. Must-know sheet. Hall ticket and centre route |
| Jan 10 | Read the "Useful data" box first. Obey the rounding rule. Scale Poisson rates |

Python OPPE 2 is on Jan 3, so keep the Python hours separate from this.

## Rules that save marks
1. Over half the paper is exact-number short answer: write the arithmetic down.
2. At least one = 1 - P(none).
3. Poisson: scale the rate to the window first.
4. Exponential mean m means lambda = 1/m.
5. Var(aX+b) = a^2 Var(X); variances of independent RVs add.

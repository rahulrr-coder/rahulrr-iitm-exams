# Stat 1 — Daily Revision Cards (weeks 5–12)

The full formula sheet is in the *End Term guide*. This sheet is for **recall**: cover the answer, say it out loud, check. Half the End Term is exact-numeric short answer, so the formulas have to come without thinking.

## Every day (25 minutes)
1. **Cards** (10 min): do the block of the day (below), 8 cards each. Mark any you hesitated on with ✗.
2. **Solve** (12 min): 2 must-solves from the Stat 1 page in the same week.
3. **Miss list** (3 min): the ✗ cards and wrong questions go on tomorrow's list first.

| Day | Block | Solve |
|---|---|---|
| Mon | A · Counting + probability rules | W6–7 must-solves |
| Tue | B · Conditional, Bayes, independence | W8 must-solves |
| Wed | C · Random variables, PMF, CDF | W9 must-solves |
| Thu | D · Expectation and variance | W10 must-solves |
| Fri | E · Binomial and Poisson | W11 must-solves |
| Sat | F · Uniform, exponential, normal | W12 must-solves |
| Sun | Any ✗ cards + one full End Term paper timed (3 h) | mark it, write the miss list |

W12 carries the most marks (about 93), then W11 (71), W10 (59), W9 (50), W8 (42): if a day is lost, drop A, never E or F.

---

## A · Counting and probability rules
1. **Permutations / combinations?** ⁿPᵣ = n!/(n−r)! when order matters; ⁿCᵣ = n!/(r!(n−r)!) when it doesn't.
2. **Digit numbers with no repeats?** Fix the restricted place first (first digit ≠ 0, last digit odd), then fill the rest.
3. **Arrangements of n items with repeats** (a of one kind, b of another)? n!/(a!·b!).
4. **P(A ∪ B)?** P(A) + P(B) − P(A ∩ B).
5. **P(at least one)?** 1 − P(none).
6. **Complement?** P(Aᶜ) = 1 − P(A).
7. **Mutually exclusive means?** P(A ∩ B) = 0 (they cannot both happen).
8. **Equally likely outcomes?** P(A) = favourable / total, counted with the same counting method on top and bottom.

## B · Conditional probability, Bayes, independence
1. **P(A | B)?** P(A ∩ B) / P(B).
2. **A, B independent means?** P(A ∩ B) = P(A)·P(B), equivalently P(A | B) = P(A).
3. **Can mutually exclusive events (both with positive probability) be independent?** No. If one happens the other cannot, so P(A | B) = 0 ≠ P(A).
4. **Total probability?** P(B) = Σ P(B | Aᵢ)·P(Aᵢ) over a partition A₁…Aₖ.
5. **Bayes?** P(Aᵢ | B) = P(B | Aᵢ)P(Aᵢ) / P(B), where the denominator is the total probability.
6. **Quick Bayes check?** The posteriors over the whole partition add up to 1.
7. **Draws without replacement?** Update the counts after every draw: P(A then B) = P(A)·P(B | A).
8. **Tree diagram rule?** Multiply along a branch, add across branches.

## C · Random variables, PMF, CDF
1. **A valid PMF needs?** pₓ ≥ 0 for every value and Σ pₓ = 1 (use this to find a missing constant).
2. **CDF definition?** F(x) = P(X ≤ x). It is non-decreasing, runs from 0 to 1 and is right-continuous.
3. **P(X = k) from a discrete CDF?** The jump: F(k) − F(k⁻).
4. **P(a < X ≤ b)?** F(b) − F(a).
5. **P(X ≥ k)?** 1 − F(k⁻), i.e. 1 − P(X < k).
6. **Read a CDF graph?** Jump heights are the probabilities; the jump sits at the closed (filled-dot) value.
7. **Continuous X: P(X = x)?** 0. A density integrates to 1; probabilities are areas.
8. **PMF from a CDF table?** Subtract consecutive CDF values.

## D · Expectation and variance
1. **E[X]?** Σ x·P(X = x).
2. **E[g(X)]?** Σ g(x)·P(X = x). It is **not** g(E[X]).
3. **Var(X)?** E[X²] − (E[X])².
4. **E[aX + b]?** a·E[X] + b.
5. **Var(aX + b)?** a²·Var(X): the +b disappears.
6. **Var(X + Y)?** Var(X) + Var(Y) only when X, Y are independent.
7. **Variance is ever negative?** Never. A negative answer means a slip, usually E[X²] vs (E[X])².
8. **E[X + Y]?** E[X] + E[Y], always (independence not needed).

## E · Binomial and Poisson
1. **Binomial conditions?** Fixed n, each trial success/fail, independent trials, same p.
2. **Binomial PMF?** C(n,k)·pᵏ·(1−p)ⁿ⁻ᵏ.
3. **Binomial mean and variance?** np and np(1−p).
4. **At least one success in n trials?** 1 − (1−p)ⁿ.
5. **Poisson PMF?** e^(−λ)·λᵏ / k!.
6. **Poisson mean and variance?** Both λ.
7. **Rate scaling?** If the rate is λ per unit, over t units the parameter is **λt**. Re-scale before using the formula.
8. **P(X = 0) for Poisson?** e^(−λ). Then P(X ≥ 1) = 1 − e^(−λ).

## F · Uniform, exponential, normal
1. **Uniform(a, b): density, mean, variance?** 1/(b−a); (a+b)/2; (b−a)²/12.
2. **Uniform P(c < X < d)?** (d − c)/(b − a), with c, d clipped to [a, b].
3. **Exponential(λ): mean and variance?** 1/λ and 1/λ².
4. **Exponential P(X > t)?** e^(−λt); P(X ≤ t) = 1 − e^(−λt).
5. **Memoryless?** P(X > s + t | X > s) = P(X > t) = e^(−λt).
6. **Standardise a normal?** Z = (X − μ)/σ, where σ is the **standard deviation** (square root of the variance).
7. **Symmetry?** P(Z < −z) = 1 − P(Z < z). Useful values: P(Z < 1.645) = 0.95, P(Z < 1.96) = 0.975.
8. **Empirical rule?** About 68% within 1σ, 95% within 2σ, 99.7% within 3σ.

---

## Descriptive-statistics traps (weeks 1–4, they still show up)
- **Combined mean** = (n₁x̄₁ + n₂x̄₂)/(n₁ + n₂): weighted by group size, never the average of the two means.
- **Sample variance** divides by n − 1, population variance by n. Read which one the question says.
- **Median and IQR** barely move with outliers; mean and standard deviation do.
- **Correlation r** stays the same if you add a constant or multiply both variables by a positive number; it flips sign if you multiply one variable by a negative number. r = ±1 means an exact line; r = 0 only says there is no *linear* pattern.
- **Rounding** is part of the question: "two decimal places" is marked exactly.

## Last check before you start the paper
1. Read the "Useful data" box first.
2. Decide the distribution before reading the numbers.
3. Do the 4-mark numeric questions early; do the arithmetic twice.

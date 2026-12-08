# Stat 1 — End Term Guide (Weeks 1–12)

**The one document to read.** Built from the Weeks 1–12 lectures + all 11 end-term papers, worked examples hand-verified against the official keys.

Companion: `Stat1_PYQ_INDEX_by_week.md`.

---

## 0 · What this exam actually is

| | |
|---|---|
| Questions | 15–25 scored |
| Marks | 40–50 |
| Types | **SA 88 (52%)** · MCQ 58 (34%) · MSQ 23 (14%) |

### 🔴 Over half the paper is exact-numeric short answer

Stat 1 is a **calculation exam**, not a recognition exam. You can't pattern-match through it.

- **Formula recall must be automatic** — no time to reconstruct
- **Arithmetic accuracy is worth as much as method.** Right approach, slipped decimal → zero
- Answers are marked `Equal` (exact) or `Range`. **The rounding instruction is part of the question** — "correct to two decimal places" is not advice

**Read the "Useful data" box at the top first.** It supplies z-values and constants — and tells you which distributions the paper will use before you've read a single question.

---

## 1 · Formula sheet — memorise cold

### Descriptive statistics (W3–4)

| Quantity | Formula |
|---|---|
| Mean | x̄ = Σxᵢ / n |
| **Weighted / combined mean** | **x̄ = (n₁x̄₁ + n₂x̄₂) / (n₁ + n₂)** |
| Variance (population) | σ² = Σ(xᵢ − x̄)² / n |
| Variance (sample) | s² = Σ(xᵢ − x̄)² / (n − 1) |
| Relative frequency | count in category / total count |
| IQR | Q₃ − Q₁ |

**Pearson correlation:** r = Σ(xᵢ−x̄)(yᵢ−ȳ) / √( Σ(xᵢ−x̄)² · Σ(yᵢ−ȳ)² )
r ∈ [−1, 1]. |r| near 1 = strong linear relationship; sign = direction.

### Counting (W5–6)

- Permutations (order matters): ⁿPᵣ = n!/(n−r)!
- Combinations (order doesn't): ⁿCᵣ = n!/(r!(n−r)!)
- **Digit problems:** first digit usually can't be 0 — that's the whole difficulty

### Probability (W7–8)

| Rule | Formula |
|---|---|
| Addition | P(A ∪ B) = P(A) + P(B) − P(A ∩ B) |
| Mutually exclusive | P(A ∩ B) = 0 |
| Independent | P(A ∩ B) = P(A)·P(B) |
| Complement | P(Aᶜ) = 1 − P(A) |
| Conditional | P(A\|B) = P(A ∩ B) / P(B) |
| Bayes | P(A\|B) = P(B\|A)P(A) / P(B) |
| **At least one** | **P(≥1) = 1 − P(none)** |

### Expectation & variance (W9–10)

| Property | Formula |
|---|---|
| Expectation | E[X] = Σ xᵢ·P(xᵢ) |
| **Variance** | **Var(X) = E[X²] − (E[X])²** |
| Linear transform | **Var(aX + b) = a²·Var(X)** — the `+b` vanishes |
| Sum | Var(X+Y) = Var(X) + Var(Y) **only if independent** |
| E linear | E[aX + b] = a·E[X] + b |

### CDF ↔ PMF (discrete)

- **P(X = k) = F(k) − F(k⁻)** — the **jump** at k
- **P(X ≥ k) = 1 − F(k⁻)**
- Jumps happen at the **left endpoint** of each interval

### Distributions (W10–12)

| Distribution | PMF/PDF | Mean | Variance |
|---|---|---|---|
| **Bernoulli(p)** | P(1)=p, P(0)=1−p | p | **p(1−p)** — max at p = 0.5 |
| **Binomial(n,p)** | C(n,k)pᵏ(1−p)ⁿ⁻ᵏ | np | np(1−p) |
| **Poisson(λ)** | e^(−λ)λᵏ/k! | λ | λ |
| **Uniform(a,b)** | 1/(b−a) | (a+b)/2 | (b−a)²/12 |
| **Exponential(λ)** | λe^(−λx) | **1/λ** | 1/λ² |
| **Normal(μ,σ²)** | — | μ | σ² |

**Exponential CDF:** P(X ≤ t) = 1 − e^(−λt) ← used constantly
**Standard normal:** Z = (X − μ)/σ · **P(Z < 1.645) = 0.95** · **P(Z < 1.96) = 0.975** · **P(Z < −1.645) = 0.05**

---

## 2 · Worked examples from the anchor paper

All hand-verified against the official keys.

### Combined mean (Q11, 3 marks)
Sales: 30 employees at ₹50,000. Marketing: 20 at ₹60,000. Overall average?
(30×50000 + 20×60000)/50 = 2,700,000/50 = **₹54,000**
> ✗ Trap: averaging 50,000 and 60,000 → 55,000. **Weight by group size.**

### Relative frequency (Q10, 2 marks)
Walk 5, Bus 10, Cycle 6, Van 9. Cycle? → 6/30 = **0.2**

### Counting (Q12, 3 marks)
Three-digit numbers with no digit 4?
First digit: 1–9 minus {4} = 8. Others: 0–9 minus {4} = 9 each. → 8×9×9 = **648**

### Probability of a union (Q13, 3 marks)
Every student is Foundation, Diploma **or** Degree. P(F∪D)=0.8, P(D∪Deg)=0.6. Find P(D).
P(F)+P(D)+P(Deg)=1 · P(F)+P(D)=0.8 ⟹ P(Deg)=0.2 · P(D)+P(Deg)=0.6 ⟹ **P(D)=0.4**

### "At least one" + Binomial (Q3, 3 marks)
9% no polished shoes, 14% no tie, independent. 5 students; exactly three punished for **at least one** violation?
P(at least one) = 1 − (0.91)(0.86) = **0.2174**, then **C(5,3)(0.2174)³(0.7826)²**
> Two-stage: per-person probability *first*, then binomial. Adding the violations separately double-counts the overlap.

### Exponential (Q4, 3 marks)
Mean wait 12 min ⟹ λ = 1/12. 75% chance of waiting **at most** t?
1 − e^(−t/12) = 0.75 ⟹ e^(−t/12) = 0.25 ⟹ **t = 12 ln 4**
> `mean = 1/λ`, so mean 12 ⟹ λ = 1/12, **not 12**. And −ln(0.25) = ln 4.

### Normal (Q5, 3 marks)
X ~ Normal(μ,σ²), P(X < μ+c) = 0.95 ⟹ c/σ = 1.645 ⟹ **c = 1.645σ**
> σ, not σ². That's the trap option.

### Poisson with rate scaling (Q7, 4 marks) 🔴
1.2 failures/day. P(no failures in a **12-hour** shift)?
**λ = 1.2 × (12/24) = 0.6** · P(0) = e^(−0.6) = **0.5488**
> **Rate scaling is the whole question.** Using λ = 1.2 gives 0.30 and scores zero.

### Expected trials without replacement (Q6, 4 marks)
5 keys, 1 works, unsuccessful keys eliminated. E = (n+1)/2 = **3**
> "Eliminated from further selection" = **without replacement**. With replacement it'd be 1/p = 5.

### Variance properties (Q9, MSQ, 2 marks)
- ✅ Var(100X + 36) = 100²·Var(X) = **10000 Var(X)**
- ✅ Bernoulli variance p(1−p) is maximum at **p = 0.5**
- ❌ Var(X) = E(X²) **+** (E(X))² — sign is minus
- ❌ Var(X+Y) = Var(X)+Var(Y) for **any** X,Y — needs independence

### Correlation (Q8, MSQ, 4 marks)
(3,46), (7,55), (6,53), (4,50) · x̄=5, ȳ=51
dx = −2,2,1,−1 · dy = −5,4,2,−1 · Σdxdy = 21 · Σdx² = 10 · Σdy² = 46
r = 21/√460 = **0.979 ≈ 0.98** ✅ strong positive

### CDF (Q14–15, 2 marks each)
F(x) = 0 (x<0), 0.25 (0≤x<1), 0.60 (1≤x<2), 0.85 (2≤x<3), 1 (x≥3)
- P(X = 2) = F(2) − F(1⁻) = 0.85 − 0.60 = **0.25**
- P(X ≥ 1) = 1 − P(X = 0) = 1 − 0.25 = **0.75**

### Data type classification (Q2, 2 marks)
Hourly temperature → **Time Series** · Household income in 2025 → **Cross-Sectional** · Student IDs → **Nominal** · Song lyrics → **Unstructured**
> Recurring free marks. Time series = one subject over time · cross-sectional = many subjects at one time · nominal = labels without order · unstructured = text/audio/image.

---

## 3 · Week-by-week map

| Week | Content |
|---|---|
| 1–2 | Data types, scales of measurement, structured vs unstructured, frequency tables |
| 3–4 | Descriptive statistics: mean, median, quartiles, variance, correlation, contingency tables |
| 5–6 | **Counting**: multiplication/addition rule, permutations, combinations |
| 7 | **Probability**: sample space, addition rule, at-least-one |
| 8 | **Conditional probability**, independence, total probability, Bayes |
| 9 | **Random variables**: support, PMF, CDF |
| 10 | **Expectation and variance** of a discrete RV, linear transforms |
| 11 | **Binomial, Poisson** (Bernoulli) |
| 12 | **Continuous RVs**: pdf, Uniform, Exponential, Normal |

---

## 4 · Exam tactics

1. **Read the "Useful data" box first.** Z-values mean a Normal question is coming.
2. **Obey rounding instructions exactly.** SA is auto-marked on exact value.
3. **Scale rates to the window** in Poisson (per day → per 12 hours). Most-missed step on the paper.
4. **Check "with or without replacement"** in counting and expectation. Changes the formula entirely.
5. **"At least one" ⟹ 1 − P(none).** Almost never compute directly.
6. **Weight your averages** by group size.
7. **Var(aX+b) = a²Var(X)** — the constant disappears. Guaranteed MSQ material.
8. **Independence is a precondition, not a default.** Any option saying Var(X+Y)=Var(X)+Var(Y) "for any X and Y" is false.
9. **Write the arithmetic on paper.** With 52% SA and exact marking, mental arithmetic is where marks quietly vanish.
10. **Papers are short** (15–25 questions) — you can do a full one in ~45 min. **Do more full papers here than in any other subject.**

---

## 5 · Honest limits

- Index percentages come from **question stems**; formulas are images, so distribution and Bayes questions are undercounted. Probability + random variables + distributions genuinely dominate.
- Worked examples are from **06 May 2026**, all hand-verified.
- **Normal distribution** appears on the papers but didn't surface by name in the W9–12 slide scan — it may sit in the W12 transcripts under different phrasing. Worth confirming you've seen it taught.

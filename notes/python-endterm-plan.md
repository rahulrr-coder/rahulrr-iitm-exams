# Python End Term: plan (Sun 10 Jan 2027)

## Where you stand
Quiz 1 = 40, OPPE 1 = 30, no Quiz 2. OPPE 2 is on **Sun 3 Jan 2027** and must be **40 or more**, or there is no final grade.

`T = 12 + 0.4·F + 0.25·OPPE2` (when OPPE2 is 30 or more). The best possible T is 77, so **an A is out and B is the ceiling**.

| OPPE 2 | End Term (F) for B (70) | for C (60) | to pass (40) |
|---|---|---|---|
| 40 | not possible | 95 | 45 |
| 60 | not possible | 83 | 33 |
| 80 | 95 | **70** | 20 |
| 100 | 83 | 58 | 8 |

Every 20 OPPE marks saves about 12 End Term marks, so OPPE 2 is the cheapest lever. **Realistic goal: C** (OPPE 2 at 80 and End Term 70). Bands are estimates.

## Where the marks are (11 End Term papers, 213 questions, 600 marks)
| Week | Topic | Marks | Share |
|---|---|---|---|
| W6 | lists, dicts, tuples, strings | 159 | 26% |
| W8 | recursion, classes, dict counting | 140 | 23% |
| W9 | try/except, file read/write/seek | 81 | 14% |
| W7 | nested lists, sets, mutability | 70 | 12% |
| W11 | classes, inheritance, super | 46 | 8% |
| W5 | loops, recursion tracing | 39 | 6% |
| W3 | boolean and if/elif | 32 | 5% |
| W4 | while loops, digit loops | 21 | 4% |
| W10 | csv and file parsing | 12 | 2% |

W6 to W9 carry 75% of the marks. No past End Term question was tagged W12 (pandas/NumPy) or W1 and W2, so skip them until the rest is solid. Type split: MCQ 113, SA 59, MSQ 41. Almost all of it is tracing code by hand.

## Patterns that repeat
- W8: recursive function tracing (9 questions), class inheritance tracing, dict frequency counting.
- W6: dict frequency, nested loop with break, tuple unpacking errors, list comprehension with a condition.
- W7: nested list transpose tracing (4), set length, mutability of tuple, set and list.
- W9: try/except/finally output order, file write formatting, file seek then read.
- W11: class variable vs instance variable, super() calls.

## Schedule (4 h/week cap, about 6 h in exam weeks)
| Dates | Do |
|---|---|
| Dec 8-14 | W6 patterns on paper. Past OPPE set in the portal compiler (1 problem a day) |
| Dec 15-21 | W8: recursion tracing and classes. 1 OPPE set |
| Dec 22-28 | W9 try/except and files, W7 nested lists and sets. 2 OPPE sets, aim 80 or more |
| Dec 29-Jan 3 | OPPE only: stand + GMeet test, clear desk, submit after each answer. **Jan 3 = OPPE 2** |
| Jan 4-9 | End Term papers, timed: 2026 Sep, 2026 May, 2025 Dec, 2025 Aug. W11 classes, W5 and W3 tracing. Redo every miss |
| Jan 10 | End Term. Trace every snippet on paper, one line at a time |

Reference solutions to the OPPE sets unlock on the portal on Dec 31, so review those the day they unlock.

## Rules that save marks
1. Trace on paper with a variable table. Do not run it in your head.
2. For recursion, write the call stack down, then the returns going back up.
3. A tuple cannot be changed; a list or dict can. Check what a name points to after `b = a`.
4. `try/except/finally`: finally always runs, even after a return.
5. Class variable is shared by all instances; `self.x` belongs to one.

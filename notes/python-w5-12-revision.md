# Python Weeks 5–12 — Daily Revision Sheet

Built from the 328 Week 5–11 questions in 22 Quiz 1 / End Term papers (2023 → Sep 2026). **No past paper has a Week 12 question**, so pandas/NumPy is optional until everything else is solid. Week tags are AI-made: treat them as a guide.

## How to use it every day (20 minutes)
1. **Read** the 3 pattern cards of the day (below, section 3). 5 min.
2. **Recall**: cover the card, say the trigger and the one trap out loud. 3 min.
3. **Solve 3 must-solve questions** from the Python page, filtered to those archetypes. Trace on paper, one table row per pass. 10 min.
4. **Miss list**: any question you got wrong goes on a sticky; redo it tomorrow before anything new. 2 min.

Order by marks, not by week: **W6 → W8 → W9 → W7 → W5 → W11 → W10**.

## 1 · Tracing discipline (beats every trick)
- Write the variables as columns and each pass of a loop as a row. Never trace in your head.
- Evaluate the **inner** expression first; note the **type** of every result (`int`, `str`, `list`, `bool`).
- Decide **error or no error first**. `TypeError`, `IndexError`, `KeyError`, `ValueError`, `ZeroDivisionError` end the program at that line (unless an `except` catches it).
- Read the question's last line again: *count*, *final value*, *what is printed*, *which options*.

## 2 · Quick reference (what the questions actually use)
**Strings** (immutable): `s[a:b:c]` (stop exclusive, `-1` last, step `-1` reverses) · `len` · `in` (substring) · `s.split()` → list of words · `",".join(lst)` · `strip()` · `replace(a,b)` · `count(x)` · `upper()/lower()` · `find(x)` returns `-1` if absent · `s[0] = "x"` is a `TypeError`.

**Lists** (mutable): `append(x)` · `extend(l)` · `insert(i,x)` · `pop()` / `pop(i)` (returns the item) · `remove(x)` (first match) · `sort()` returns `None` · `sorted(l)` new list · `l[:]` copy · `b = a` is an **alias** · `[[0]*3]*3` shares one row · `l.index(x)` · `sum/max/min/len`.

**Tuples & sets**: tuple is immutable (a list *inside* can still change) · `(5,)` is a one-tuple · unpacking counts must match · `{}` is an empty **dict**, `set()` an empty set · `|` union, `&` intersection, `-` difference, `^` symmetric difference · `len(set(l))` = number of distinct items · sets have no order and no index.

**Dictionaries**: `d[k] = v` overwrites · `d.get(k, 0)` is safe · `d[k]` on a missing key is `KeyError` · `for k in d` loops keys · `d.items()` / `.keys()` / `.values()` · frequency: `d[x] = d.get(x, 0) + 1` · dict of lists: create `d[k] = []` first, then `append`.

**2D lists**: `m[i][j]` = row i, col j · rows `len(m)`, cols `len(m[0])` · diagonal `i == j`, anti-diagonal `i + j == n - 1` · transpose swaps `m[i][j]` and `m[j][i]` (swap only the upper triangle, or it undoes itself).

**Functions & recursion**: no `return` → returns `None` · first `return` ends the call · defaults fill only missing args · lists/dicts passed in are **changed in place**, numbers/strings are not · recursion = base case + smaller call; code before the call runs going down, after the call runs coming back · digits: `n % 10` last, `n // 10` rest.

**Exceptions**: order is `try` → (first error jumps to matching `except`) → `else` if no error → `finally` **always** · a `return` in `try` still runs `finally` first · an error inside the `except` or an unmatched type escapes.

**Files**: `open(name, "r")` read, `"w"` truncates, `"a"` appends · `write()` adds **no** newline and returns the character count · `read()` returns everything from the pointer, then the pointer is at the end (second `read()` is `""`) · `readline()` one line · `readlines()` list of lines · `for line in f` gives lines **with** `\n` → `strip()` · `seek(0)` rewinds · CSV row: `line.strip().split(",")` gives strings → `int()` before maths.

**Classes**: `__init__` sets attributes on `self` · methods change `self` in place · child overrides a parent method by reusing its name · `super().method()` runs the parent's version · a variable in the class body is shared by all objects; `self.x` is per object · `self.count += 1` on a class variable creates an instance variable.

## 3 · Pattern cards (ordered by marks)
### W6-A7 · W6 · String loops: counting, membership, parsing
**40 questions · 129 marks (13% of W5–11)** · start with `P03_2023_jul-Q9` (Q1 2023 Jul Q9)

Walk a string by character or index. Count with a counter, test membership with `in` (substring check, case sensitive), split() cuts on whitespace and returns a list, join glues a list back, strip() removes outer whitespace. Trace the counter per character and watch for elif chains where only the first true branch runs.

### W6-A9 · W6 · List traversal and accumulation tracing
**25 questions · 91 marks (9% of W5–11)** · start with `P02_2023_apr-Q13` (ET 2023 Apr Q13)

A for/while over a list (by value or by index) that accumulates, filters or tracks a max/min. Table per pass. By index: lst[i] with i from range(len(lst)); by value: x is the element itself. Slicing builds a new list; len and isinstance checks decide branches.

### W8-A1 · W8 · Recursive function tracing
**25 questions · 70 marks (7% of W5–11)** · start with `P14_2025_apr-Q13` (ET 2025 Apr Q13)

Draw the call stack. Base case first: what does f return when the input is smallest? Then expand f(n) one level at a time and substitute. Digits: n % 10 is the last digit, n // 10 the rest. Lists: f(lst[1:]) is the tail, lst[0] the head. Count calls = nodes in the call tree, not just the depth.

### W6-A6 · W6 · String slicing: positive, negative and step
**23 questions · 66 marks (7% of W5–11)** · start with `P05_2023_oct-Q12` (Q1 2023 Oct Q12)

s[start:stop:step]: stop is exclusive, a negative index counts from the end (s[-1] last), step -1 reverses. Omitted start/stop default to the ends in the direction of the step. Length of s[a:b] is b-a when both are in range. Write the indexes under the string, then read off.

### W6-A4 · W6 · 2D lists: build, traverse, transpose, diagonals
**18 questions · 63 marks (6% of W5–11)** · start with `P01_2023_feb-Q11` (Q1 2023 Feb Q11)

A list of lists m. m[i][j] is row i, column j; len(m) is rows, len(m[0]) columns. Walk the loops writing (i, j) pairs. Diagonal is i == j, anti-diagonal is i + j == n-1. [[0]*n]*n shares ONE row (aliasing); a comprehension builds independent rows. Transpose swaps m[i][j] and m[j][i].

### W7-A1 · W7 · Tuples, sets and mutability
**19 questions · 52 marks (5% of W5–11)** · start with `P14_2025_apr-Q7` (ET 2025 Apr Q7)

Set operations: | union, & intersection, - difference, ^ symmetric difference; len(set) counts DISTINCT items; add() puts one in, duplicates vanish; sets are unordered and sorted(s) returns a list. Tuples are immutable and hashable; a list of tuples sorts by first element unless a key/lambda says otherwise.

### W5-A2 · W5 · Nested loops: iteration counts, pairs, patterns, primes
**13 questions · 45 marks (4% of W5–11)** · start with `P01_2023_feb-Q12` (Q1 2023 Feb Q12)

Two loops, inner re-runs fully for every outer value. Iterations = outer x inner (watch ranges that depend on the outer variable, e.g. range(i)). For pairs/patterns write the first two outer passes explicitly, then spot the rule. Prime tests: a flag set False on the first divisor, the outer loop's else/if checks it; 1 is not prime, 2 is.

### W7-A4 · W7 · Lists: aliasing, append/pop/sort and index arithmetic
**14 questions · 40 marks (4% of W5–11)** · start with `P08_2024_apr-Q3` (ET 2024 Apr Q3)

Track the list after every statement. append adds at the end, pop() removes the last (pop(i) the i-th), extend adds all items, insert shifts the rest right. Aliasing: two names, one list. For fibonacci/accumulating lists, write the first 5 elements by hand and use lst[-1], lst[-2].

### W7-A3 · W7 · Matrices and nested lists: diagonals, transpose, columns
**14 questions · 38 marks (4% of W5–11)** · start with `P07_2024_feb-Q6` (Q1 2024 Feb Q6)

m[i][j] indexing; row sums are sum(m[i]), column sums loop over i for a fixed j. Diagonal i == j, anti-diagonal i + j == n-1. Check a property (symmetric, all rows equal, upper triangle zero) with nested loops and a flag set False on the first violation.

### W8-A4 · W8 · Dictionaries: frequency, nesting, aggregation
**13 questions · 38 marks (4% of W5–11)** · start with `P10_2024_sep-Q16` (ET 2024 Sep Q16)

Frequency: d[x] = d.get(x, 0) + 1. Anagram/equality checks compare two frequency dicts. For dict of lists / list of dicts, loop outer then inner, use d[k].append(v) after creating the list. Aggregate with sum(d.values()) or a running total keyed by group.

### W6-A5 · W6 · Aliasing, copy, sort and swap
**10 questions · 37 marks (4% of W5–11)** · start with `P02_2023_apr-Q9` (ET 2023 Apr Q9)

b = a makes two names for ONE list: change through either shows in both. a[:] , list(a) and a.copy() make a new list (shallow). a.sort() sorts in place and returns None; sorted(a) returns a new list. Swap with a[i], a[j] = a[j], a[i].

### W6-A3 · W6 · Tuples, sets and mutability errors
**9 questions · 30 marks (3% of W5–11)** · start with `P17_2025_oct-Q8` (Q1 2025 Oct Q8)

Tuples and strings are immutable: item assignment or append raises TypeError, but a list INSIDE a tuple can still change. Tuple unpacking needs the counts to match (else ValueError). {} is a dict, not a set; set([..]) removes duplicates and has no order. Decide first whether the code errors, then what it prints.

### W9-A3 · W9 · File writing: modes, newlines, content
**10 questions · 30 marks (3% of W5–11)** · start with `P02_2023_apr-Q7` (ET 2023 Apr Q7)

write() adds NO newline for you: add \n yourself; it returns the number of characters. 'w' wipes old content, 'a' keeps it. The file only holds what was flushed/closed, so read it back after closing. Work out the exact lines (and their count) before answering.

### W9-A1 · W9 · try / except / finally output tracing
**9 questions · 29 marks (3% of W5–11)** · start with `P02_2023_apr-Q20` (ET 2023 Apr Q20)

Execution order: try -> (first error jumps to the matching except) -> else if no error -> finally ALWAYS. A return or break inside try still runs finally first. Loops with try: an error skips only that pass if the except is inside the loop. Track what is printed in each block, in order.

### W5-A1 · W5 · Loop with break / continue: trace what runs
**8 questions · 26 marks (3% of W5–11)** · start with `P03_2023_jul-Q12` (Q1 2023 Jul Q12)

A for/while with break and/or continue (often nested). break leaves ONLY the innermost loop; continue skips the rest of this pass and goes to the next iteration. Write a row per pass with the loop variable and any flag, apply the break/continue exactly where it sits, and stop when the loop ends. Count what the question asks (prints, passes, final value) not what you expect.

### W6-A2 · W6 · List comprehension with a condition
**8 questions · 25 marks (2% of W5–11)** · start with `P06_2023_dec-Q4` (ET 2023 Dec Q4)

[expr for x in seq if cond]: read it as a for loop that appends expr when cond is true. Evaluate x in order, drop those failing the condition, apply expr to survivors. Nested comprehension = nested loops, outer first. The loop variable of a comprehension does not leak into the surrounding code.

### W5-A6 · W5 · While/for tracing with a flag or accumulator
**6 questions · 18 marks (2% of W5–11)** · start with `P13_2025_feb-Q7` (Q1 2025 Feb Q7)

A loop that updates a flag, counter or list while scanning. Make a table with one row per pass and one column per variable; apply each statement in order; stop when the condition first fails and report the quantity requested. For list removal inside a loop remember the indices shift.

### W6-A8 · W6 · Dictionary: frequency counting and building
**6 questions · 18 marks (2% of W5–11)** · start with `P02_2023_apr-Q19` (ET 2023 Apr Q19)

d[k] = d.get(k, 0) + 1 counts occurrences; for k in d loops over keys; d.items() gives (key, value) pairs. Keys are unique, so a repeated assignment overwrites. Insertion order is preserved. Reading a missing key with d[k] raises KeyError, d.get(k) returns None.

### W8-A2 · W8 · Classes: methods, attributes, inheritance
**8 questions · 16 marks (2% of W5–11)** · start with `P06_2023_dec-Q15` (ET 2023 Dec Q15)

obj = C(args) runs __init__ and stores attributes on self. A method call changes self's attributes in place. A subclass inherits everything and a method with the same name overrides it; super().method() runs the parent's version first. Walk the statements in order and keep the attribute values of EACH object separately.

### W11-A2 · W11 · Inheritance, super() and method overriding
**5 questions · 15.5 marks (2% of W5–11)** · start with `P04_2023_sep-Q18` (ET 2023 Sep Q18)

Child(Parent): the child object has all parent attributes and methods; a child method with the same name replaces the parent's, super().m() calls the parent's version. __init__ of the child should call super().__init__(...) to set the parent's attributes. Method lookup starts at the child's class.

### W8-A5 · W8 · Sets, tuples and functions: print vs return, scope
**5 questions · 15 marks (1% of W5–11)** · start with `P08_2024_apr-Q8` (ET 2024 Apr Q8)

Set/tuple operations (union, intersection, immutability errors) inside loops, and functions where print shows a value but return gives it back (None if there is no return). Local names do not change globals; a list/dict passed in IS changed. Evaluate the call, then what is done with the returned value.

### W11-A3 · W11 · Class vs instance variables and counters
**5 questions · 12.5 marks (1% of W5–11)** · start with `P04_2023_sep-Q19` (ET 2023 Sep Q19)

A variable defined in the class body is shared by ALL objects (C.count += 1 changes it for everyone); self.x belongs to one object. self.count += 1 on a class variable creates a new instance variable instead. Typical question: how many objects/instances exist, or what each prints after several constructions.

### W10-A1 · W10 · Parse a CSV / line file into a nested dict
**5 questions · 12 marks (1% of W5–11)** · start with `P06_2023_dec-Q9` (ET 2023 Dec Q9)

Open, loop over lines, strip() and split(',') each, then build dict[key] = value or dict[key1][key2]. Create the inner dict if the key is new (if k not in d: d[k] = {}). Convert numeric fields. Trace the first two lines by hand, the rest follow the same rule.

### W11-A4 · W11 · Class methods: trace output
**3 questions · 12 marks (1% of W5–11)** · start with `P02_2023_apr-Q30` (ET 2023 Apr Q30)

Create the objects, then execute each method call in order, updating self's attributes. Keep a small table of every object's attributes. A method that returns a new value does not change self unless it assigns to a self.x.

### W5-A3 · W5 · Functions: defaults, return vs print, composition
**3 questions · 11 marks (1% of W5–11)** · start with `P19_2026_mar-Q11` (Q1 2026 Mar Q11)

A call f(a) with default arguments or f(g(x)). A default fills in ONLY when the argument is missing; positional args bind left to right. print shows a value but the function returns None unless it hits return; the first return ends the function. Evaluate the inner call first.

### W9-A2 · W9 · File pointer: seek, read and tell
**4 questions · 11 marks (1% of W5–11)** · start with `P16_2025_aug-Q10` (ET 2025 Aug Q10)

A file has one position pointer. read() returns from the pointer to the end and leaves it at the end, so a second read() gives ''. readline() moves one line, seek(0) rewinds. Mode 'w' truncates the file at open, 'a' appends at the end, 'r+' reads and writes from the start.

### W9-A4 · W9 · Reading files: lines, split and CSV parsing
**3 questions · 11 marks (1% of W5–11)** · start with `P02_2023_apr-Q22` (ET 2023 Apr Q22)

for line in f gives each line WITH its trailing \n: strip() it. line.split(',') splits a CSV row into strings: convert with int()/float() before arithmetic. readlines() is a list of lines, len() is the line count. Accumulate per column or per key while looping.

### W5-A4 · W5 · Recursion: unwind and re-wind
**5 questions · 10 marks (1% of W5–11)** · start with `P06_2023_dec-Q12` (ET 2023 Dec Q12)

A function that calls itself. Find the base case, then write the calls as a stack: f(n) -> f(n-1) -> ... -> base. Statements before the recursive call run on the way down, those after run on the way back up (reverse order). Return values combine on the way up.

### W6-A1 · W6 · Pick the correct list/string snippet
**3 questions · 10 marks (1% of W5–11)** · start with `P07_2024_feb-Q3` (Q1 2024 Feb Q3)

Candidate programs for one list/string task. Test every option on a normal input, an empty or one-element input and a tie. Look for: flag set in the wrong place, index off by one, break inside the wrong loop, modifying a list while looping over it.

### W7-A2 · W7 · Dictionary updates and counting
**3 questions · 9 marks (1% of W5–11)** · start with `P16_2025_aug-Q7` (ET 2025 Aug Q7)

Trace each update: d[k] = v overwrites, d[k] += 1 needs k to exist, d.get(k, 0) is safe. Dictionary comprehension {k: v for ...} follows the same rules as a list one. Inside a function the dict is shared with the caller (mutable), so an update is visible after the call.

### W5-A5 · W5 · Pick the correct code for a spec
**2 questions · 7 marks (1% of W5–11)** · start with `P07_2024_feb-Q4` (Q1 2024 Feb Q4)

Several candidate programs for one task. Run each by hand on a normal input AND an edge case (empty, one item, tie, boundary). Typical faults: flag reset inside the loop, break/return too early, off-by-one in the range, updating the wrong variable.

### W8-A3 · W8 · Exceptions: try / except output
**2 questions · 7 marks (1% of W5–11)** · start with `P02_2023_apr-Q10` (ET 2023 Apr Q10)

Run the try block line by line: the first statement that raises jumps to the matching except (by type); lines after it in try are skipped. else runs only if no error; finally always runs. Unhandled type -> program stops with a traceback. ZeroDivisionError, IndexError, KeyError, ValueError, TypeError are the usual suspects.

### W11-A1 · W11 · Exceptions inside functions and loops
**2 questions · 6 marks (1% of W5–11)** · start with `P16_2025_aug-Q8` (ET 2025 Aug Q8)

Same try/except/finally order as Week 9, but the error can come from an index, key or conversion deep in a function call; it propagates up to the nearest matching except. Execute line by line and note where the first error appears.

## 4 · Daily rotation (Dec 11 → Jan 10)
Pick the row for today's day-of-week; Sundays are mock days.

| Day | Cards (3) | Then solve |
|---|---|---|
| Mon | W6 strings · W6 slicing · W6 lists | 3 must-solves in W6 |
| Tue | W8 recursion · W8 dictionaries · W8 classes | 3 must-solves in W8 |
| Wed | W9 try/except · W9 files (all three) | 3 must-solves in W9 |
| Thu | W7 sets/tuples · W7 matrices · W6 2D lists | 3 must-solves in W7 |
| Fri | W5 loops · W5 nested loops · W11 classes | 3 must-solves in W5/W11 |
| Sat | the cards you missed this week | redo the miss list |
| Sun | one full **End Term** paper, timed (3 h) | mark it, write the miss list |

OPPE 2 is Sun 3 Jan 2027 (must be at least 40): keep one **coding** problem a day in the portal compiler alongside this sheet. Schedule and grade maths: see the *Python End Term plan* sheet.

#!/usr/bin/env python3
"""Extend the Python trainer from W1-4 to W1-12 (End Term scope).

Reads  ../Sep2026_Q1/Python/PYQs/python_pyq_classified.json  (398 classified PYQs)
Keeps  the existing W1-4 archetypes in data/python_archetypes.json untouched,
adds  W5-11 archetypes by concept rules below (first matching rule wins, last rule per
week is the catch-all), and rewrites data/python.json with every classified row.
Target = the covered question with the highest marks x difficulty (ties: newest paper).
usage: build_python_all.py [classified.json]
"""
import json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(
    ROOT, "..", "Sep2026_Q1", "Python", "PYQs", "python_pyq_classified.json")
full = json.load(open(SRC))

# (family, title, trigger, regex over the concept string c). Last rule of a week matches anything.
R = {
5: [
 ("pyloop", "Loop with break / continue: trace what runs",
  r"break|continue",
  "A for/while with break and/or continue (often nested). break leaves ONLY the innermost loop; continue skips the rest of this pass and goes to the next iteration. Write a row per pass with the loop variable and any flag, apply the break/continue exactly where it sits, and stop when the loop ends. Count what the question asks (prints, passes, final value) not what you expect."),
 ("pyloop", "Nested loops: iteration counts, pairs, patterns, primes",
  r"nested|prime|pattern|pairs|matrix|2D",
  "Two loops, inner re-runs fully for every outer value. Iterations = outer x inner (watch ranges that depend on the outer variable, e.g. range(i)). For pairs/patterns write the first two outer passes explicitly, then spot the rule. Prime tests: a flag set False on the first divisor, the outer loop's else/if checks it; 1 is not prime, 2 is."),
 ("pyfunc", "Functions: defaults, return vs print, composition",
  r"function|default|composition",
  "A call f(a) with default arguments or f(g(x)). A default fills in ONLY when the argument is missing; positional args bind left to right. print shows a value but the function returns None unless it hits return; the first return ends the function. Evaluate the inner call first."),
 ("pyrec", "Recursion: unwind and re-wind",
  r"recurs",
  "A function that calls itself. Find the base case, then write the calls as a stack: f(n) -> f(n-1) -> ... -> base. Statements before the recursive call run on the way down, those after run on the way back up (reverse order). Return values combine on the way up."),
 ("pycode", "Pick the correct code for a spec",
  r"compare code",
  "Several candidate programs for one task. Run each by hand on a normal input AND an edge case (empty, one item, tie, boundary). Typical faults: flag reset inside the loop, break/return too early, off-by-one in the range, updating the wrong variable."),
 ("pyloop", "While/for tracing with a flag or accumulator",
  r".*",
  "A loop that updates a flag, counter or list while scanning. Make a table with one row per pass and one column per variable; apply each statement in order; stop when the condition first fails and report the quantity requested. For list removal inside a loop remember the indices shift."),
],
6: [
 ("pycode", "Pick the correct list/string snippet",
  r"compare code",
  "Candidate programs for one list/string task. Test every option on a normal input, an empty or one-element input and a tie. Look for: flag set in the wrong place, index off by one, break inside the wrong loop, modifying a list while looping over it."),
 ("pylist", "List comprehension with a condition",
  r"list comprehension",
  "[expr for x in seq if cond]: read it as a for loop that appends expr when cond is true. Evaluate x in order, drop those failing the condition, apply expr to survivors. Nested comprehension = nested loops, outer first. The loop variable of a comprehension does not leak into the surrounding code."),
 ("pytuple", "Tuples, sets and mutability errors",
  r"tuple|set creation|mutab",
  "Tuples and strings are immutable: item assignment or append raises TypeError, but a list INSIDE a tuple can still change. Tuple unpacking needs the counts to match (else ValueError). {} is a dict, not a set; set([..]) removes duplicates and has no order. Decide first whether the code errors, then what it prints."),
 ("pymatrix", "2D lists: build, traverse, transpose, diagonals",
  r"matrix|2D|nested list|transpose|diagonal",
  "A list of lists m. m[i][j] is row i, column j; len(m) is rows, len(m[0]) columns. Walk the loops writing (i, j) pairs. Diagonal is i == j, anti-diagonal is i + j == n-1. [[0]*n]*n shares ONE row (aliasing); a comprehension builds independent rows. Transpose swaps m[i][j] and m[j][i]."),
 ("pylist", "Aliasing, copy, sort and swap",
  r"alias|copy|sort|swap",
  "b = a makes two names for ONE list: change through either shows in both. a[:] , list(a) and a.copy() make a new list (shallow). a.sort() sorts in place and returns None; sorted(a) returns a new list. Swap with a[i], a[j] = a[j], a[i]."),
 ("pystr", "String slicing: positive, negative and step",
  r"slic|negative",
  "s[start:stop:step]: stop is exclusive, a negative index counts from the end (s[-1] last), step -1 reverses. Omitted start/stop default to the ends in the direction of the step. Length of s[a:b] is b-a when both are in range. Write the indexes under the string, then read off."),
 ("pystr", "String loops: counting, membership, parsing",
  r"string|substring|char",
  "Walk a string by character or index. Count with a counter, test membership with `in` (substring check, case sensitive), split() cuts on whitespace and returns a list, join glues a list back, strip() removes outer whitespace. Trace the counter per character and watch for elif chains where only the first true branch runs."),
 ("pydict", "Dictionary: frequency counting and building",
  r"dict",
  "d[k] = d.get(k, 0) + 1 counts occurrences; for k in d loops over keys; d.items() gives (key, value) pairs. Keys are unique, so a repeated assignment overwrites. Insertion order is preserved. Reading a missing key with d[k] raises KeyError, d.get(k) returns None."),
 ("pylist", "List traversal and accumulation tracing",
  r".*",
  "A for/while over a list (by value or by index) that accumulates, filters or tracks a max/min. Table per pass. By index: lst[i] with i from range(len(lst)); by value: x is the element itself. Slicing builds a new list; len and isinstance checks decide branches."),
],
7: [
 ("pytuple", "Tuples, sets and mutability",
  r"tuple|\bset|mutab",
  "Set operations: | union, & intersection, - difference, ^ symmetric difference; len(set) counts DISTINCT items; add() puts one in, duplicates vanish; sets are unordered and sorted(s) returns a list. Tuples are immutable and hashable; a list of tuples sorts by first element unless a key/lambda says otherwise."),
 ("pydict", "Dictionary updates and counting",
  r"dict",
  "Trace each update: d[k] = v overwrites, d[k] += 1 needs k to exist, d.get(k, 0) is safe. Dictionary comprehension {k: v for ...} follows the same rules as a list one. Inside a function the dict is shared with the caller (mutable), so an update is visible after the call."),
 ("pymatrix", "Matrices and nested lists: diagonals, transpose, columns",
  r"matrix|transpose|diagonal|column|nested list",
  "m[i][j] indexing; row sums are sum(m[i]), column sums loop over i for a fixed j. Diagonal i == j, anti-diagonal i + j == n-1. Check a property (symmetric, all rows equal, upper triangle zero) with nested loops and a flag set False on the first violation."),
 ("pylist", "Lists: aliasing, append/pop/sort and index arithmetic",
  r".*",
  "Track the list after every statement. append adds at the end, pop() removes the last (pop(i) the i-th), extend adds all items, insert shifts the rest right. Aliasing: two names, one list. For fibonacci/accumulating lists, write the first 5 elements by hand and use lst[-1], lst[-2]."),
],
8: [
 ("pyrec", "Recursive function tracing",
  r"recurs",
  "Draw the call stack. Base case first: what does f return when the input is smallest? Then expand f(n) one level at a time and substitute. Digits: n % 10 is the last digit, n // 10 the rest. Lists: f(lst[1:]) is the tail, lst[0] the head. Count calls = nodes in the call tree, not just the depth."),
 ("pyclass", "Classes: methods, attributes, inheritance",
  r"class|inherit",
  "obj = C(args) runs __init__ and stores attributes on self. A method call changes self's attributes in place. A subclass inherits everything and a method with the same name overrides it; super().method() runs the parent's version first. Walk the statements in order and keep the attribute values of EACH object separately."),
 ("pyexc", "Exceptions: try / except output",
  r"exception",
  "Run the try block line by line: the first statement that raises jumps to the matching except (by type); lines after it in try are skipped. else runs only if no error; finally always runs. Unhandled type -> program stops with a traceback. ZeroDivisionError, IndexError, KeyError, ValueError, TypeError are the usual suspects."),
 ("pydict", "Dictionaries: frequency, nesting, aggregation",
  r"dict",
  "Frequency: d[x] = d.get(x, 0) + 1. Anagram/equality checks compare two frequency dicts. For dict of lists / list of dicts, loop outer then inner, use d[k].append(v) after creating the list. Aggregate with sum(d.values()) or a running total keyed by group."),
 ("pyfunc", "Sets, tuples and functions: print vs return, scope",
  r".*",
  "Set/tuple operations (union, intersection, immutability errors) inside loops, and functions where print shows a value but return gives it back (None if there is no return). Local names do not change globals; a list/dict passed in IS changed. Evaluate the call, then what is done with the returned value."),
],
9: [
 ("pyexc", "try / except / finally output tracing",
  r"try|exception|except",
  "Execution order: try -> (first error jumps to the matching except) -> else if no error -> finally ALWAYS. A return or break inside try still runs finally first. Loops with try: an error skips only that pass if the except is inside the loop. Track what is printed in each block, in order."),
 ("pyfile", "File pointer: seek, read and tell",
  r"seek|pointer",
  "A file has one position pointer. read() returns from the pointer to the end and leaves it at the end, so a second read() gives ''. readline() moves one line, seek(0) rewinds. Mode 'w' truncates the file at open, 'a' appends at the end, 'r+' reads and writes from the start."),
 ("pyfile", "File writing: modes, newlines, content",
  r"write|open modes|overwrite",
  "write() adds NO newline for you: add \\n yourself; it returns the number of characters. 'w' wipes old content, 'a' keeps it. The file only holds what was flushed/closed, so read it back after closing. Work out the exact lines (and their count) before answering."),
 ("pyfile", "Reading files: lines, split and CSV parsing",
  r".*",
  "for line in f gives each line WITH its trailing \\n: strip() it. line.split(',') splits a CSV row into strings: convert with int()/float() before arithmetic. readlines() is a list of lines, len() is the line count. Accumulate per column or per key while looping."),
],
10: [
 ("pyfile", "Parse a CSV / line file into a nested dict",
  r".*",
  "Open, loop over lines, strip() and split(',') each, then build dict[key] = value or dict[key1][key2]. Create the inner dict if the key is new (if k not in d: d[k] = {}). Convert numeric fields. Trace the first two lines by hand, the rest follow the same rule."),
],
11: [
 ("pyexc", "Exceptions inside functions and loops",
  r"exception|try",
  "Same try/except/finally order as Week 9, but the error can come from an index, key or conversion deep in a function call; it propagates up to the nearest matching except. Execute line by line and note where the first error appears."),
 ("pyclass", "Inheritance, super() and method overriding",
  r"inherit|super|overrid",
  "Child(Parent): the child object has all parent attributes and methods; a child method with the same name replaces the parent's, super().m() calls the parent's version. __init__ of the child should call super().__init__(...) to set the parent's attributes. Method lookup starts at the child's class."),
 ("pyclass", "Class vs instance variables and counters",
  r"variable|counter|counting",
  "A variable defined in the class body is shared by ALL objects (C.count += 1 changes it for everyone); self.x belongs to one object. self.count += 1 on a class variable creates a new instance variable instead. Typical question: how many objects/instances exist, or what each prints after several constructions."),
 ("pyclass", "Class methods: trace output",
  r".*",
  "Create the objects, then execute each method call in order, updating self's attributes. Keep a small table of every object's attributes. A method that returns a new value does not change self unless it assigns to a self.x."),
],
}

def rowkey(r): return (r["w"], r["pk"], int(r["q"][1:]))
rows = []
for x in full:
    pk, q = x["id"].rsplit("-", 1)
    rows.append({"p": x["p"], "pk": pk, "q": q, "t": x["t"], "m": x["m"], "w": x["w"], "aw": x.get("aw", []) or [],
                 "c": x["c"], "d": x["d"], "a": x["a"], "s": x["s"]})
rows.sort(key=rowkey)
json.dump(rows, open(os.path.join(ROOT, "data", "python.json"), "w"), ensure_ascii=False, indent=0)

AP = os.path.join(ROOT, "data", "python_archetypes.json")
arch = [a for a in json.load(open(AP)) if a["week"] <= 4]
counter = {}
for a in arch:
    counter[a["week"]] = counter.get(a["week"], 0) + 1
used = {c for a in arch for c in a["covers"]}
for w in sorted(R):
    wrows = [r for r in rows if r["w"] == w]
    bucket = {i: [] for i in range(len(R[w]))}
    for r in wrows:
        for i, rule in enumerate(R[w]):
            if re.search(rule[2], r["c"]):
                bucket[i].append(r); break
    for i, rule in enumerate(R[w]):
        fam, title, _rx, trig = rule
        cov = bucket[i]
        if not cov: continue
        cov.sort(key=lambda r: (-r["m"] * r["d"], r["pk"]))
        tgt = cov[0]
        ids = [r["pk"] + "-" + r["q"] for r in cov]
        for c in ids:
            assert c not in used, "dup " + c
            used.add(c)
        counter[w] = counter.get(w, 0) + 1
        arch.append({"title": title, "target": ids[0], "trigger": trig, "covers": ids,
                     "id": "W%d-A%d" % (w, counter[w]), "week": w, "family": fam})
allq = {r["pk"] + "-" + r["q"] for r in rows}
assert allq == used, sorted(allq - used)[:5]
json.dump(arch, open(AP, "w"), ensure_ascii=False, indent=0)
print(len(rows), "rows;", len(arch), "archetypes;", {w: counter[w] for w in sorted(counter)})

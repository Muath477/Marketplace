# Code limits

Muath's level is weak to good, and other people read the code after him. These numbers are enforced by `code_gate.py`; the reviewers use the same numbers.

## Size

| Thing | Aim for | Warning | Blocker |
|---|---|---|---|
| One function | 10 lines | over 20 lines | over 35 lines |
| One file (code lines, blanks excluded) | under 80 | over 120 | over 200 |
| One style file | under 150 | over 250 | none |
| Nesting inside a function | 2 levels | over 3 | over 4 |
| Parameters of a function | 3 | over 4 | over 6 |
| One line | 80 characters | over 100 | none |
| Whole change | the `max_code_lines` of the scope card | 80 percent of it | over it |

A file or function over the limit is split by what it does, using the project's own words, or cut because the task did not need it. A limit is never raised to make a check pass.

## Always a blocker

- any comment or docstring (the reason goes in the reply or the PR text)
- a syntax error, or code that was not run
- an import, function or variable that nothing uses
- a file, dependency or option that the scope card does not list
- a placeholder left in the code
- a nested comprehension, nested ternary or `reduce` chain
- a generic name: `handleData`, `processItem`, `manageState`, `executeOperation`, `helper`, a file named `utils`, `helpers`, `common`, `misc` or `manager`
- an AI instruction file (`AGENTS.md`, `CLAUDE.md`, `.cursorrules`) added to the project

## Always out of scope unless the task names it

- a new dependency or a version bump
- a config file, environment variable or command-line flag
- logging, metrics, retry, caching or a queue
- a base class, interface or wrapper used once
- error classes or handlers for cases the task did not mention (real failures of real calls are still handled)
- a README, example file, demo data or extra tests beyond what the task needs
- "future-proofing": a hook, a plugin point, a setting for later

## Plain over short

When a shorter form needs a second read, use the longer form if it fits the limits:

```python
paid_orders = [order for order in orders if order["status"] == "paid"]
total = 0
for order in paid_orders:
    total += order["price"]
```

is better than a one-line chain of `filter`, `map` and `sum` with a lambda inside.

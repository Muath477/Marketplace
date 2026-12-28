# Part B: Human-style, idiomatic code

Target: a reviewer assumes a careful senior engineer who knows this language well wrote it. Apply in order, because polishing wrong code is waste: **Logic -> Language -> Readability -> Writing**. When the user asks for one ("check the logic", "fix the syntax"), apply only that one. Default scope: what changed in this session or branch (`git diff <base>...HEAD`, or the named files).

Never add fake typos or quirks to look human, and never promise the code passes an AI detector.

## B0: Self-check before handing over

Rules in a prompt are not enough: in a 2026 study of agent-built projects, total lines of code tracked architecture smells almost one to one (Spearman 0.94), file count tracked them strongly (0.72), Long Method was the most common LLM smell (11 to 13 cases against 1 for the human baseline), and more specific prompts did not reduce smells. The usual failure was a "modular mirage": many separate files with related logic scattered across them. So measure the result, then fix it:

1. **Run it.** Parser or compiler, linter, type checker, tests, and one manual run of each changed page. Fix every error before showing the code.
2. **Count it.** `wc -l` on every changed file and the number of new files. A page file over ~200 lines or a function over ~30 lines is split by what the page shows (a section, a form), not into generic helpers. A new file that only one page uses goes back into that page's file.
3. **Map it.** List pages and their files side by side; every page has exactly one home file, and every shared file is used by at least two pages.
4. **Grep the names.** Review every hit and rename it after the domain (a hit inside a framework import is fine):

```bash
grep -rniE '\b(handle|process|manage|execute|perform|do|run)_?(data|item|items|request|input|task|action|operation|stuff|logic|thing)s?\b|\b(helpers?|utils?|misc|temp|tmp|data[0-9]|result[0-9]|obj[0-9]?)\b|\b(enhanced|smart|advanced|ultimate|robust|generic)_?[a-z]' <changed files>
```

5. **Read it at beginner-readable level.** Read each file once, top to bottom, as a developer who knows the basics. Any line that needs a second read gets a plainer construct or a better name (see `code-level.md`).

## B1: Logic

- Restate the requirement in one or two sentences; write 3 to 5 concrete examples (input -> expected output) including one edge case and one invalid input. These become tests.
- Separate pure computation from side effects (I/O, database, network, clock, randomness). Validate once at the boundary, trust inside, make invalid states unrepresentable where the language allows.
- Walk the edge cases that apply: empty, null, zero, negative, huge; off-by-one and inclusive vs exclusive limits; duplicates and ordering; Unicode, Arabic/RTL, emoji, long strings; time zones, DST, end of month (store UTC); money as integer minor units or a decimal type, never floats; timeouts, partial responses, retries; concurrent requests, double submission, lost updates; the user may act on *this* record, not merely be logged in.
- For each failure decide: recover, retry or fail loudly. Anything retryable is idempotent. Check invariants where they matter.
- Prove it: tests for happy path, edges and errors (table-driven for many cases, property-based where rules combine); break the code once to see the test fail; trace one normal and one edge input by hand.
- Debugging: reproduce with a failing test, one hypothesis at a time with evidence, fix the root cause, search for the same pattern elsewhere (`codegraph callers`, `codegraph impact`), keep the test.

## B2: Language mastery

Write as an expert in this exact language and version, not as a generalist translating from another language. Expert knowledge, beginner-readable output: know every idiom, then pick the simplest one that fits (`code-level.md`).

1. **Profile the target** before writing: language and runtime version, framework and version, package manager, test framework, formatter, linter and type checker, from project files (`package.json`, `pyproject.toml`, `go.mod`, `Cargo.toml`, `pom.xml`, `build.gradle.kts`, `*.csproj`, `pubspec.yaml`, `composer.json`, `.nvmrc`, Dockerfile). Never use features newer than that version. No config: propose the community standard.
2. **Standard library first,** then the framework's own way, then an existing project helper, then a new dependency (only when it earns its place; pinned in the lock file).
3. **Use the language's own models** for errors, nulls, concurrency, resources and modules:

| Language | Idioms to use | Habits to avoid |
|---|---|---|
| Python | type hints on public API, `dataclass`/pydantic, `pathlib`, `with`, comprehensions when short, `enumerate`/`zip`, exceptions with context, `ruff` + `mypy`/`pyright` | mutable defaults, bare `except`, Java-style getters, `os.path` in new code |
| TypeScript/JS | strict mode, `const`, `async/await`, discriminated unions, `unknown` then narrow, `??` and `?.`, ES modules, `zod`-style validation at edges | `any`, `as unknown as`, `var`, `==`, promise chains mixed with await |
| Go | errors returned and checked immediately and wrapped with `%w`, small consumer-side interfaces, `context.Context` first, table tests, `gofmt` + `golangci-lint` | panics for control flow, getters/setters, giant interfaces, ignored errors |
| Java | records, sealed types, `Optional` only as return, try-with-resources, streams when clearer, constructor injection | null returns for collections, checked-exception swallowing, field injection |
| Kotlin | data and sealed classes, null safety without `!!`, coroutines with structured concurrency, extension functions sparingly | Java-style builders, `lateinit` everywhere |
| C# | records, nullable reference types on, `async` all the way, `using`, LINQ when clearer, DI via the host | `.Result`/`.Wait()`, `async void`, catching `Exception` broadly |
| Rust | `Result` with `?`, `thiserror`/`anyhow`, borrowing over cloning, iterators, `clippy` clean | `unwrap()` outside tests, needless `clone()`, `Rc<RefCell>` by reflex |
| Swift | value types, `guard let`, `async/await` and actors, protocol-oriented design | force unwraps, massive view controllers |
| Dart/Flutter | null safety, small widgets, `const` constructors, one state approach used consistently | logic inside `build`, `setState` for app-wide state |
| PHP | `declare(strict_types=1)`, typed properties, PSR-12, framework conventions | arrays as untyped records, logic in templates |
| SQL | parameterised queries, explicit columns, constraints and indexes in migrations | `SELECT *`, string-built queries |
| Bash | `set -euo pipefail`, quoted variables, `shellcheck` clean | parsing `ls`, unquoted expansions |
| HTML/CSS | semantic elements, logical properties (`margin-inline-start`) for RTL, accessible labels | div soup, inline styles in components |

Other languages: the official style guide plus the community-standard linter.

4. **Types and literals:** type public signatures and data shapes, let inference handle locals, model states with enums or unions, no magic numbers or strings, no hard-coded secrets.
5. **Verify:** compiler, formatter, linter and type checker all pass. No disable directive without a reason in the PR.

## B3: Readability and human style

**Names.** Domain words from the Phase 1 glossary: `overdueInvoices`, `retryPayout`, not `data`, `items`, `result`, `handleData`, `processItem`, `utils2`. Booleans read as questions (`isActive`, `canRetry`); functions are verbs; one word per concept across the codebase.

**Shape** (thresholds that catch the known machine signature of generated code):
- Functions do one thing at one level of abstraction, usually under ~30 lines, never over ~40; cyclomatic complexity at most 10; nesting at most 3 (guard clauses); 0 to 3 parameters; no boolean flag parameters; no nested ternaries.
- A function either changes state or returns a value, not both; files read top-down from high-level functions to helpers; return empty collections, not null.
- Classes have one reason to change; no "manager" or "service" god class with logic from several domains (more than ~8 public methods is a signal).
- No message chains three deep (`a.b().c().d()`): add a query method.
- No hub `utils` file: helpers live next to the feature that uses them; a shared file over ~300 lines gets split by domain.
- One canonical implementation per behaviour: date formatting, normalisation, retries and error mapping are written once and imported. Check with a duplication detector (`jscpd`) on larger changes.
- Features are cohesive: everything about one capability lives in its module, not scattered across many tiny files ("separated files, fragmented behaviour").
- Volume is a cost: the smallest correct change with the fewest new files. Fewer lines is not a goal either; keep an abstraction that names a real concept or isolates a dependency.

**Proportionate and consistent.** A 20-line task gets 20 lines. Match the neighbouring files' naming, quoting, error style, layout and helpers; reuse existing utilities. Trust the boundaries already validated. Logs only where someone will read them. Boring where boring is right.

**Slop to remove:** comments or docstrings of any kind, step narration, section headers inside functions; emoji in code, logs or CLI output; wrappers that only forward a call; single-use abstractions and one-implementation interfaces "for flexibility"; try/catch around code that cannot throw, catch-log-continue; null checks the types already rule out; `any`, `@ts-ignore`, `# type: ignore` dodging a real error; options and flags nobody asked for; copied error handling in every function; leftover debug prints and commented-out code; tests that mirror the implementation instead of checking behaviour.

Fix slop you introduced immediately. For pre-existing code, list proposed changes before making them unless cleanup was the request. Refactoring never changes behaviour: tests pass before and after; if they fail before you start, stop and say so; if a step turns them red, revert that step; report latent bugs instead of silently fixing them.

**Tooling:** formatter and linter always; complexity rule on (`ruff` C901, ESLint `complexity`, `gocyclo`, detekt, clippy).

## B4: Writing around the code

- Commits: imperative subject about 50 characters, no period, body only when the why is not obvious, wrapped at ~72. Follow the repo's convention if it has one. No emoji, no "This commit".
- PRs: what changed and why, how to test, risks. A short paragraph beats a wall of headings.
- README and docs: real commands that run, sentence-case headings, no marketing tone.
- Error and log messages: what failed, with context, and what to do: `Could not read config at ./app.toml: file not found`. No apologies, exclamation marks, emoji, secrets or personal data.
- Plain words: use, help, many, if, to, because. Drop: leverage, utilize, delve, robust, seamless, comprehensive, crucial, pivotal, streamline, enhance, showcase, "not just X but Y", forced triads, em-dash connectors. Active voice, whole sentences, no arrow-speak.

## B5: Done checklist

```
Logic        [ ] examples and tests for happy, edge, error paths pass  [ ] boundaries validated  [ ] traced by hand
Language     [ ] matches pinned version, idiomatic, no deprecated APIs  [ ] library APIs checked via Part C  [ ] compiler, formatter, linter, type checker pass
Readability  [ ] domain names  [ ] thresholds respected  [ ] no duplication, dead code, speculative abstraction  [ ] no comments  [ ] consistent with neighbours
Writing      [ ] commit, PR, docs, errors plain and specific, no AI mention
Muath style  [ ] shortest correct code  [ ] weak-to-good level at most  [ ] one file per page  [ ] name grep clean  [ ] B0 run, count, map done
```

## B6: Review output

First line: a score out of 10 and the single most important fix. Then findings under **Logic / Language / Readability / Writing / Security**, each by severity (must fix, should fix, nit), each with file:line, the problem in one sentence (for logic: the input that breaks it) and the fixed snippet. If the code is already clean, say so and change nothing. For a student, add two to four lines on why the main changes help.

# Claude model notes for prompts

Checked on 2026-11-25 against the Anthropic prompting best-practices page. Model behavior changes between releases, so when the prompt targets a named model, open that page again and test the prompt on the model before shipping.

## Settings that change what a prompt needs

| Topic | Current guidance |
|---|---|
| Thinking | Use adaptive thinking: `thinking={"type": "adaptive"}` with `output_config={"effort": "high"}`. Manual `budget_tokens` returns an error on Claude 4.7 and later |
| Always-on thinking | The Fable, Mythos and Opus 5.5 models think whatever the `thinking` setting says; lower the effort level instead of asking in the prompt |
| Response parts | With thinking on by default, read the reply by block `type`, never by position |
| Prefill | A prefilled last assistant turn returns an error on Claude 4.6 and later. Ask for the format in the prompt, or use structured output, instead |
| Length | Opus 5 answers longer by default and effort does not reliably shorten it; ask for conciseness in words |
| Instruction following | Newer models follow the literal words. "Can you suggest changes?" gets suggestions; "Change this function to..." gets edits |
| Shouting | Drop "CRITICAL: you MUST use this tool". Write "Use this tool when ..." with the reason |
| Carried-over steps | Remove old "double-check everything" and "delegate to a sub-agent" instructions; newer models already verify and delegate readily |

## Blocks the page recommends

Add one only when the task needs that behavior:

- `<default_to_action>` when the model should act without asking; `<do_not_act_before_instructions>` when it should wait.
- `<use_parallel_tool_calls>` when independent tool calls should run together.
- `<frontend_aesthetics>` when generated pages look generic.

## Agents and long context

- Long documents go above the question, each in `<document>` with `<source>`; ask for the relevant quotes first.
- If the harness compacts context, tell the model not to stop a task early because of token budget, and keep state in files and git.
- Confirm before irreversible actions: `rm -rf`, `git push --force`, `git reset --hard`, `--no-verify`.
- An agent that touches money or account data needs a rule that it never releases a payment without human approval; the prompt guides the model, it does not enforce anything, so the code must enforce it too.
- Read a file before answering questions about it; delete temporary scripts at the end of a task.

## Positive wording

Say what to do ("write in plain paragraphs") instead of what to avoid ("no markdown"). A strict no-markdown rule can also remove structure a reader needs.

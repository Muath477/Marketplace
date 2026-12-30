# Prompt Anatomy by Task Shape

Each shape lists what the prompt must contain, what usually goes wrong, and a compact filled example. Replace braces with real values.

## Classification

Must contain: the closed label set with a one-line definition per label, how to break ties, what to do when nothing fits, and the exact output token.

Common failure: labels overlap and the model invents a new one.

```
<context>
Support tickets for a clinic booking app are routed to one of four queues so the right person answers within the hour.
</context>

<task>
Assign the ticket to exactly one queue.
</task>

<labels>
- booking: the user wants to create, move or cancel an appointment.
- billing: the user asks about a charge, invoice or refund.
- medical: the user asks a clinical question. Never answer it; route it.
- other: everything else, including greetings and feedback.
</labels>

<rules>
- If a ticket fits two labels, choose medical first, then billing, then booking, because a wrong route on a clinical question costs the most.
- If the ticket is empty or unreadable, answer other.
</rules>

<output_format>
One lowercase label and nothing else.
</output_format>

<ticket>
{{ticket_text}}
</ticket>
```

## Extraction

Must contain: the field list with types, what to write when a field is missing (null, never a guess), how to treat duplicates, and the source text in its own tag.

Common failure: the model fills missing fields with plausible values.

```
<task>
Extract the fields below from the message. Use null for any field the message does not state; never infer.
</task>

<fields>
- patient_name: string
- preferred_date: ISO date or null
- phone: digits only or null
</fields>

<message>
{{message}}
</message>
```

## Generation

Must contain: audience, tone with one concrete sample sentence, length, what to include, what to leave out, and one or two examples of the right voice.

Common failure: generic output because the audience and purpose are missing.

## Analysis over a long document

Must contain: the document first, the question last, an instruction to quote the supporting passages before concluding, and permission to say the document does not answer it.

```
<documents>
<document source="contract.pdf">
{{contract_text}}
</document>
</documents>

<task>
First list the clauses that bear on termination, quoting each in <quotes> tags. Then, in <answer> tags, state whether the client can terminate without penalty and cite the clause numbers. If the document does not settle it, say so.
</task>
```

## Multi-step workflow

Must contain: the stages in order, what each stage hands to the next, a checkpoint where a human or a validator can inspect, and what to do on failure at each stage.

Prefer several small prompts chained in code over one giant prompt when intermediate output must be inspected, branched on or retried. Typical chain: draft, review against a checklist, revise.

## Choosing between prompt and something else

| Situation | Better tool |
|---|---|
| Needs facts that change or are private | Retrieval or a tool call, with the prompt telling the model how to use the result |
| Needs a fixed style across thousands of calls | Fine-tuning after a prompt baseline exists |
| Needs exact format | Structured output with a schema |
| Needs a calculation | Code execution, not the model's arithmetic |

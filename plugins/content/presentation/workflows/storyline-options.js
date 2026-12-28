export const meta = {
  name: "storyline-options",
  description: "Write three different storylines for one talk blind, then rank them by three people from the audience",
  phases: [{ title: "Write blind" }, { title: "Listen" }],
};

const input = typeof args === "string" ? { brief_path: args } : args || {};
if (!input.brief_path) throw new Error("Missing input: brief_path");

const text = { type: "string" };
const starts = ["start from a question the room already has", "start from the result, then explain how", "start from one real story and return to it at the end"];

phase("Write blind");
const written = await parallel(
  starts.map((start) => () =>
    agent(`Read ${input.brief_path}. ${start}. Write the slide titles in order, one full claim each, within the time of the talk. Use only facts from the brief. No design notes.`, {
      label: start.slice(0, 40),
      phase: "Write blind",
      schema: { type: "object", required: ["titles", "first_minute"], properties: { titles: { type: "array", items: text }, first_minute: text } },
    }),
  ),
);
const storylines = written.filter(Boolean).map((one, number) => ({ letter: "ABC"[number], ...one }));
if (storylines.length < 2) throw new Error("Fewer than two storylines came back. Run again.");

phase("Listen");
const listeners = ["someone who knows nothing about the topic", "the expert who will ask the hard question", "the person who decides and has five minutes"];
const votes = await parallel(
  listeners.map((listener) => () =>
    agent(`You are ${listener}. Rank these storylines best first, by letter. Say the slide where each one loses you. Storylines: ${JSON.stringify(storylines)}`, {
      label: listener.slice(0, 40),
      phase: "Listen",
      schema: { type: "object", required: ["ranking", "loses_me_at"], properties: { ranking: { type: "array", items: text }, loses_me_at: text } },
    }),
  ),
);
const answers = votes.filter(Boolean);
const points = (letter) => answers.reduce((sum, vote) => sum + (vote.ranking.includes(letter) ? storylines.length - vote.ranking.indexOf(letter) : 0), 0);
return { ranked: storylines.map((one) => ({ ...one, points: points(one.letter) })).sort((a, b) => b.points - a.points), comments: answers.map((vote) => vote.loses_me_at) };

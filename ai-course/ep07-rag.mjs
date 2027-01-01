import { pipeline } from "@huggingface/transformers";

// Step 1: two small free models: one finds meaning, one writes answers
const embed = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2", { dtype: "fp32" });
const chat = await pipeline("text-generation", "onnx-community/Qwen2.5-1.5B-Instruct", { dtype: "q4" });
const toNumbers = async (text) =>
  Array.from((await embed(text, { pooling: "mean", normalize: true })).data);
const similarity = (a, b) => a.reduce((sum, x, i) => sum + x * b[i], 0);

// Step 2: your documents, cut into small pieces
const handbook = [
  "Opening hours: we open at 7am and close at 6pm, Tuesday to Sunday. We are closed on Mondays.",
  "Vacation: full-time staff get 20 paid vacation days per year. Ask your manager at least 2 weeks before.",
  "Uniform: wear the green apron and a hair net in the kitchen. Aprons are washed every Friday.",
  "Breaks: you get a free drink and one pastry every shift. Shifts over 6 hours get a 30-minute break.",
  "Sick days: call the shift lead before 6am. No doctor's note is needed for 1 or 2 days.",
];

// Step 3: find the piece closest in meaning to the question
async function findBest(question) {
  const q = await toNumbers(question);
  let best = null, bestScore = -1;
  for (const piece of handbook) {
    const score = similarity(q, await toNumbers(piece));
    if (score > bestScore) { best = piece; bestScore = score; }
  }
  return best;
}

// Step 4: give the AI that piece, plus the question
async function ask(question) {
  const context = await findBest(question);
  const prompt = `Answer using only this text. If the answer is not in it, say "I don't know".
Text: ${context}
Question: ${question}`;
  const out = await chat([{ role: "user", content: prompt }], { max_new_tokens: 60, do_sample: false });
  console.log("Q:", question);
  console.log("Found:", context);
  console.log("A:", out[0].generated_text.at(-1).content, "\n");
}

await ask("How many days off do I get each year?");
await ask("Can I bring my dog to work?");

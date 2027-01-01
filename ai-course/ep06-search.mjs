// Search by meaning · Learn AI from Zero 2027, Episode 6 · Byte Buddy
// Setup: npm install @huggingface/transformers   Run: node search.mjs

import { pipeline } from "@huggingface/transformers";

// Step 1: load a small free model that turns text into numbers
const embed = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2", { dtype: "fp32" });
const toNumbers = async (text) =>
  Array.from((await embed(text, { pooling: "mean", normalize: true })).data);

// Step 2: my notes
const notes = [
  "Easy pasta recipe for busy nights",
  "Gym plan: legs on Monday",
  "Call mom on Sunday",
  "Car insurance renews in March",
  "Best pizza places downtown",
  "Guitar chords for beginners",
];

// Step 3: how close are two lists of numbers? (1 = same meaning)
const similarity = (a, b) => a.reduce((sum, x, i) => sum + x * b[i], 0);

// Step 4: search by meaning, not by words
const question = "I'm hungry, what can I make?";
const q = await toNumbers(question);
for (const note of notes) {
  const score = similarity(q, await toNumbers(note));
  console.log(score.toFixed(2), note);
}

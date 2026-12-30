// How AI learns: the learning loop · Learn AI from Zero 2027, Episode 2 · Byte Buddy
// Run it: node learn.js

// Step 1: examples: a message + the right answer
const examples = [
  { text: "win a free prize now", answer: "spam" },
  { text: "claim your free money today", answer: "spam" },
  { text: "you won a cash prize", answer: "spam" },
  { text: "free pizza in the kitchen", answer: "ok" },
  { text: "meeting moved to 3pm", answer: "ok" },
  { text: "can you review my code today", answer: "ok" },
];

// Step 2: the model: one number (a weight) for each word
const weight = {};

// Step 3: guess: add up the weights of the words
function guess(text) {
  let score = 0;
  for (const word of text.split(" ")) {
    score = score + (weight[word] || 0);
  }
  if (score > 0) {
    return "spam";
  }
  return "ok";
}

// Step 4: train: guess, check, fix. Repeat.
for (let round = 1; round <= 5; round++) {
  let mistakes = 0;
  for (const ex of examples) {
    if (guess(ex.text) !== ex.answer) {
      mistakes = mistakes + 1;
      console.log("  wrong: " + ex.text);
      let nudge = -1;
      if (ex.answer === "spam") {
        nudge = 1;
      }
      for (const word of ex.text.split(" ")) {
        weight[word] = (weight[word] || 0) + nudge;
      }
    }
  }
  console.log("round " + round + ": " + mistakes + " mistakes");
  if (mistakes === 0) break;
}

// Step 5: test it on messages it has never seen
const tests = ["claim your cash prize", "free pizza today", "notes from the meeting"];
for (const text of tests) {
  console.log(guess(text) + "  <- " + text);
}

// A tiny next-word guesser · Learn AI from Zero 2027, Episode 4 · Byte Buddy
// Run it: node nextword.js

// Step 1: our tiny "internet"
const text = "the cat sat on the mat . the cat ate the fish . the dog sat on the rug .";
const words = text.split(" ");

// Step 2: count what comes after each word
const next = {};
for (let i = 0; i < words.length - 1; i++) {
  const word = words[i];
  const after = words[i + 1];
  if (!next[word]) next[word] = {};
  next[word][after] = (next[word][after] || 0) + 1;
}

// Step 3: the guess = the word seen most often after it
function guess(word) {
  const options = next[word];
  let best = null;
  for (const w in options) {
    if (best === null || options[w] > options[best]) best = w;
  }
  return best;
}

// Step 4: write one word at a time
const sentence = ["the"];
for (let i = 0; i < 7; i++) {
  sentence.push(guess(sentence[sentence.length - 1]));
}

console.log(next["the"]);
console.log(next["sat"]);
console.log(sentence.join(" "));

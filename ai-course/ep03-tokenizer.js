// Build a tokenizer from scratch · Learn AI from Zero 2027, Episode 3 · Byte Buddy
// Run it: node tokenizer.js

// Step 1: cut the text into words, then letters
const text = "playing played player singing singer jumping jumped jumper";
let words = [];
for (const word of text.split(" ")) {
  words.push(word.split(""));
}

// Step 2: count every pair of neighbours
function countPairs(words) {
  const counts = {};
  for (const letters of words) {
    for (let i = 0; i < letters.length - 1; i++) {
      const pair = letters[i] + " " + letters[i + 1];
      counts[pair] = (counts[pair] || 0) + 1;
    }
  }
  return counts;
}

// Step 3: find the most common pair
function topPair(counts) {
  let best = null;
  for (const pair in counts) {
    if (best === null || counts[pair] > counts[best]) {
      best = pair;
    }
  }
  return best;
}

// Step 4: glue a pair into one piece
function merge(letters, a, b) {
  const out = [];
  let i = 0;
  while (i < letters.length) {
    if (letters[i] === a && letters[i + 1] === b) {
      out.push(a + b);
      i += 2;
    } else {
      out.push(letters[i]);
      i += 1;
    }
  }
  return out;
}

// Step 5: train: count, pick the top pair, glue. Repeat.
const merges = [];
for (let round = 1; round <= 9; round++) {
  const parts = topPair(countPairs(words)).split(" ");
  merges.push(parts);
  for (let w = 0; w < words.length; w++) {
    words[w] = merge(words[w], parts[0], parts[1]);
  }
  console.log("round " + round + ": " + parts[0] + " + " + parts[1]);
}
for (const w of words) console.log(w.join(" "));

// Step 6: cut up a brand new word
function tokenize(word) {
  let pieces = word.split("");
  for (const m of merges) {
    pieces = merge(pieces, m[0], m[1]);
  }
  return pieces;
}
console.log(tokenize("replaying"));
console.log(tokenize("jumpers"));

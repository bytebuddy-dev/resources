# Learn AI from Zero (2027): the code

The full code from each episode. You don't need it to follow the videos, but if you're curious, run it yourself:

1. Install [Node.js](https://nodejs.org) (any recent version).
2. Download a file below.
3. Run `node <file name>` in a terminal.

| Episode | What it does | Code |
|---|---|---|
| Ep 2 · How AI actually learns | A tiny spam filter that learns from its own mistakes (guess, check, nudge, repeat) | [ep02-learn.js](ep02-learn.js) |
| Ep 3 · How AI reads your words | A tiny tokenizer that finds its own word pieces by gluing the most common letter pairs | [ep03-tokenizer.js](ep03-tokenizer.js) |
| Ep 4 · How ChatGPT writes | A tiny next-word guesser that counts which word comes after which (and gets stuck in a loop) | [ep04-nextword.js](ep04-nextword.js) |
| Ep 5 · Prompts that actually work | The 5-ingredient prompt recipe and a template to copy | [ep05-prompt-recipe.md](ep05-prompt-recipe.md) |
| Ep 6 · How AI understands meaning | Search your notes by meaning, not words, with a small free embedding model. Run `npm install @huggingface/transformers` first | [ep06-search.mjs](ep06-search.mjs) |
| Ep 7 · Make AI read YOUR documents (RAG) | A tiny RAG app: finds the right piece of a handbook by meaning, then a small free chat model answers from it (or says "I don't know"). Runs on a laptop, no API key. Run `npm install @huggingface/transformers` first (first run downloads about 1 GB of models) | [ep07-rag.mjs](ep07-rag.mjs) |
| Ep 8 · AI agents (model + tools + loop) | A tiny agent: a small free model asks for tools (search a handbook, a calculator), your code runs them, and it loops until it answers. Runs on a laptop, no API key. Run `npm install @huggingface/transformers` first (first run downloads about 1.2 GB) | [ep08-agent.mjs](ep08-agent.mjs) |

Try changing the example messages or the training words and run it again.

Videos: [▶ Learn AI from Zero playlist on YouTube](https://www.youtube.com/@bytebuddydev)

// A tiny AI agent (model + tools + loop) · Learn AI from Zero 2027, Episode 8 · Byte Buddy
// Setup: npm install @huggingface/transformers   Run: node agent.mjs (first run downloads about 1.2 GB)

import { pipeline } from "@huggingface/transformers";

// Step 1: a small free chat model (the "brain")
const chat = await pipeline("text-generation", "onnx-community/Qwen3-1.7B-ONNX", { dtype: "q4" });

// Step 2: tools: plain functions the AI is allowed to use
const handbook = {
  vacation: "Full-time staff get 20 paid vacation days per year.",
  hours: "We open at 7am and close at 6pm, Tuesday to Sunday.",
  breaks: "Shifts over 6 hours get a 30-minute break.",
};
const tools = {
  search: (text) => {
    const topic = Object.keys(handbook).find((t) => text.toLowerCase().includes(t));
    return topic ? handbook[topic] : "Nothing found.";
  },
  calculate: (math) => String(Function("return " + math)()),
};

// Step 3: the rules: how the AI asks for a tool (/no_think = answer right away)
const rules = `You can use tools. Reply with ONE line only:
TOOL: search(vacation or hours or breaks)
TOOL: calculate(a math expression)
ANSWER: your final answer
Use search for facts. Use calculate for ANY math, even easy math. Never do math in your head. /no_think`;

// One worked example, so it sees how the loop goes
const example = [
  { role: "user", content: "How long is the break for two long shifts?" },
  { role: "assistant", content: "TOOL: search(breaks)" },
  { role: "user", content: "Result: Shifts over 6 hours get a 30-minute break." },
  { role: "assistant", content: "TOOL: calculate(2 * 30)" },
  { role: "user", content: "Result: 60" },
  { role: "assistant", content: "ANSWER: 60 minutes" },
];

// Step 4: the loop: think, use a tool, look at the result, repeat
async function agent(task) {
  const messages = [{ role: "system", content: rules }, ...example, { role: "user", content: task }];
  console.log("TASK:", task);
  for (let step = 1; step <= 5; step++) {
    const out = await chat(messages, { max_new_tokens: 60, do_sample: false });
    const text = out[0].generated_text.at(-1).content.replace(/<think>[\s\S]*?<\/think>/, "");
    const reply = text.trim().split("\n")[0];
    console.log("AI:", reply);
    const call = reply.match(/TOOL:\s*(\w+)\((.*)\)/);
    if (!call || !tools[call[1]]) return; // no tool call = final answer
    const result = tools[call[1]](call[2]);
    console.log("TOOL RESULT:", result);
    messages.push({ role: "assistant", content: reply });
    messages.push({ role: "user", content: "Result: " + result });
  }
}

await agent("17 full-time bakers each take all their vacation days. How many days is that in total?");
await agent("How many hours is the bakery open in one week?");

// Shows what the extension sends to an AI chat, without a browser: a short made-up transcript goes
// through the extension's own code. Run: npm start
const assert = require("node:assert");
const { DEFAULTS, formatTranscript, buildPrompt, parseSegmentText, parseTime } = require("./extension/shared.js");

// What YouTube's transcript panel shows: a time, a label for screen readers, then the words.
const panel = [
  { chapter: "Why bread rises" },
  "0:00\n0 seconds\nToday we look at why bread rises.",
  "0:08\n8 seconds\nYeast eats the sugar in the flour",
  "0:17\n17 seconds\nand gives off gas, which makes the bubbles.",
  "0:34\n34 seconds\nWarm dough rises faster than cold dough.",
  { chapter: "Common mistakes" },
  "1:05\n1 minute, 5 seconds\nWater that is too hot kills the yeast.",
  "1:21\n1 minute, 21 seconds\nSo test it with your finger first.",
];
const items = panel.map((entry) => {
  if (entry.chapter) return { type: "chapter", title: entry.chapter };
  const { time, text } = parseSegmentText(entry);
  return { type: "line", start: parseTime(time), text };
});
const transcript = formatTranscript(items);
const video = { title: "Why bread rises (made-up example)", channel: "Example Kitchen", url: "https://www.youtube.com/watch?v=EXAMPLE", duration: "1:30" };
const prompt = buildPrompt({ video, transcript, settings: DEFAULTS, promptId: "summary" });

console.log(prompt);
assert.ok(prompt.includes(video.url) && prompt.includes("[1:05] Water that is too hot") && !prompt.includes("8 seconds"));
console.log("\nOK: 6 transcript lines and 2 chapters became 1 prompt with timestamps");

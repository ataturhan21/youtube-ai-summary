# What is proven

Each claim this project makes, with its proof. `npm test` runs [`test/shared.test.js`](https://github.com/ataturhan21/youtube-ai-summary/blob/main/test/shared.test.js) (9 tests). `npm start` prints the prompt on the [demo page](index.md). "Code" means that the file named can be read to check the claim; no test covers it.

| Claim | Proof | State |
| --- | --- | --- |
| The transcript is grouped into paragraphs of about 30 seconds with `[m:ss]` timestamps | `test/shared.test.js`: "formatTranscript merges lines into ~30s paragraphs with one timestamp each"; `npm start` | proven |
| Chapter titles stay as headings | `test/shared.test.js`: "formatTranscript keeps chapters as headings and skips empty lines"; `npm start` | proven |
| The prompt holds the instructions, the video details and the full transcript | `test/shared.test.js`: "buildPrompt includes instructions, video details and the transcript" | proven |
| Your own question, answer language and prompt are used | `test/shared.test.js`: "buildPrompt fills the question, language and custom prompt" | proven |
| A video without a transcript sends its link instead | `test/shared.test.js`: "buildPrompt without a transcript falls back to the link" | proven |
| 6 AI sites are set up: ChatGPT, Claude, Gemini, Grok, DeepSeek and Perplexity | `test/shared.test.js`: "aiForHost finds each site and every AI has an editor selector" | proven |
| It asks only for `storage`, `scripting` and access to YouTube and the 6 AI sites | Code: `extension/manifest.json` | proven |
| No server, no analytics, no tracking, no API key | Code: no file in `extension/` sends a request to another address | proven |

## Not proven yet

| Claim | What is missing | State |
| --- | --- | --- |
| The paste and send step works today on each of the 6 AI sites | A recorded run on each live site. The sites change often, and `test/ai-harness.html` only imitates them | not proven |
| Reading the transcript works on youtube.com today | A recorded run in Chrome on a live video page | not proven |
| Long transcripts are pasted at once | A measured time with a long transcript | not proven |
| The summary of the AI is correct | It depends on the AI you pick; this project only builds the prompt | not proven |

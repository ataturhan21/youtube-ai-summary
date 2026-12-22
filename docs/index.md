# YouTube AI Summary: recorded run

This Chrome extension turns the transcript of a YouTube video into 1 prompt for the AI chat you pick. This is the real output of 1 command, `npm start`. It sends a short made-up transcript through the extension's own code, without a browser.

```text
Summarize this YouTube video.
1. TL;DR: two or three sentences.
2. Key points: bullets, each starting with its [m:ss] timestamp.
3. Takeaways: anything the viewer can act on.
Base everything on the transcript below.
Title: Why bread rises (made-up example)
Channel: Example Kitchen
Length: 1:30
URL: https://www.youtube.com/watch?v=EXAMPLE
Transcript:
"""
## Why bread rises
[0:00] Today we look at why bread rises. Yeast eats the sugar in the flour and gives off gas, which makes the bubbles. Warm dough rises faster than cold dough.
## Common mistakes
[1:05] Water that is too hot kills the yeast. So test it with your finger first.
"""
OK: 6 transcript lines and 2 chapters became 1 prompt with timestamps
```

In Chrome the extension reads the transcript from the video page, opens the AI chat in a new tab and pastes this text.

## Run it yourself

```bash
git clone https://github.com/ataturhan21/youtube-ai-summary.git
cd youtube-ai-summary
npm start
```

It needs [Node.js](https://nodejs.org/) 20 or newer and nothing else. To use the extension in Chrome, follow [Install](https://github.com/ataturhan21/youtube-ai-summary#install).

[What is proven, and what is not](what-is-proven.md) · [Source code](https://github.com/ataturhan21/youtube-ai-summary)

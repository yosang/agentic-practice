---
title: "Why we still need developers"
description: "Why long chats fall apart on real projects, the difference between a quick prototype and production code, and what you should never hand over to AI."
order: 2
duration: "6 min"
kind: "fagstoff"
---

## Going in circles in the chat window

Have you ever tried building an app by opening ChatGPT, Gemini, or another chat tool and dropping the whole spec in one message? You list features, design, database, security, and tech stack, and the model gives you a working app on the first try.

Then you start the app and test it by hand. You spot something you do not like, or a feature you never asked for. You tell the model to remove it, it cleans that part up, and suddenly something else breaks somewhere else in the code. After ten or twenty rounds back and forth, the chat is huge, and the model politely says *"Sorry, I will make sure that never happens again."* Two messages later it makes the exact same mistake all over again.

## Three reasons the chat falls apart

The model is built to respond fast and keep you happy, but working inside one long chat works against it. Even with large context windows, three things happen as soon as a conversation grows long.

1. **Important rules get buried in the middle.** On every new reply, the model has to weigh everything already in the conversation. Once the history fills up with old code blocks, error messages, and fixes, accuracy drops long before the context window is full. The architecture rules you wrote at the start end up in the model's blind spot.
2. **Old mistakes and new fixes sit side by side.** A language model has no fixed state in its head. It reads the entire conversation from the top on every single message. When both the original bug and your fix live in the same thread, the model often drifts back toward the early code patterns and puts back the exact bug it just removed.
3. **Polite promises do not save any rules.** When the model promises a mistake will never happen again, it does not update any rulebook. It just writes the most likely polite reply to a correction.

## From quick prototype to production code

Many students worry about being replaced by AI before they even land their first developer job. The limits above are the exact reason the industry still needs developers.

Anyone can write a long superprompt in an evening and get an impressive prototype to show friends. If you only need a quick demo for yourself, you can put up with twenty rounds in chat to get there. But a prototype like that never survives contact with a real codebase at work. As soon as the code has to grow over six months, meet real security requirements, and be maintained by a team, it breaks on the next change unless solid guardrails were there from the start.

| Quick prototype in chat | Production ready development with AI |
| :--- | :--- |
| Rules are scattered across a long chat history | Fixed rules live on disk inside the project |
| You test everything by hand and hope the model remembers | Scripts, tests, independent review, and CI catch mistakes mechanically |
| The whole app is built in one long, noisy thread | Features are built in short phases with clean context between steps |
| The code gets hard to read and risky to change later | Code maps and clear module boundaries give the team full ownership |

The developer role is not going away, the craft is just moving one layer up. The job is setting up the architecture, boundaries, and checks that keep the model on track from line one, so the code actually holds up over time.

## What you should never hand over to AI

When guardrails work as well as they do in this workshop, it can be tempting to use the setup as a shortcut to get through assignments and exams faster without really learning the code yourself. That is a trap that hits hard the moment you start applying for jobs.

In the talk [7 AI Skills You Actually Need](https://www.youtube.com/watch?v=q90cWKfItQU), Bri Kopecki at IBM points to the line between asking for options and making real technical decisions. If you ask a language model to make a tough trade off, it politely lists pros and cons on both sides and lands safely in the middle because it is trained to please you. The model can help you map out the options, but you still have to close the screen, pick a direction, and own the consequences for architecture, security, and the data model.

Tools and ready made recipes go out of date quickly, while core understanding stays with you. You also cannot catch an agent guessing with a confident tone if you lack the fundamentals underneath. If you hand over the understanding and the decisions just to save time before a deadline, you have basically automated yourself out of the room. Every employer spots right away in a technical interview whether you actually know the craft yourself or just handed in something an agent wrote for you.

The goal of the modules ahead is to put you in the driver's seat of the architecture so you understand every single building block yourself. In the next lesson, we fork the project to your own GitHub account so you have your own workspace ready.

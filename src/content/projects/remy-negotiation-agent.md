---
order: 1
title: "Remy negotiation agent"
metric: "RAG + guardrails"
summary: "A background worker drafts replies to creators. Code checks the price limit and a per-chat lock before anything is sent."
does: "Replies to creators in campaign chats on autopilot, inside the Remy influencer agent."
built: "A background worker picks up each new message, builds context with RAG from the campaign brief, budget, chat history and vector search, and an LLM drafts the reply."
result: "Nothing goes out unchecked: plain code enforces the price limit and a per-chat lock before any reply is sent."
stack: ["Python", "LLM", "RAG", "Vector search", "Redis", "Background workers"]
# url: https://live-link.example   <- live link, shows an "Open live" button
# shots:                            <- screenshots, put the files in src/assets/shots/
#   - src: ../../assets/shots/remy-negotiation-agent-1.png
#     alt: What the screenshot shows
---

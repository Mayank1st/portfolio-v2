---
order: 1
title: "Remy negotiation agent"
metric: "RAG + guardrails"
summary: "A background worker drafts replies to creators. Code checks the price limit and a per-chat lock before anything is sent."
does: "Remy is QuickAds' influencer agent: it searches 340M+ creator profiles, and each campaign keeps one brief, the creators picked, the messages and the videos together. The negotiation agent replies to creators in those chats on autopilot."
built: "A background worker picks up each new message, builds context with RAG from the campaign brief, budget, chat history and vector search, and an LLM drafts the reply."
result: "Nothing goes out unchecked: plain code enforces the campaign's fee range and a per-chat lock. The range is never shown to creators; Remy asks for their rate first, only offers inside it and follows the team's own negotiation rules."
stack: ["Python", "LLM", "RAG", "Vector search", "Redis", "Background workers"]
shots:
  - src: ../../assets/shots/remy-guardrails.jpg
    alt: "Remy campaign settings: fee range per influencer, budget, brief and negotiation instructions"
  - src: ../../assets/shots/remy-campaigns.jpg
    alt: "Remy campaigns with each creator's stage: to contact, messaged, replied, agreed, making video, delivered"
  - src: ../../assets/shots/remy-find.jpg
    alt: "Remy search: describe the creators you need in plain words"
# url: https://live-link.example   <- live link, shows an "Open live" button
---

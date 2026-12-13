---
order: 6
title: "Delayering"
metric: "Vision"
summary: "Splits a flat ad image into editable text and product layers, then lets you edit it by chat."
does: "Makes a flat ad image editable again."
built: "Google Vision finds the text, segmentation models cut out the product, and a chat interface edits the layers."
result: "Text and product become separate, editable layers."
stack: ["Python", "Google Vision", "Segmentation", "LLM"]
shots:
  - src: ../../assets/shots/layer-editor.jpg
    alt: "QuickAds Layer Editor: the ad in preview, with a chat box to edit it by prompt"
# url: https://live-link.example   <- live link, shows an "Open live" button
---

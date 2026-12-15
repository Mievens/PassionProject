---
title: "Technical overview"
updated: 2026-12-14
---

First draft. "Candidate" means I'm still testing it.

## Hardware

### Cyberdeck

- Raspberry Pi 5, the brain of the cyberdeck
- Camera: to do
- AI HAT+ 2 (candidate), only if the Pi alone is too slow for BioCLIP 2

### Watch

- XIAO ESP32-S3 Sense, small, with a camera and Bluetooth
- AS7341 colour sensor, for accurate colours
- Macro lens: to do

## Wiring

To do.

## Software

BioCLIP 2 runs on the cyberdeck and identifies species without internet. The watch takes close-ups of colours, textures and patterns. When it docks into the cyberdeck, it charges and sends its captures. Every find becomes a specimen card in the archive.

## Specimen card

The exact data format is still to do. These are the fields for now:

| Field   | Note                     |
| ------- | ------------------------ |
| photo   | taken with the cyberdeck |
| species | identified by BioCLIP 2  |
| colour  | measured by the watch    |
| texture | close-up from the watch  |
| place   | where I found it         |
| date    | when I found it          |

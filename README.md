# 🇯🇵 JLPT N4 One-Night Cram Handbook & Flashcards

A fast, mobile-first interactive study web app for last-night JLPT N4 preparation.

**Live App:** https://harshdhiman3344.github.io/jlpt-n4-cram/

## Features
- **Toggleable Furigana (`<ruby>`) & Romaji** — Practice reading kanji with or without training wheels.
- **Reliable Japanese Audio (`🔊`)** — Plays crisp Japanese pronunciation (Google TTS MP3 with Web Speech API offline fallback).
- **High-Value Exam Priority Sorting** — Focus on `🔥 Critical` traps and high-yield notice vocabulary first across Flashcards, Grammar, and Kanji & Vocab.
- **273+ Interactive Flashcards** — Filter by deck, mastery status, or critical traps only.
- **Complete N4 Coverage** — Grammar & traps, Keigo pairs, Listening Mondai 1–4, Kanji & Vocab (self-test blur mode), Reading & ★ sentence ordering, and a 10-question Mock Test.
- **14-Item Checklist** — Persists progress in `localStorage`.

## Flashcard Keyboard Shortcuts (Desktop)
| Key | Action |
| --- | --- |
| `Space` | Flip card |
| `S` | Pronounce Japanese |
| `1` | Mark *Still Learning* |
| `2` | Mark *Got It!* |
| `←` / `→` | Previous / Next card |

## Run Locally
```bash
python -m http.server 8444
```
Then open `http://localhost:8444/index.html` (or open `index.html` directly in any browser).

# 日本語 Nihongo — Japanese Learning Website

A beautiful React-based website for learning Japanese from scratch.

## Features

- **Hiragana** — 46 interactive flashcards with flip animation (grid + study mode)
- **Katakana** — Same for the foreign-word script
- **Vocabulary** — 25+ words across 5 categories with flip cards
- **Phrases** — 14 essential conversational phrases
- **Quiz** — 15 multiple choice questions with scoring

## Project Structure

```
nihongo-app/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx          ← Main app + routing
    ├── index.css        ← Global styles & animations
    ├── data/
    │   └── japanese.js  ← All Japanese content (hiragana, katakana, vocab, phrases, quiz)
    ├── components/
    │   ├── Navbar.jsx   ← Navigation bar
    │   └── FlashCard.jsx ← Reusable flip card component
    └── pages/
        ├── HomePage.jsx      ← Landing page with hero
        ├── AlphabetPage.jsx  ← Hiragana + Katakana (reused)
        ├── VocabularyPage.jsx
        ├── PhrasesPage.jsx
        └── QuizPage.jsx
```

## Setup & Run

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Design

- **Font**: Shippori Mincho (headings) + DM Sans (body) + Noto Serif JP (Japanese)
- **Colors**: Washi paper background (#faf7f2), Vermillion red (#c0392b), ink black
- **Aesthetic**: Japanese editorial — clean, minimal, with subtle floating kanji in the hero

## Expanding the Project

To add more content, just edit `src/data/japanese.js`:
- Add more items to `hiragana`, `katakana`, or `vocabulary` arrays
- Add phrases to the `phrases` array
- Add questions to `quizQuestions`

To add a new page, create a component in `src/pages/` and add it to the switch in `App.jsx`.

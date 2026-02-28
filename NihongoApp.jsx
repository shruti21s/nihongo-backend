import { useState, useEffect, useRef } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const hiragana = [
  { char: "あ", romaji: "a" }, { char: "い", romaji: "i" }, { char: "う", romaji: "u" },
  { char: "え", romaji: "e" }, { char: "お", romaji: "o" },
  { char: "か", romaji: "ka" }, { char: "き", romaji: "ki" }, { char: "く", romaji: "ku" },
  { char: "け", romaji: "ke" }, { char: "こ", romaji: "ko" },
  { char: "さ", romaji: "sa" }, { char: "し", romaji: "shi" }, { char: "す", romaji: "su" },
  { char: "せ", romaji: "se" }, { char: "そ", romaji: "so" },
  { char: "た", romaji: "ta" }, { char: "ち", romaji: "chi" }, { char: "つ", romaji: "tsu" },
  { char: "て", romaji: "te" }, { char: "と", romaji: "to" },
  { char: "な", romaji: "na" }, { char: "に", romaji: "ni" }, { char: "ぬ", romaji: "nu" },
  { char: "ね", romaji: "ne" }, { char: "の", romaji: "no" },
  { char: "は", romaji: "ha" }, { char: "ひ", romaji: "hi" }, { char: "ふ", romaji: "fu" },
  { char: "へ", romaji: "he" }, { char: "ほ", romaji: "ho" },
  { char: "ま", romaji: "ma" }, { char: "み", romaji: "mi" }, { char: "む", romaji: "mu" },
  { char: "め", romaji: "me" }, { char: "も", romaji: "mo" },
  { char: "や", romaji: "ya" }, { char: "ゆ", romaji: "yu" }, { char: "よ", romaji: "yo" },
  { char: "ら", romaji: "ra" }, { char: "り", romaji: "ri" }, { char: "る", romaji: "ru" },
  { char: "れ", romaji: "re" }, { char: "ろ", romaji: "ro" },
  { char: "わ", romaji: "wa" }, { char: "を", romaji: "wo" }, { char: "ん", romaji: "n" },
];

const katakana = [
  { char: "ア", romaji: "a" }, { char: "イ", romaji: "i" }, { char: "ウ", romaji: "u" },
  { char: "エ", romaji: "e" }, { char: "オ", romaji: "o" },
  { char: "カ", romaji: "ka" }, { char: "キ", romaji: "ki" }, { char: "ク", romaji: "ku" },
  { char: "ケ", romaji: "ke" }, { char: "コ", romaji: "ko" },
  { char: "サ", romaji: "sa" }, { char: "シ", romaji: "shi" }, { char: "ス", romaji: "su" },
  { char: "セ", romaji: "se" }, { char: "ソ", romaji: "so" },
  { char: "タ", romaji: "ta" }, { char: "チ", romaji: "chi" }, { char: "ツ", romaji: "tsu" },
  { char: "テ", romaji: "te" }, { char: "ト", romaji: "to" },
  { char: "ナ", romaji: "na" }, { char: "ニ", romaji: "ni" }, { char: "ヌ", romaji: "nu" },
  { char: "ネ", romaji: "ne" }, { char: "ノ", romaji: "no" },
  { char: "ハ", romaji: "ha" }, { char: "ヒ", romaji: "hi" }, { char: "フ", romaji: "fu" },
  { char: "ヘ", romaji: "he" }, { char: "ホ", romaji: "ho" },
  { char: "マ", romaji: "ma" }, { char: "ミ", romaji: "mi" }, { char: "ム", romaji: "mu" },
  { char: "メ", romaji: "me" }, { char: "モ", romaji: "mo" },
  { char: "ヤ", romaji: "ya" }, { char: "ユ", romaji: "yu" }, { char: "ヨ", romaji: "yo" },
  { char: "ラ", romaji: "ra" }, { char: "リ", romaji: "ri" }, { char: "ル", romaji: "ru" },
  { char: "レ", romaji: "re" }, { char: "ロ", romaji: "ro" },
  { char: "ワ", romaji: "wa" }, { char: "ヲ", romaji: "wo" }, { char: "ン", romaji: "n" },
];

const vocabulary = [
  { japanese: "こんにちは", romaji: "Konnichiwa", english: "Hello", category: "Greetings" },
  { japanese: "ありがとう", romaji: "Arigatou", english: "Thank you", category: "Greetings" },
  { japanese: "おはよう", romaji: "Ohayou", english: "Good morning", category: "Greetings" },
  { japanese: "さようなら", romaji: "Sayounara", english: "Goodbye", category: "Greetings" },
  { japanese: "すみません", romaji: "Sumimasen", english: "Excuse me / Sorry", category: "Greetings" },
  { japanese: "はい", romaji: "Hai", english: "Yes", category: "Common" },
  { japanese: "いいえ", romaji: "Iie", english: "No", category: "Common" },
  { japanese: "わかりません", romaji: "Wakarimasen", english: "I don't understand", category: "Common" },
  { japanese: "みず", romaji: "Mizu", english: "Water", category: "Food" },
  { japanese: "ごはん", romaji: "Gohan", english: "Rice / Meal", category: "Food" },
  { japanese: "すし", romaji: "Sushi", english: "Sushi", category: "Food" },
  { japanese: "ラーメン", romaji: "Raamen", english: "Ramen", category: "Food" },
  { japanese: "ねこ", romaji: "Neko", english: "Cat", category: "Animals" },
  { japanese: "いぬ", romaji: "Inu", english: "Dog", category: "Animals" },
  { japanese: "さかな", romaji: "Sakana", english: "Fish", category: "Animals" },
  { japanese: "がっこう", romaji: "Gakkou", english: "School", category: "Places" },
  { japanese: "えき", romaji: "Eki", english: "Station", category: "Places" },
  { japanese: "としょかん", romaji: "Toshokan", english: "Library", category: "Places" },
];

const quizQuestions = [
  { question: "What does 'こんにちは' mean?", options: ["Good morning", "Hello", "Goodbye", "Thank you"], answer: 1 },
  { question: "Which hiragana is 'ka'?", options: ["さ", "か", "た", "な"], answer: 1 },
  { question: "What is 'Neko' (ねこ) in English?", options: ["Dog", "Fish", "Cat", "Bird"], answer: 2 },
  { question: "How do you say 'Thank you' in Japanese?", options: ["Sumimasen", "Sayounara", "Arigatou", "Hai"], answer: 2 },
  { question: "Which katakana is 'Su'?", options: ["ス", "サ", "セ", "シ"], answer: 0 },
  { question: "What does 'Gohan' (ごはん) mean?", options: ["Water", "Rice/Meal", "Sushi", "Ramen"], answer: 1 },
  { question: "How do you say 'Yes' in Japanese?", options: ["Iie", "Hai", "Ne", "Mo"], answer: 1 },
  { question: "What does 'えき' mean?", options: ["School", "Library", "Station", "Hospital"], answer: 2 },
  { question: "Which hiragana represents 'shi'?", options: ["す", "せ", "さ", "し"], answer: 3 },
  { question: "'Ohayou' is used to say:", options: ["Good night", "Good afternoon", "Good morning", "Goodbye"], answer: 2 },
];

// ─── STYLES ──────────────────────────────────────────────────────────────────

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@300;400;700&family=Shippori+Mincho:wght@400;700&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --ink: #1a1208;
    --paper: #f5f0e8;
    --cream: #ede8db;
    --red: #c0392b;
    --red-light: #e74c3c;
    --gold: #c8962e;
    --muted: #7a6e5f;
    --border: #d4c9b0;
    --white: #fdfaf4;
  }

  body {
    background: var(--paper);
    color: var(--ink);
    font-family: 'DM Sans', sans-serif;
    min-height: 100vh;
    background-image: 
      radial-gradient(ellipse at top left, rgba(192,57,43,0.05) 0%, transparent 60%),
      radial-gradient(ellipse at bottom right, rgba(200,150,46,0.06) 0%, transparent 60%);
  }

  /* NAV */
  .nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 3rem;
    height: 72px;
    background: var(--ink);
    position: sticky;
    top: 0;
    z-index: 100;
    box-shadow: 0 2px 20px rgba(0,0,0,0.3);
  }
  .nav-logo {
    font-family: 'Shippori Mincho', serif;
    font-size: 1.4rem;
    color: var(--paper);
    letter-spacing: 0.08em;
    display: flex;
    align-items: center;
    gap: 0.6rem;
    cursor: pointer;
  }
  .nav-logo span.kanji {
    color: var(--red);
    font-size: 1.8rem;
  }
  .nav-links {
    display: flex;
    gap: 0.25rem;
  }
  .nav-btn {
    background: none;
    border: none;
    color: rgba(245,240,232,0.6);
    font-family: 'DM Sans', sans-serif;
    font-size: 0.85rem;
    font-weight: 400;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.2s;
  }
  .nav-btn:hover { color: var(--paper); background: rgba(255,255,255,0.08); }
  .nav-btn.active { color: var(--red-light); background: rgba(192,57,43,0.15); }

  /* HERO */
  .hero {
    display: grid;
    grid-template-columns: 1fr 1fr;
    min-height: calc(100vh - 72px);
    max-height: 700px;
  }
  .hero-left {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 5rem 4rem;
    background: var(--ink);
    position: relative;
    overflow: hidden;
  }
  .hero-left::before {
    content: '日本語';
    position: absolute;
    right: -1rem;
    top: 50%;
    transform: translateY(-50%) rotate(90deg);
    font-family: 'Noto Serif JP', serif;
    font-size: 7rem;
    color: rgba(255,255,255,0.04);
    letter-spacing: 0.5rem;
    white-space: nowrap;
  }
  .hero-tag {
    font-size: 0.72rem;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--red-light);
    margin-bottom: 1.5rem;
  }
  .hero-title {
    font-family: 'Shippori Mincho', serif;
    font-size: 4rem;
    line-height: 1.1;
    color: var(--paper);
    font-weight: 700;
    margin-bottom: 0.5rem;
  }
  .hero-title .accent { color: var(--red); }
  .hero-subtitle {
    font-family: 'Noto Serif JP', serif;
    font-size: 1.6rem;
    color: rgba(245,240,232,0.4);
    margin-bottom: 2rem;
    font-weight: 300;
  }
  .hero-desc {
    font-size: 1rem;
    color: rgba(245,240,232,0.6);
    line-height: 1.7;
    max-width: 420px;
    font-weight: 300;
    margin-bottom: 2.5rem;
  }
  .hero-cta {
    display: flex;
    gap: 1rem;
  }
  .btn-primary {
    background: var(--red);
    color: white;
    border: none;
    padding: 0.85rem 2rem;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.9rem;
    font-weight: 500;
    letter-spacing: 0.04em;
    border-radius: 3px;
    cursor: pointer;
    transition: all 0.25s;
  }
  .btn-primary:hover { background: var(--red-light); transform: translateY(-1px); box-shadow: 0 6px 20px rgba(192,57,43,0.4); }
  .btn-secondary {
    background: transparent;
    color: var(--paper);
    border: 1px solid rgba(245,240,232,0.25);
    padding: 0.85rem 2rem;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.9rem;
    font-weight: 300;
    border-radius: 3px;
    cursor: pointer;
    transition: all 0.25s;
  }
  .btn-secondary:hover { border-color: rgba(245,240,232,0.6); background: rgba(255,255,255,0.05); }

  .hero-right {
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--cream);
    position: relative;
    overflow: hidden;
    padding: 3rem;
  }
  .hero-right::before {
    content: '';
    position: absolute;
    inset: 0;
    background: repeating-linear-gradient(
      0deg,
      transparent,
      transparent 39px,
      rgba(212,201,176,0.5) 39px,
      rgba(212,201,176,0.5) 40px
    ), repeating-linear-gradient(
      90deg,
      transparent,
      transparent 39px,
      rgba(212,201,176,0.3) 39px,
      rgba(212,201,176,0.3) 40px
    );
  }
  .hero-chars {
    position: relative;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1rem;
  }
  .hero-char-card {
    background: var(--white);
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: 1rem 0.75rem;
    text-align: center;
    box-shadow: 2px 3px 0 var(--border);
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .hero-char-card:hover { transform: translate(-2px,-2px); box-shadow: 4px 5px 0 var(--border); }
  .hero-char-card .kana { font-family: 'Noto Serif JP', serif; font-size: 2rem; color: var(--ink); display: block; }
  .hero-char-card .rom { font-size: 0.65rem; color: var(--muted); letter-spacing: 0.1em; text-transform: uppercase; margin-top: 0.25rem; }

  /* STATS */
  .stats-bar {
    display: flex;
    justify-content: center;
    gap: 0;
    background: var(--white);
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
  }
  .stat-item {
    padding: 1.5rem 3rem;
    text-align: center;
    border-right: 1px solid var(--border);
  }
  .stat-item:last-child { border-right: none; }
  .stat-num { font-family: 'Shippori Mincho', serif; font-size: 2rem; color: var(--red); font-weight: 700; }
  .stat-label { font-size: 0.75rem; color: var(--muted); letter-spacing: 0.1em; text-transform: uppercase; margin-top: 0.25rem; }

  /* PAGE CONTAINER */
  .page { max-width: 1100px; margin: 0 auto; padding: 3rem 2rem; }
  .page-header { text-align: center; margin-bottom: 3rem; }
  .page-header h2 {
    font-family: 'Shippori Mincho', serif;
    font-size: 2.5rem;
    color: var(--ink);
    margin-bottom: 0.5rem;
  }
  .page-header .jp { font-family: 'Noto Serif JP', serif; font-size: 1rem; color: var(--muted); margin-bottom: 1rem; }
  .page-header p { color: var(--muted); font-weight: 300; font-size: 1rem; line-height: 1.7; max-width: 600px; margin: 0 auto; }
  .section-line {
    width: 40px;
    height: 3px;
    background: var(--red);
    margin: 1rem auto;
  }

  /* FLASHCARD PAGE */
  .flash-controls {
    display: flex;
    justify-content: center;
    gap: 0.5rem;
    margin-bottom: 2.5rem;
  }
  .toggle-btn {
    padding: 0.6rem 1.5rem;
    border: 1px solid var(--border);
    background: var(--white);
    color: var(--ink);
    font-family: 'DM Sans', sans-serif;
    font-size: 0.85rem;
    letter-spacing: 0.05em;
    border-radius: 3px;
    cursor: pointer;
    transition: all 0.2s;
  }
  .toggle-btn.active { background: var(--ink); color: var(--paper); border-color: var(--ink); }

  /* Flashcard study */
  .flashcard-study {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
  }
  .flashcard-progress {
    font-size: 0.85rem;
    color: var(--muted);
    letter-spacing: 0.05em;
  }
  .flashcard-3d {
    perspective: 1000px;
    width: 320px;
    height: 220px;
    cursor: pointer;
  }
  .flashcard-inner {
    position: relative;
    width: 100%;
    height: 100%;
    transform-style: preserve-3d;
    transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  }
  .flashcard-inner.flipped { transform: rotateY(180deg); }
  .flashcard-face {
    position: absolute;
    inset: 0;
    backface-visibility: hidden;
    border-radius: 6px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    box-shadow: 0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.08);
  }
  .flashcard-front {
    background: var(--ink);
    border: 1px solid rgba(255,255,255,0.1);
  }
  .flashcard-front .kana-big {
    font-family: 'Noto Serif JP', serif;
    font-size: 5rem;
    color: var(--paper);
    line-height: 1;
  }
  .flashcard-front .tap-hint {
    font-size: 0.7rem;
    color: rgba(245,240,232,0.3);
    letter-spacing: 0.15em;
    text-transform: uppercase;
    margin-top: 1.5rem;
  }
  .flashcard-back {
    background: var(--white);
    border: 1px solid var(--border);
    transform: rotateY(180deg);
  }
  .flashcard-back .romaji-big {
    font-family: 'Shippori Mincho', serif;
    font-size: 2.5rem;
    color: var(--red);
    font-weight: 700;
  }
  .flashcard-back .kana-small {
    font-family: 'Noto Serif JP', serif;
    font-size: 1.2rem;
    color: var(--muted);
    margin-top: 0.5rem;
  }

  .flashcard-nav {
    display: flex;
    align-items: center;
    gap: 1.5rem;
  }
  .nav-arrow {
    width: 44px;
    height: 44px;
    border: 1px solid var(--border);
    background: var(--white);
    border-radius: 50%;
    cursor: pointer;
    font-size: 1.2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;
    color: var(--ink);
  }
  .nav-arrow:hover { background: var(--ink); color: var(--paper); border-color: var(--ink); }

  /* CHAR GRID */
  .char-grid-title {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.75rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 1rem;
    text-align: center;
  }
  .char-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(72px, 1fr));
    gap: 0.6rem;
    margin-bottom: 2rem;
  }
  .char-card {
    background: var(--white);
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: 0.8rem 0.5rem;
    text-align: center;
    cursor: pointer;
    transition: all 0.2s;
    box-shadow: 1px 2px 0 var(--border);
  }
  .char-card:hover { transform: translate(-1px, -2px); box-shadow: 3px 4px 0 var(--border); background: var(--paper); }
  .char-card .kana { font-family: 'Noto Serif JP', serif; font-size: 1.6rem; color: var(--ink); display: block; }
  .char-card .rom { font-size: 0.6rem; color: var(--muted); letter-spacing: 0.1em; text-transform: uppercase; margin-top: 0.2rem; }

  /* VOCAB */
  .vocab-filters {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
    justify-content: center;
    margin-bottom: 2rem;
  }
  .vocab-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 1rem;
  }
  .vocab-card {
    background: var(--white);
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: 1.4rem;
    transition: all 0.2s;
    position: relative;
    overflow: hidden;
  }
  .vocab-card::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    background: var(--red);
    opacity: 0;
    transition: opacity 0.2s;
  }
  .vocab-card:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(0,0,0,0.08); }
  .vocab-card:hover::before { opacity: 1; }
  .vocab-jp { font-family: 'Noto Serif JP', serif; font-size: 1.8rem; color: var(--ink); display: block; margin-bottom: 0.3rem; }
  .vocab-romaji { font-size: 0.8rem; color: var(--red); letter-spacing: 0.05em; font-weight: 500; }
  .vocab-english { font-size: 1rem; color: var(--ink); margin-top: 0.5rem; font-weight: 400; }
  .vocab-cat {
    font-size: 0.65rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--muted);
    background: var(--cream);
    padding: 0.2rem 0.6rem;
    border-radius: 2px;
    margin-top: 0.75rem;
    display: inline-block;
  }

  /* QUIZ */
  .quiz-container { max-width: 680px; margin: 0 auto; }
  .quiz-question-card {
    background: var(--white);
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 2.5rem;
    box-shadow: 0 4px 20px rgba(0,0,0,0.06);
  }
  .quiz-progress-bar {
    height: 3px;
    background: var(--border);
    border-radius: 2px;
    margin-bottom: 2rem;
    overflow: hidden;
  }
  .quiz-progress-fill {
    height: 100%;
    background: var(--red);
    border-radius: 2px;
    transition: width 0.4s ease;
  }
  .quiz-num {
    font-size: 0.75rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 1.25rem;
  }
  .quiz-q {
    font-family: 'Shippori Mincho', serif;
    font-size: 1.5rem;
    color: var(--ink);
    margin-bottom: 2rem;
    line-height: 1.4;
  }
  .quiz-options {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.75rem;
  }
  .quiz-option {
    padding: 1rem 1.25rem;
    border: 1.5px solid var(--border);
    background: var(--paper);
    border-radius: 4px;
    font-family: 'DM Sans', sans-serif;
    font-size: 1rem;
    color: var(--ink);
    cursor: pointer;
    transition: all 0.2s;
    text-align: left;
    font-weight: 400;
  }
  .quiz-option:hover:not(:disabled) { border-color: var(--ink); background: var(--cream); }
  .quiz-option.correct { border-color: #27ae60; background: #f0faf4; color: #1e7e44; }
  .quiz-option.wrong { border-color: var(--red); background: #fff5f5; color: var(--red); }
  .quiz-option:disabled { cursor: default; }
  .quiz-option.has-kana { font-family: 'Noto Serif JP', serif; font-size: 1.4rem; text-align: center; }

  .quiz-feedback {
    margin-top: 1.5rem;
    padding: 1rem 1.25rem;
    border-radius: 4px;
    font-size: 0.9rem;
    line-height: 1.5;
  }
  .quiz-feedback.correct { background: #f0faf4; border: 1px solid #27ae60; color: #1e7e44; }
  .quiz-feedback.wrong { background: #fff5f5; border: 1px solid var(--red); color: var(--red); }

  .quiz-next {
    margin-top: 1.5rem;
    width: 100%;
    padding: 0.9rem;
    background: var(--ink);
    color: var(--paper);
    border: none;
    border-radius: 4px;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.9rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    cursor: pointer;
    transition: background 0.2s;
  }
  .quiz-next:hover { background: #2d2014; }

  /* RESULT */
  .quiz-result {
    text-align: center;
    padding: 3rem 2rem;
    background: var(--white);
    border: 1px solid var(--border);
    border-radius: 6px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.06);
  }
  .result-score {
    font-family: 'Shippori Mincho', serif;
    font-size: 5rem;
    color: var(--red);
    line-height: 1;
    margin: 1rem 0;
    font-weight: 700;
  }
  .result-jp { font-family: 'Noto Serif JP', serif; font-size: 2rem; color: var(--ink); margin-bottom: 0.5rem; }
  .result-msg { color: var(--muted); font-weight: 300; margin-bottom: 2rem; }

  /* ABOUT */
  .about-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1.5rem;
  }
  .about-card {
    background: var(--white);
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: 2rem;
    transition: all 0.2s;
  }
  .about-card:hover { box-shadow: 0 8px 24px rgba(0,0,0,0.08); transform: translateY(-2px); }
  .about-icon { font-size: 2rem; margin-bottom: 1rem; }
  .about-card h3 { font-family: 'Shippori Mincho', serif; font-size: 1.2rem; margin-bottom: 0.75rem; }
  .about-card p { color: var(--muted); font-size: 0.9rem; line-height: 1.7; font-weight: 300; }

  .about-banner {
    background: var(--ink);
    border-radius: 4px;
    padding: 3rem;
    text-align: center;
    margin-top: 2rem;
    position: relative;
    overflow: hidden;
  }
  .about-banner::before {
    content: '日本';
    position: absolute;
    font-family: 'Noto Serif JP', serif;
    font-size: 12rem;
    color: rgba(255,255,255,0.03);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    white-space: nowrap;
    pointer-events: none;
  }
  .about-banner h2 {
    font-family: 'Shippori Mincho', serif;
    font-size: 2rem;
    color: var(--paper);
    position: relative;
  }
  .about-banner p {
    color: rgba(245,240,232,0.5);
    margin-top: 0.75rem;
    font-weight: 300;
    position: relative;
  }

  /* ANIME */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-in { animation: fadeUp 0.4s ease both; }
  .animate-in-1 { animation-delay: 0.1s; }
  .animate-in-2 { animation-delay: 0.2s; }
  .animate-in-3 { animation-delay: 0.3s; }

  /* AI TUTOR PAGE */
  .ai-tutor-layout {
    display: grid;
    grid-template-columns: 260px 1fr;
    gap: 1.5rem;
    max-width: 1100px;
    margin: 0 auto;
    padding: 2.5rem 2rem;
    align-items: start;
  }
  .ai-sidebar {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    position: sticky;
    top: 90px;
  }
  .ai-sidebar-title {
    font-size: 0.65rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--muted);
    padding: 0 0.5rem;
    margin-bottom: 0.25rem;
  }
  .ai-tab {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.85rem 1rem;
    border: 1px solid var(--border);
    background: var(--white);
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.2s;
    text-align: left;
    font-family: 'DM Sans', sans-serif;
    color: var(--ink);
  }
  .ai-tab:hover { border-color: var(--ink); }
  .ai-tab.active { background: var(--ink); color: var(--paper); border-color: var(--ink); }
  .ai-tab .tab-icon { font-size: 1.1rem; }
  .ai-tab .tab-label { font-size: 0.85rem; font-weight: 400; }
  .ai-tab .tab-sub { font-size: 0.7rem; opacity: 0.5; display: block; margin-top: 0.1rem; }

  .ai-panel {
    background: var(--white);
    border: 1px solid var(--border);
    border-radius: 6px;
    overflow: hidden;
    box-shadow: 0 4px 20px rgba(0,0,0,0.05);
    min-height: 560px;
    display: flex;
    flex-direction: column;
  }
  .ai-panel-header {
    padding: 1.25rem 1.5rem;
    border-bottom: 1px solid var(--border);
    background: var(--paper);
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }
  .ai-panel-header .icon { font-size: 1.3rem; }
  .ai-panel-header h3 { font-family: 'Shippori Mincho', serif; font-size: 1.1rem; }
  .ai-panel-header p { font-size: 0.78rem; color: var(--muted); margin-top: 0.1rem; }
  .ai-badge {
    margin-left: auto;
    font-size: 0.6rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    background: rgba(192,57,43,0.1);
    color: var(--red);
    padding: 0.3rem 0.7rem;
    border-radius: 2px;
    font-weight: 500;
  }

  /* CHAT */
  .chat-messages {
    flex: 1;
    overflow-y: auto;
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    min-height: 350px;
    max-height: 420px;
  }
  .chat-bubble {
    display: flex;
    gap: 0.75rem;
    max-width: 85%;
    animation: fadeUp 0.3s ease both;
  }
  .chat-bubble.user { align-self: flex-end; flex-direction: row-reverse; }
  .chat-avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.9rem;
    flex-shrink: 0;
    margin-top: 2px;
  }
  .chat-avatar.ai { background: var(--ink); color: var(--paper); font-family: 'Noto Serif JP', serif; font-size: 0.75rem; }
  .chat-avatar.user { background: var(--red); color: white; font-size: 0.75rem; }
  .chat-text {
    padding: 0.75rem 1rem;
    border-radius: 4px;
    font-size: 0.88rem;
    line-height: 1.65;
    white-space: pre-wrap;
  }
  .chat-bubble.ai .chat-text { background: var(--cream); border: 1px solid var(--border); color: var(--ink); }
  .chat-bubble.user .chat-text { background: var(--ink); color: var(--paper); }
  .chat-typing { display: flex; gap: 4px; align-items: center; padding: 0.75rem 1rem; background: var(--cream); border: 1px solid var(--border); border-radius: 4px; }
  .chat-typing span { width: 6px; height: 6px; background: var(--muted); border-radius: 50%; animation: bounce 1.2s infinite; }
  .chat-typing span:nth-child(2) { animation-delay: 0.2s; }
  .chat-typing span:nth-child(3) { animation-delay: 0.4s; }
  @keyframes bounce { 0%,60%,100% { transform: translateY(0); } 30% { transform: translateY(-6px); } }

  .chat-suggestions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    padding: 0 1.5rem 1rem;
  }
  .suggestion-chip {
    padding: 0.35rem 0.85rem;
    border: 1px solid var(--border);
    background: var(--paper);
    border-radius: 20px;
    font-size: 0.75rem;
    color: var(--muted);
    cursor: pointer;
    transition: all 0.2s;
    font-family: 'DM Sans', sans-serif;
  }
  .suggestion-chip:hover { border-color: var(--red); color: var(--red); }

  .chat-input-area {
    border-top: 1px solid var(--border);
    padding: 1rem 1.5rem;
    display: flex;
    gap: 0.75rem;
    align-items: flex-end;
  }
  .chat-input {
    flex: 1;
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: 0.7rem 1rem;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.88rem;
    background: var(--paper);
    color: var(--ink);
    resize: none;
    outline: none;
    transition: border-color 0.2s;
    min-height: 42px;
    max-height: 100px;
  }
  .chat-input:focus { border-color: var(--ink); }
  .chat-send {
    width: 42px;
    height: 42px;
    background: var(--ink);
    color: var(--paper);
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.2s;
    flex-shrink: 0;
  }
  .chat-send:hover { background: var(--red); }
  .chat-send:disabled { opacity: 0.4; cursor: not-allowed; }

  /* TRANSLATOR */
  .translator-body {
    padding: 1.5rem;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  .translator-row {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    gap: 1rem;
    align-items: start;
  }
  .trans-box label {
    display: block;
    font-size: 0.7rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 0.5rem;
  }
  .trans-textarea {
    width: 100%;
    height: 130px;
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: 0.85rem 1rem;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.9rem;
    background: var(--paper);
    color: var(--ink);
    resize: none;
    outline: none;
    transition: border-color 0.2s;
    line-height: 1.6;
  }
  .trans-textarea.jp { font-family: 'Noto Serif JP', serif; font-size: 1.1rem; }
  .trans-textarea:focus { border-color: var(--ink); }
  .trans-arrow {
    display: flex;
    align-items: center;
    justify-content: center;
    padding-top: 1.5rem;
    font-size: 1.2rem;
    color: var(--muted);
  }
  .trans-btn {
    width: 100%;
    padding: 0.85rem;
    background: var(--red);
    color: white;
    border: none;
    border-radius: 4px;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.85rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.2s;
  }
  .trans-btn:hover:not(:disabled) { background: var(--red-light); }
  .trans-btn:disabled { opacity: 0.5; cursor: not-allowed; }
  .trans-direction {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 0.5rem;
  }

  /* PRONUNCIATION */
  .pronunciation-body {
    padding: 1.5rem;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  .pronun-input-row {
    display: flex;
    gap: 0.75rem;
  }
  .pronun-input {
    flex: 1;
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: 0.75rem 1rem;
    font-family: 'Noto Serif JP', serif;
    font-size: 1.1rem;
    background: var(--paper);
    color: var(--ink);
    outline: none;
    transition: border-color 0.2s;
  }
  .pronun-input:focus { border-color: var(--ink); }
  .pronun-result {
    background: var(--cream);
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: 1.25rem 1.5rem;
    flex: 1;
    min-height: 200px;
    font-size: 0.9rem;
    line-height: 1.8;
    color: var(--ink);
    white-space: pre-wrap;
  }
  .pronun-result .loading { color: var(--muted); font-style: italic; }
  .pronun-quick {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  .pronun-quick-label {
    font-size: 0.7rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--muted);
    width: 100%;
    margin-bottom: 0.25rem;
  }

  /* RESPONSIVE */
  @media (max-width: 768px) {
    .ai-tutor-layout { grid-template-columns: 1fr; }
    .ai-sidebar { position: static; flex-direction: row; flex-wrap: wrap; }
    .translator-row { grid-template-columns: 1fr; }
    .trans-arrow { transform: rotate(90deg); padding-top: 0; }
  }

  /* RESPONSIVE (existing) */
  @media (max-width: 768px) {
    .hero { grid-template-columns: 1fr; max-height: none; }
    .hero-right { display: none; }
    .hero-left { padding: 3rem 2rem; }
    .hero-title { font-size: 2.8rem; }
    .nav { padding: 0 1rem; }
    .nav-btn span { display: none; }
    .stats-bar { flex-wrap: wrap; }
    .stat-item { flex: 1; min-width: 120px; border-right: none; border-bottom: 1px solid var(--border); }
    .quiz-options { grid-template-columns: 1fr; }
  }
`;

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

const FlashcardPage = () => {
  const [mode, setMode] = useState("hiragana"); // hiragana | katakana
  const [view, setView] = useState("study"); // study | grid
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const data = mode === "hiragana" ? hiragana : katakana;
  const current = data[index];

  const next = () => { setIndex(i => (i + 1) % data.length); setFlipped(false); };
  const prev = () => { setIndex(i => (i - 1 + data.length) % data.length); setFlipped(false); };

  return (
    <div className="page animate-in">
      <div className="page-header animate-in animate-in-1">
        <div className="jp">{mode === "hiragana" ? "ひらがな" : "カタカナ"}</div>
        <h2>{mode === "hiragana" ? "Hiragana" : "Katakana"}</h2>
        <div className="section-line" />
        <p>Click each card to reveal its romanization. Master these characters to unlock reading Japanese.</p>
      </div>

      <div className="flash-controls animate-in animate-in-2">
        <button className={`toggle-btn ${mode === "hiragana" ? "active" : ""}`} onClick={() => { setMode("hiragana"); setIndex(0); setFlipped(false); }}>Hiragana</button>
        <button className={`toggle-btn ${mode === "katakana" ? "active" : ""}`} onClick={() => { setMode("katakana"); setIndex(0); setFlipped(false); }}>Katakana</button>
        <div style={{ width: 1, background: "var(--border)", margin: "0 0.5rem" }} />
        <button className={`toggle-btn ${view === "study" ? "active" : ""}`} onClick={() => setView("study")}>Study</button>
        <button className={`toggle-btn ${view === "grid" ? "active" : ""}`} onClick={() => setView("grid")}>Grid View</button>
      </div>

      {view === "study" ? (
        <div className="flashcard-study animate-in animate-in-3">
          <div className="flashcard-progress">{index + 1} / {data.length}</div>
          <div className="flashcard-3d" onClick={() => setFlipped(f => !f)}>
            <div className={`flashcard-inner ${flipped ? "flipped" : ""}`}>
              <div className="flashcard-face flashcard-front">
                <span className="kana-big">{current.char}</span>
                <span className="tap-hint">Tap to reveal</span>
              </div>
              <div className="flashcard-face flashcard-back">
                <span className="romaji-big">{current.romaji}</span>
                <span className="kana-small">{current.char}</span>
              </div>
            </div>
          </div>
          <div className="flashcard-nav">
            <button className="nav-arrow" onClick={prev}>←</button>
            <span style={{ fontSize: "0.8rem", color: "var(--muted)", letterSpacing: "0.1em" }}>Navigate</span>
            <button className="nav-arrow" onClick={next}>→</button>
          </div>
        </div>
      ) : (
        <div className="animate-in animate-in-3">
          <div className="char-grid">
            {data.map((c, i) => (
              <div key={i} className="char-card" onClick={() => { setIndex(i); setView("study"); setFlipped(false); }}>
                <span className="kana">{c.char}</span>
                <span className="rom">{c.romaji}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const VocabPage = () => {
  const categories = ["All", ...new Set(vocabulary.map(v => v.category))];
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? vocabulary : vocabulary.filter(v => v.category === active);

  return (
    <div className="page animate-in">
      <div className="page-header animate-in animate-in-1">
        <div className="jp">たんご</div>
        <h2>Vocabulary</h2>
        <div className="section-line" />
        <p>Essential Japanese words to get you started in everyday conversations.</p>
      </div>
      <div className="vocab-filters animate-in animate-in-2">
        {categories.map(cat => (
          <button key={cat} className={`toggle-btn ${active === cat ? "active" : ""}`} onClick={() => setActive(cat)}>{cat}</button>
        ))}
      </div>
      <div className="vocab-grid animate-in animate-in-3">
        {filtered.map((v, i) => (
          <div key={i} className="vocab-card">
            <span className="vocab-jp">{v.japanese}</span>
            <div className="vocab-romaji">{v.romaji}</div>
            <div className="vocab-english">{v.english}</div>
            <span className="vocab-cat">{v.category}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const QuizPage = () => {
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = quizQuestions[qIndex];
  const hasKana = (str) => /[\u3000-\u9fff]/.test(str);

  const select = (i) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === q.answer) setScore(s => s + 1);
  };

  const next = () => {
    if (qIndex + 1 >= quizQuestions.length) { setDone(true); return; }
    setQIndex(i => i + 1);
    setSelected(null);
  };

  const restart = () => { setQIndex(0); setSelected(null); setScore(0); setDone(false); };

  const pct = Math.round((score / quizQuestions.length) * 100);
  const getMessage = () => {
    if (pct >= 90) return "Incredible! You're a natural.";
    if (pct >= 70) return "Great work! Keep practicing.";
    if (pct >= 50) return "Good start! Review and try again.";
    return "Keep studying — you'll get there!";
  };

  if (done) return (
    <div className="page animate-in">
      <div className="quiz-container">
        <div className="quiz-result">
          <div className="result-jp">お疲れ様！</div>
          <div style={{ fontSize: "0.8rem", color: "var(--muted)", letterSpacing: "0.1em" }}>Otsukaresama — Good work!</div>
          <div className="result-score">{score}/{quizQuestions.length}</div>
          <div className="result-msg">{pct}% correct · {getMessage()}</div>
          <button className="btn-primary" onClick={restart}>Try Again</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="page animate-in">
      <div className="page-header animate-in animate-in-1">
        <div className="jp">しけん</div>
        <h2>Quiz</h2>
        <div className="section-line" />
        <p>Test your knowledge of hiragana, katakana, and vocabulary.</p>
      </div>
      <div className="quiz-container animate-in animate-in-2">
        <div className="quiz-question-card">
          <div className="quiz-progress-bar">
            <div className="quiz-progress-fill" style={{ width: `${((qIndex) / quizQuestions.length) * 100}%` }} />
          </div>
          <div className="quiz-num">Question {qIndex + 1} of {quizQuestions.length} · Score: {score}</div>
          <div className="quiz-q">{q.question}</div>
          <div className="quiz-options">
            {q.options.map((opt, i) => (
              <button
                key={i}
                className={`quiz-option ${hasKana(opt) ? "has-kana" : ""} ${selected !== null ? (i === q.answer ? "correct" : selected === i ? "wrong" : "") : ""}`}
                onClick={() => select(i)}
                disabled={selected !== null}
              >
                {opt}
              </button>
            ))}
          </div>
          {selected !== null && (
            <div className={`quiz-feedback ${selected === q.answer ? "correct" : "wrong"}`}>
              {selected === q.answer ? "✓ Correct!" : `✗ The correct answer is: "${q.options[q.answer]}"`}
            </div>
          )}
          {selected !== null && (
            <button className="quiz-next" onClick={next}>
              {qIndex + 1 >= quizQuestions.length ? "See Results" : "Next Question →"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const AboutPage = () => (
  <div className="page animate-in">
    <div className="page-header animate-in animate-in-1">
      <div className="jp">にほんについて</div>
      <h2>About Japan</h2>
      <div className="section-line" />
      <p>Discover the land of the rising sun — its culture, history, and what makes it uniquely Japan.</p>
    </div>
    <div className="about-grid animate-in animate-in-2">
      {[
        { icon: "🗾", title: "Geography", text: "Japan is an archipelago of 6,852 islands in East Asia. Mount Fuji, standing at 3,776m, is its highest peak and a national symbol. The country spans from subtropical Okinawa to snowy Hokkaido." },
        { icon: "⛩️", title: "Culture & Religion", text: "Japanese culture is shaped by Shinto and Buddhism. Shrines and temples dot the landscape. Traditions like the tea ceremony (茶道), flower arranging (花道), and kabuki theatre reflect a deep aesthetic sensibility." },
        { icon: "🍱", title: "Cuisine", text: "Japanese cuisine (washoku) was declared a UNESCO intangible heritage. From sushi and ramen to tempura and wagashi sweets, food culture is central to Japanese identity and daily life." },
        { icon: "🌸", title: "Seasons & Festivals", text: "Japan's four distinct seasons inspire celebration. Cherry blossom (sakura) season draws millions. Festivals like Obon, Gion Matsuri, and Tanabata fill the calendar with color and tradition." },
        { icon: "🏙️", title: "Cities", text: "Tokyo is the world's most populous metropolitan area. Kyoto preserves ancient imperial culture, while Osaka is famous for its food and humor. Each city has a distinct personality." },
        { icon: "📝", title: "Writing Systems", text: "Japanese uses three scripts: Hiragana and Katakana (phonetic syllabaries) plus Kanji (Chinese-derived characters). Together they form one of the world's most complex written languages." },
      ].map((card, i) => (
        <div key={i} className="about-card">
          <div className="about-icon">{card.icon}</div>
          <h3>{card.title}</h3>
          <p>{card.text}</p>
        </div>
      ))}
    </div>
    <div className="about-banner animate-in animate-in-3">
      <h2>いらっしゃいませ — Welcome to Japan</h2>
      <p>Start your journey into Japanese language and culture today. Every character you learn opens a new door.</p>
    </div>
  </div>
);

const HomePage = ({ navigate }) => (
  <div>
    <div className="hero">
      <div className="hero-left">
        <div className="hero-tag">日本語学習 · Japanese Language Learning</div>
        <h1 className="hero-title">Learn <span className="accent">日本語</span><br />Nihongo</h1>
        <p className="hero-subtitle">日本語</p>
        <p className="hero-desc">
          Master hiragana, katakana, and essential vocabulary through beautiful, focused study tools. Explore Japan's rich culture along the way.
        </p>
        <div className="hero-cta">
          <button className="btn-primary" onClick={() => navigate("flashcards")}>Start Learning</button>
          <button className="btn-secondary" onClick={() => navigate("ai")}>✨ AI Tutor</button>
        </div>
      </div>
      <div className="hero-right">
        <div className="hero-chars">
          {[...hiragana.slice(0, 8)].map((c, i) => (
            <div key={i} className="hero-char-card" style={{ animationDelay: `${i * 0.05}s` }}>
              <span className="kana">{c.char}</span>
              <span className="rom">{c.romaji}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
    <div className="stats-bar">
      {[
        { num: "46", label: "Hiragana" },
        { num: "46", label: "Katakana" },
        { num: "18+", label: "Vocab Words" },
        { num: "10", label: "Quiz Questions" },
        { num: "AI", label: "Powered Tutor" },
      ].map((s, i) => (
        <div key={i} className="stat-item">
          <div className="stat-num">{s.num}</div>
          <div className="stat-label">{s.label}</div>
        </div>
      ))}
    </div>
  </div>
);

// ─── AI HELPERS ──────────────────────────────────────────────────────────────

const callClaude = async (systemPrompt, userMessage) => {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: systemPrompt,
      messages: [{ role: "user", content: userMessage }],
    }),
  });
  const data = await response.json();
  return data.content?.[0]?.text || "Sorry, I couldn't get a response.";
};

const callClaudeChat = async (systemPrompt, messages) => {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: systemPrompt,
      messages,
    }),
  });
  const data = await response.json();
  return data.content?.[0]?.text || "Sorry, I couldn't get a response.";
};

// ─── AI CHAT ─────────────────────────────────────────────────────────────────

const CHAT_SYSTEM = `You are Sensei, a friendly and knowledgeable Japanese language tutor. 
You help learners understand Japanese — hiragana, katakana, kanji, grammar, vocabulary, pronunciation, and culture. 
Keep answers concise, warm, and encouraging. Use Japanese characters with romaji and English explanations where helpful. 
When teaching vocabulary or phrases, format them clearly. Use encouraging phrases like がんばって (Ganbatte - Do your best!).`;

const AiChat = () => {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "こんにちは！I'm Sensei, your AI Japanese tutor 🎌\n\nAsk me anything — grammar, vocabulary, pronunciation, culture, or just practice conversation. がんばって！" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  const suggestions = ["How do I say 'Where is the station?'", "Explain は vs が", "What is the difference between hiragana and katakana?", "Teach me numbers 1-10"];

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);

  const send = async (text) => {
    const userText = text || input.trim();
    if (!userText || loading) return;
    setInput("");
    const newMessages = [...messages, { role: "user", text: userText }];
    setMessages(newMessages);
    setLoading(true);
    try {
      const apiMessages = newMessages.map(m => ({ role: m.role === "assistant" ? "assistant" : "user", content: m.text }));
      const reply = await callClaudeChat(CHAT_SYSTEM, apiMessages);
      setMessages(prev => [...prev, { role: "assistant", text: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", text: "Sumimasen! Something went wrong. Please try again." }]);
    }
    setLoading(false);
  };

  return (
    <>
      <div className="chat-messages">
        {messages.map((m, i) => (
          <div key={i} className={`chat-bubble ${m.role === "assistant" ? "ai" : "user"}`}>
            <div className={`chat-avatar ${m.role === "assistant" ? "ai" : "user"}`}>
              {m.role === "assistant" ? "先" : "あ"}
            </div>
            <div className="chat-text">{m.text}</div>
          </div>
        ))}
        {loading && (
          <div className="chat-bubble ai">
            <div className="chat-avatar ai">先</div>
            <div className="chat-typing"><span/><span/><span/></div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
      {messages.length <= 2 && (
        <div className="chat-suggestions">
          {suggestions.map((s, i) => (
            <button key={i} className="suggestion-chip" onClick={() => send(s)}>{s}</button>
          ))}
        </div>
      )}
      <div className="chat-input-area">
        <textarea
          className="chat-input"
          placeholder="Ask Sensei anything about Japanese..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
          rows={1}
        />
        <button className="chat-send" onClick={() => send()} disabled={loading || !input.trim()}>→</button>
      </div>
    </>
  );
};

// ─── AI TRANSLATOR ────────────────────────────────────────────────────────────

const AiTranslator = () => {
  const [direction, setDirection] = useState("enToJp"); // enToJp | jpToEn
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const translate = async () => {
    if (!input.trim() || loading) return;
    setLoading(true);
    setOutput("");
    const isEnToJp = direction === "enToJp";
    const systemPrompt = isEnToJp
      ? `You are a Japanese translator. Translate the English text the user gives you into Japanese. 
         Always provide: 1) Japanese characters (kanji/hiragana/katakana as appropriate) 2) Romaji (romanization) 3) A brief note on usage if helpful.
         Format: 
         Japanese: [translation]
         Romaji: [romaji]
         Note: [brief usage note]`
      : `You are a Japanese translator. Translate the Japanese text the user gives you into English.
         Always provide: 1) English translation 2) Romaji of the original 3) Breakdown of key words/grammar if helpful.
         Format:
         English: [translation]
         Romaji: [romaji of original]
         Breakdown: [key words explained]`;
    try {
      const result = await callClaude(systemPrompt, input);
      setOutput(result);
    } catch {
      setOutput("Translation failed. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div className="translator-body">
      <div className="trans-direction">
        <button className={`toggle-btn ${direction === "enToJp" ? "active" : ""}`} onClick={() => { setDirection("enToJp"); setInput(""); setOutput(""); }}>English → Japanese</button>
        <button className={`toggle-btn ${direction === "jpToEn" ? "active" : ""}`} onClick={() => { setDirection("jpToEn"); setInput(""); setOutput(""); }}>Japanese → English</button>
      </div>
      <div className="translator-row">
        <div className="trans-box">
          <label>{direction === "enToJp" ? "English" : "Japanese"}</label>
          <textarea
            className={`trans-textarea ${direction === "jpToEn" ? "jp" : ""}`}
            placeholder={direction === "enToJp" ? "Type English text to translate..." : "日本語を入力してください..."}
            value={input}
            onChange={e => setInput(e.target.value)}
          />
        </div>
        <div className="trans-arrow">→</div>
        <div className="trans-box">
          <label>{direction === "enToJp" ? "Japanese" : "English"}</label>
          <textarea
            className={`trans-textarea ${direction === "enToJp" ? "jp" : ""}`}
            placeholder={loading ? "Translating..." : "Translation will appear here..."}
            value={output}
            readOnly
          />
        </div>
      </div>
      <button className="trans-btn" onClick={translate} disabled={loading || !input.trim()}>
        {loading ? "Translating..." : "Translate →"}
      </button>
    </div>
  );
};

// ─── AI PRONUNCIATION ─────────────────────────────────────────────────────────

const AiPronunciation = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const quickWords = ["ありがとう", "こんにちは", "さようなら", "すみません", "おはようございます", "よろしく"];

  const analyze = async (word) => {
    const text = word || input.trim();
    if (!text || loading) return;
    if (!word) setInput(text);
    setLoading(true);
    setResult("");
    const systemPrompt = `You are a Japanese pronunciation expert. When given a Japanese word or phrase, explain:
1. How to pronounce it clearly, broken into syllables
2. Romaji (romanization)
3. Pitch accent if relevant  
4. Common mistakes English speakers make
5. A memory tip to remember the pronunciation
Keep it friendly, practical, and clear. Use this format:
Word: [word]
Romaji: [romaji]
Syllables: [syl-la-ble breakdown]
How to say it: [clear plain English explanation]
Watch out: [common mistake]
Memory tip: [helpful tip]`;
    try {
      const res = await callClaude(systemPrompt, text);
      setResult(res);
    } catch {
      setResult("Sorry, couldn't analyze pronunciation. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div className="pronunciation-body">
      <div className="pronun-input-row">
        <input
          className="pronun-input"
          placeholder="Enter Japanese word or phrase..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && analyze()}
        />
        <button className="trans-btn" style={{ width: "auto", padding: "0.75rem 1.5rem" }} onClick={() => analyze()} disabled={loading || !input.trim()}>
          {loading ? "..." : "Analyze"}
        </button>
      </div>
      <div className="pronun-quick">
        <span className="pronun-quick-label">Quick Examples</span>
        {quickWords.map((w, i) => (
          <button key={i} className="suggestion-chip" onClick={() => { setInput(w); analyze(w); }}>{w}</button>
        ))}
      </div>
      <div className="pronun-result">
        {loading ? <span className="loading">Analyzing pronunciation...</span> : result || "Enter a Japanese word above to get a detailed pronunciation guide."}
      </div>
    </div>
  );
};

// ─── AI TUTOR PAGE ────────────────────────────────────────────────────────────

const AiTutorPage = () => {
  const [activeTab, setActiveTab] = useState("chat");

  const tabs = [
    { id: "chat", icon: "🤖", label: "AI Tutor Chat", sub: "Ask anything" },
    { id: "translate", icon: "🔄", label: "Translator", sub: "EN ↔ JP" },
    { id: "pronunciation", icon: "🗣️", label: "Pronunciation", sub: "How to say it" },
  ];

  const panelConfig = {
    chat: { icon: "🤖", title: "Sensei — AI Japanese Tutor", desc: "Ask questions about Japanese language, grammar, culture, and more" },
    translate: { icon: "🔄", title: "AI Translator", desc: "Translate between English and Japanese with explanations" },
    pronunciation: { icon: "🗣️", title: "Pronunciation Guide", desc: "Get a detailed breakdown of how to pronounce Japanese words" },
  };

  return (
    <div className="ai-tutor-layout animate-in">
      <div className="ai-sidebar">
        <div className="ai-sidebar-title">AI Features</div>
        {tabs.map(t => (
          <button key={t.id} className={`ai-tab ${activeTab === t.id ? "active" : ""}`} onClick={() => setActiveTab(t.id)}>
            <span className="tab-icon">{t.icon}</span>
            <div>
              <div className="tab-label">{t.label}</div>
              <span className="tab-sub">{t.sub}</span>
            </div>
          </button>
        ))}
        <div style={{ marginTop: "1rem", padding: "1rem", background: "var(--cream)", border: "1px solid var(--border)", borderRadius: 4, fontSize: "0.75rem", color: "var(--muted)", lineHeight: 1.6 }}>
          <strong style={{ color: "var(--ink)", display: "block", marginBottom: "0.3rem" }}>✨ AI-Powered</strong>
          All features use Claude AI to give you real, accurate Japanese guidance.
        </div>
      </div>

      <div className="ai-panel">
        <div className="ai-panel-header">
          <span className="icon">{panelConfig[activeTab].icon}</span>
          <div>
            <h3>{panelConfig[activeTab].title}</h3>
            <p>{panelConfig[activeTab].desc}</p>
          </div>
          <span className="ai-badge">AI Powered</span>
        </div>
        {activeTab === "chat" && <AiChat />}
        {activeTab === "translate" && <AiTranslator />}
        {activeTab === "pronunciation" && <AiPronunciation />}
      </div>
    </div>
  );
};

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState("home");

  const navItems = [
    { id: "home", label: "Home" },
    { id: "flashcards", label: "Hiragana / Katakana" },
    { id: "vocab", label: "Vocabulary" },
    { id: "quiz", label: "Quiz" },
    { id: "ai", label: "✨ AI Tutor" },
    { id: "about", label: "About Japan" },
  ];

  return (
    <>
      <style>{styles}</style>
      <nav className="nav">
        <div className="nav-logo" onClick={() => setPage("home")}>
          <span className="kanji">日</span>
          Nihongo
        </div>
        <div className="nav-links">
          {navItems.map(n => (
            <button key={n.id} className={`nav-btn ${page === n.id ? "active" : ""}`} onClick={() => setPage(n.id)}>
              {n.label}
            </button>
          ))}
        </div>
      </nav>

      {page === "home" && <HomePage navigate={setPage} />}
      {page === "flashcards" && <FlashcardPage />}
      {page === "vocab" && <VocabPage />}
      {page === "quiz" && <QuizPage />}
      {page === "ai" && <AiTutorPage />}
      {page === "about" && <AboutPage />}
    </>
  );
}

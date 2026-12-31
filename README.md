# 🥗 ECU Applied Nutrition — Interactive Study Site

Hi, I'm **Mohamed**, a nursing student at the **Faculty of Nursing, Egyptian Chinese
University (ECU)**. A few days before our Applied Nutrition exam, I noticed my classmates
were drowning in lecture slides with very little time left — so I built this site to help
us revise smarter, not longer.

It brings the whole course together in one place: every lecture as a clear mind map with
Arabic explanations, questions you can solve with instant feedback, the doctor's revision
session turned into interactive practice, and a final exam to test yourself before the
real thing. No accounts, no downloads — just open the link and start studying.

**▶️ Try it live:** https://h7am0.github.io/Applied-Nutrition/

**📢 Community:** revision PDFs and updates are shared on the ECU Nursing Telegram channel —
[https://t.me/ecu_nursing](https://t.me/ecu_nursing)

> Built with my own study structure and review, using AI tools as an assistant for code
> and content organization. Every question and explanation was checked against the
> course lectures and the doctor's revision session.

---

## ✨ Features

- **11 lectures** — Carbohydrates, Fats, Proteins, Vitamins & Minerals, Diabetes Mellitus,
  Atherosclerosis, Hypertension, Peptic Ulcer & Gallbladder Disease, Anemia, Liver Disease,
  and Obesity.
- **Bilingual mind maps** — every lecture reorganized as a structured mind map in English,
  with a clear Arabic translation under each point, so the concept sticks in both languages.
- **Common confusion points** — comparison tables for the concepts students mix up most,
  with Arabic under every row.
- **Interactive questions per lecture** — 20 MCQ + a 5-pair matching table + 5 fill-in-the-blank,
  with instant ✅/❌ feedback, the correct answer, and why it is correct.
  (220 MCQ, 55 matching pairs, and 55 fill-in-the-blank across the course.)
- **Doctor's Revision (مراجعة الدكتور)** — 115 questions from the doctor's revision session,
  solved interactively in the site with Arabic explanations. The 18 questions the doctor
  emphasized are starred ★ and shown first; 45 memorization (بصمجة) items are labelled;
  must-know numbers and exam tips are collected in one place.
  The revision PDFs themselves live on the [Telegram channel](https://t.me/ecu_nursing) —
  the site links students there to download them.
- **Final Revision Summary** — 120 high-yield points from all lectures in accordion cards,
  English with Arabic under each point, for the last hours before the exam.
- **Final Exam** — 50 MCQ + 10 fill-in-the-blank + 5 matching tables covering every lecture,
  with the same instant-feedback system.
- **"Short on time? Start here" fast path** — a guided order (doctor's revision → final
  revision → final exam → lectures) designed for the final days before the exam.
- **Dark mode (الوضع الليلي)** — toggle in the navigation, remembered between visits,
  defaults to the system preference.
- **Progress tracking** — completed lecture quizzes and scores are saved locally and shown
  on the home page.
- **Mobile-first and shareable** — responsive layout, WhatsApp/Telegram share buttons and
  copy-link, plus a one-time welcome modal pointing students to the Telegram channel.

## 🛠️ Tech stack

| Area       | Choice                                   |
| ---------- | ---------------------------------------- |
| Framework  | React 19 + TypeScript                    |
| Build tool | Vite 6                                   |
| Styling    | Tailwind CSS 4                           |
| Routing    | Wouter (hash routing, GitHub Pages-safe) |
| Hosting    | GitHub Pages (built site in `docs/`)    |

All course content lives in typed data files under `src/data/`, so adding or editing a
lecture means editing one file — no component changes needed.

## 📁 Project structure

```
src/
  App.tsx                  # App shell: theme, welcome modal, routes
  main.tsx                 # Entry point
  index.css                # Tailwind + theme tokens (light/dark)
  components/
    Navigation.tsx         # Top bar, dark-mode toggle, mobile menu
    WelcomeModal.tsx       # One-time welcome + Telegram invite
    MindMapSection.tsx     # Bilingual lecture mind map
    ConfusionSection.tsx   # Common-confusion comparison tables
    QuizSection.tsx        # MCQ / matching / fill-in-the-blank with feedback
  pages/
    HomePage.tsx           # Fast path, lecture grid, progress, share
    LecturePage.tsx        # One lecture: mind map, confusion, quiz
    DoctorRevisionPage.tsx # Interactive doctor's revision (115 questions)
    FinalRevisionPage.tsx  # Accordion summary of all lectures
    FinalExamPage.tsx      # 50 MCQ + 10 fill + 5 matching tables
  data/
    lectures/lec1.ts … lec11.ts   # Per-lecture content and questions
    lectureData.ts               # Shared types + lecture registry
    revisionQuestions.ts         # Doctor's revision questions
    revisionData.ts              # Final revision summary points
    finalExamData.ts             # Final exam questions
  lib/
    storage.ts             # Crash-safe localStorage wrapper
```

## 🚀 Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

```bash
npm run typecheck  # TypeScript check, no emit
npm run build      # production build into dist/
npm run preview    # preview the production build locally
```

## 🌐 Deployment

Pushing to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml),
which type-checks, builds, and deploys the site to GitHub Pages.
One-time setup: **Settings → Pages → Source: GitHub Actions**.

Two choices make the site work from a project subpath
(`username.github.io/repo-name/`): Vite is configured with a relative `base: "./"`,
and routing is hash-based, so refreshing or sharing a direct lecture link never 404s.

## 🙏 Acknowledgements

- Prepared and organized for ECU Nursing classmates through the
  [ECU Nursing Telegram channel](https://t.me/ecu_nursing), a voluntary student effort.
- Course content follows the Applied Nutrition lectures and the doctor's revision session
  at the Faculty of Nursing, ECU.
- **Built with AI assistance:** I designed the study structure, organized the course
  content, and directed the project; AI tools assisted with writing and refining the code
  and content. Every question and explanation was reviewed against the lecture material.

## 📄 License

[MIT](LICENSE)

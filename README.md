# Answer Zone

**Live:** https://quiz.gshell.dev

A small web app for practicing multiple-choice questions. It runs over question sets on any subject; the set
loaded on `main` is the live quiz (currently LLM concepts).

## Features

- Single- and multi-answer questions, graded on the full answer text, with an explanation for every answer
  once you have answered.
- Progress saved in the browser (`localStorage`), kept apart for each question set; Reset clears only the
  loaded set.
- A report of the questions you got wrong, with your answer and the correct one.
- Click the answered question, or Next, to move on.
- Built with **React**, **TypeScript** and **Vite**; unit tests with **Jest** and React Testing Library.

## Requirements

- [Node.js](https://nodejs.org/) 24 (see `.node-version`) and npm.

## Getting started

```bash
git clone https://github.com/gjstoychev/answer-zone
cd answer-zone
npm install
npm run dev
```

The dev server runs at http://localhost:5173.

## Commands

| Command | Action |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm test` | Run the unit tests |
| `npx jest --coverage` | Run the tests with a coverage report |
| `npm run lint` | Lint with ESLint |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the build locally |

## Question sets

Question sets live in `src/data/`. Each file exports a list of questions and, optionally, a `quizInfo`:

```ts
export const quizInfo = {
  title: "LLM Concepts Quiz",
  subtitle: "Practice Questions",
};

export const llmQuestionsSetOne = [
  {
    id: 1,
    question: "Which small classifier watches a model's internal activations to flag unsafe behaviour?",
    answers: [
      { definition: "A. Red teaming", details: "Shown after answering: why this is right or wrong." },
      { definition: "B. Activation probe", details: "..." },
    ],
    correct: "B. Activation probe", // a list of definitions for a multi-answer question
  },
];
```

- `correct` must match the answers' `definition` text exactly. With a list, the question asks for that many
  answers.
- `id` must be unique across all sets: saved progress is kept by question id.
- `quizInfo` sets the start screen (the title, then `<number of questions> <subtitle>`, e.g.
  "61 Practice Questions") and the browser tab title. Without it, or for an empty field, the quiz shows
  "Answer Zone" and "Practice Questions".

### Switching sets

`src/data/combinedQuestions.ts` chooses the set. Import the set file as a whole, so its `quizInfo` is read
from it:

```ts
import { getQuizInfo } from "../utils/quizInfo";
import * as questionSet from "./llmQuestionsSetOne";

export const quizInfo = getQuizInfo(questionSet);
export const combinedQuestions = [...questionSet.llmQuestionsSetOne];
```

To combine sets, import each file and take `quizInfo` from one of them:

```ts
import { getQuizInfo } from "../utils/quizInfo";
import * as awsOne from "./awsQuestionsSetOne";
import * as awsThree from "./awsQuestionsSetThree";

export const quizInfo = getQuizInfo(awsOne);
export const combinedQuestions = [...awsOne.questionsSetOne, ...awsThree.questionsSetThree];
```

A set that must stay private can live in `src/data/questionsSetPrivate.ts`, which git ignores. Use it
locally only: a `combinedQuestions.ts` pushed while pointing at it fails the deploy build.

## Deployment

The quiz is a Cloudflare Worker that serves the static build (`wrangler.jsonc`). Cloudflare builds every
push to `main` with `npm test && npm run build` and deploys it with `npx wrangler deploy` to
https://quiz.gshell.dev. If the tests or the build fail, nothing is deployed and the previous version stays
live.

The live quiz shows the set that `combinedQuestions.ts` loads on `main`: to change it, switch the set,
commit and push.

## Folder structure

```
answer-zone/
├── public/              # Icons, served as they are
├── src/
│   ├── components/      # React components and their tests
│   ├── data/            # Question sets and combinedQuestions.ts
│   ├── hooks/           # Question state hook
│   ├── utils/           # Grading, storage, progress and quizInfo helpers
│   ├── App.tsx          # Main component
│   ├── App.css          # Main styles
│   ├── main.tsx         # Entry point
│   └── types.ts         # TypeScript interfaces
├── test/                # Jest helpers
├── jest.config.js       # Jest configuration
├── wrangler.jsonc       # Cloudflare Workers configuration
├── .node-version        # Node.js version for local work and the Cloudflare build
├── package.json
└── vite.config.ts
```

## Contributing

Contributions are welcome! If you'd like to report an issue or propose a feature, feel free to open an issue or
create a pull request.

## License

This project is licensed under the [MIT License](LICENSE).

## Disclaimer

This repository is not affiliated with or endorsed by AWS. The content is intended for educational purposes and is
based on publicly available information. It does not include any material that violates AWS’s certification
policies or NDA.

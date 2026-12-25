import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { combinedQuestions, quizInfo } from './src/data/combinedQuestions'
import { withQuizHead } from './src/utils/quizHead'

// The address the quiz is deployed at (wrangler.jsonc, Cloudflare custom domain).
const SITE_URL = 'https://quiz.gshell.dev/'

// Writes the loaded quiz's title, description and link-preview tags into
// index.html, for search engines and link previews.
const quizHead = (): Plugin => ({
  name: 'quiz-head',
  transformIndexHtml: (html) =>
    withQuizHead(html, quizInfo, combinedQuestions.length, SITE_URL),
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), quizHead()],
})

# Repository Guidelines

## Project Structure & Module Organization
This is a Vite-based React portfolio. Application code lives in `src/`, with the app entry point in `src/main.jsx` and the root composition in `src/App.jsx`. UI sections are organized by feature under `src/components/` such as `header/`, `home/`, `about/`, `skills/`, `portfolio/`, `contact/`, and `footer/`. Shared media and downloadable assets are stored in `src/assets/`, while static public files live in `public/`.

## Build, Test, and Development Commands
- `npm run dev`: runs the development server.
- `npm start`: alias for `npm run dev`.
- `npm test`: starts the Vitest watch runner.
- `npm run test:run`: runs the test suite once.
- `npm run build`: creates a production build in `dist/`.
- `npm run preview`: serves the production build locally.

## Coding Style & Naming Conventions
Use the existing JavaScript/JSX style: functional React components, `PascalCase` filenames for components, and lowercase folder names for features. Keep indentation consistent with the surrounding file style, and prefer descriptive names for props, hooks, and CSS classes. Component styles are split into co-located CSS files such as `src/components/contact/contact.css`. Use `npm run lint` for ESLint flat-config checks and keep changes minimal.

## Testing Guidelines
The project uses Vitest with `jsdom` and React Testing Library, with setup in `src/test/setup.js`. Place tests next to the code they cover or under `src/` using patterns such as `*.test.js` or `*.test.jsx`. Focus on user-visible behavior for forms, navigation, and interactive sections. Run `npm run test:run` before submitting changes, and add tests for any new UI logic when practical.

## Commit & Pull Request Guidelines
No git history is available in this checkout, so there is no repository-specific commit pattern to mirror. Use short, imperative commit messages such as `Add contact form validation` or `Refine hero layout`. Pull requests should include a clear summary, the files changed, and screenshots or screen recordings for visual updates. Note any manual checks performed, especially `npm test` and `npm run build`.

## Security & Configuration Tips
The contact form uses EmailJS directly in `src/components/contact/Contact.jsx`. Do not commit real service credentials or other secrets in new changes; prefer environment-based configuration if you introduce any new integration keys.



Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

When the user types `/graphify`, invoke the `skill` tool with `skill: "graphify"` before doing anything else.

Rules:
- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- Dirty graphify-out/ files are expected after hooks or incremental updates; dirty graph files are not a reason to skip graphify. Only skip graphify if the task is about stale or incorrect graph output, or the user explicitly says not to use it.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).

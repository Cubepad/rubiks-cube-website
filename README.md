<p align="center">
  <a href="https://cubepad.pages.dev"><img src=".github/cubepad.webp" alt="The Cubepad home page, with a scrambled Rubik's Cube sitting on a landing pad" width="100%"></a>
</p>

<h1 align="center">Cubepad</h1>

<p align="center">
  Free lessons that take you from a scrambled Rubik's Cube to your first solve.<br>
  <a href="https://cubepad.pages.dev"><b>Open Cubepad</b></a>
</p>

## What's on the site

- **Lessons for the 3x3:** three stages, the white cross, the first two layers and the last layer, using the beginner's method.
- **A lesson for the 2x2:** three short steps, with moves you'll see again on the 3x3.
- **A cube for every step:** each case plays on an interactive 3D cube. Step through it move by move, slow it down, or drag the cube to see the other sides.
- **Cube basics:** what the pieces are called, and how to read moves like R, U' and F2.
- **Practice:** look at a last layer case and pick the moves that solve it. Cases you miss come up more often.
- **A solve timer:** hold the pad or the space bar, let go to start, and see your best time, averages of 5, 12 and 100, and a graph of your times. Every solve gets a new scramble, with a picture of how the cube should look once you've scrambled it. Your times stay in your browser.
- **Light and dark mode**, and pages that work on a phone.

## Built with

- [React](https://react.dev) and [TypeScript](https://www.typescriptlang.org), built with [Vite](https://vite.dev)
- [cubing.js](https://js.cubing.net/cubing/) for the 3D cubes and the scrambles
- [Mantine](https://mantine.dev) for the interface, and Mantine Charts for the timer's graph
- [React Router](https://reactrouter.com) and [Motion](https://motion.dev)

## Run it yourself

You'll need [Node.js](https://nodejs.org) 22.22 or newer.

```bash
git clone https://github.com/Cubepad/rubiks-cube-website.git
cd rubiks-cube-website
npm install
npm run dev
```

Then open the address it prints, usually http://localhost:5173.

| Command           | What it does                                     |
| ----------------- | ------------------------------------------------ |
| `npm run dev`     | Starts the site and reloads it as you edit       |
| `npm run build`   | Checks the types and builds the site into `dist` |
| `npm run preview` | Serves the built site, to try it before it ships |
| `npm run lint`    | Checks the code with ESLint                      |

## Finding your way around

All the code is in `src`, with one file per page or section. Some places to start:

- `pageLoaders.ts` lists every page and its address.
- `stages.ts` holds the three 3x3 stages and the 2x2 lesson, as the home page and Tutorials page show them.
- `LessonSection.tsx` shows a set of cases next to a cube. Each lesson step, such as `YellowCross.tsx` or `TwoByTwoLesson.tsx`, gives it the moves to play.
- `useCubePlayer.ts` creates the 3D cube, and `roundCube.ts` gives it its rounded look.
- `Timer.tsx` and `practiceCases.ts` run the timer and the practice page.

## Found a problem?

If a lesson is unclear, a move is wrong or something doesn't work, please [open an issue](https://github.com/Cubepad/rubiks-cube-website/issues). Pull requests are welcome too.

## License

Copyright © 2026 David Olaniyan. All rights reserved.

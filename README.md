# AI Workshops

Interactive, browser-based experiments that show how machine learning works by letting you train the models yourself.

[**Live demo**](https://alttab-pink.vercel.app) · [Workshops](#workshops) · [Getting started](#getting-started) · [Development](#development)

![Home page listing the six workshop areas](docs/images/home.png)

## Overview

This project is a collection of nine small applications covering classification, reinforcement learning, language modelling, recommendation systems and computer vision. In each one you choose the data or the rewards, train a model, inspect what it learned and test where it fails.

- **Real algorithms.** Models are trained live in the browser, and their internal state (decision trees, word weights, learned routes, probabilities) is visible.
- **No installation.** Every page is static HTML, CSS and JavaScript that can be opened directly from disk.
- **Works offline.** Libraries and model files are bundled. Only the media previews in Feed Machine need an internet connection.
- **No backend.** There are no accounts and no server-side processing.
- **Responsive.** Layouts adapt to desktop and mobile screens.

The user interface is in Turkish.

## Workshops

| Workshop | Topic | Technique |
| --- | --- | --- |
| [Data Detective](https://alttab-pink.vercel.app/veri-dedektifi/index.html)<br>*Veri Dedektifi* | Classification | Decision tree built with information gain |
| [Continue My Line](https://alttab-pink.vercel.app/veri-dedektifi/index.html#cizgimi-devral)<br>*Çizgimi Devral* | Image generation | Pixel model conditioned on neighbouring pixels |
| [Fake News Hunter](https://alttab-pink.vercel.app/sahte-haber/index.html)<br>*Sahte Haber Avcısı* | Text classification | Multinomial Naive Bayes with Laplace smoothing |
| [Sentiment Detective](https://alttab-pink.vercel.app/sahte-haber/duygu.html)<br>*Duygu Dedektifi* | Sentiment analysis | Multinomial Naive Bayes with Laplace smoothing |
| [Maze Mouse](https://alttab-pink.vercel.app/labirent-faresi/index.html)<br>*Labirent Faresi* | Reinforcement learning | Tabular Q-learning with epsilon-greedy exploration |
| [Humanoid Walking Robot](https://alttab-pink.vercel.app/labirent-faresi/robot.html)<br>*İnsansı Yürüyen Robot* | Reinforcement learning | Policy gradient over seven gait parameters in a 3D physics simulation |
| [Next-Word Prediction](https://alttab-pink.vercel.app/kelime-tahmini/index.html)<br>*Kelime Tahmin Oyunu* | Language modelling | Bigram and trigram models with backoff |
| [Feed Machine](https://alttab-pink.vercel.app/akis-makinesi/index.html)<br>*Akış Makinesi* | Recommendation systems | Weighted mix of cosine similarity, collaborative filtering, popularity and exploration |
| [Rock Paper Scissors](https://alttab-pink.vercel.app/tas-kagit-makas/index.html)<br>*Taş Kâğıt Makas* | Computer vision | MediaPipe hand landmarks with a nearest-centroid classifier |

Fake News Hunter classifies the *style* of a headline (clickbait or plain). It does not verify facts.

### Screenshots

| Data Detective | Maze Mouse |
| --- | --- |
| ![Case files and the detective panel](docs/images/data-detective.png) | ![Maze with a mouse, traps and cheese](docs/images/maze-mouse.png) |
| **Humanoid Walking Robot** | **Next-Word Prediction** |
| ![Bipedal robot in a 3D scene with training controls](docs/images/walking-robot.png) | ![Training text and model type selection](docs/images/next-word.png) |
| **Feed Machine** | **Rock Paper Scissors** |
| ![Content catalogue with feature tags](docs/images/feed-machine.png) | ![Hand tracking view and gesture samples](docs/images/rock-paper-scissors.png) |

## Getting started

Use the [live demo](https://alttab-pink.vercel.app), or run the project locally:

```bash
git clone https://github.com/VelatDicleli/alttab.git
cd alttab
```

Open `index.html` in a browser. Chrome or Edge is recommended.

To serve the project over HTTP instead (requires Python 3):

```bash
python -m http.server 8765 --bind 127.0.0.1
```

Then visit <http://127.0.0.1:8765>.

### Notes

- **Video previews:** YouTube blocks embedded playback on pages opened from disk (Error 153). Serve the project over HTTP to play videos inside Feed Machine, or run `python akis-makinesi/medya-sunucusu.py`, which starts a local server and opens the page.
- **Camera:** Rock Paper Scissors needs camera permission. Without a camera, use the virtual hand mode (*Sanal el*).

## Privacy

- Camera frames are processed on the device. They are not recorded or uploaded.
- Data Detective and Feed Machine save progress in the browser's `localStorage`. Both can be reset from their pages.
- Feed Machine loads previews from YouTube and Apple Music, which are subject to those services' own policies.

## Project structure

```text
.
├── index.html              Home page
├── veri-dedektifi/         Data Detective, Continue My Line
├── sahte-haber/            Fake News Hunter, Sentiment Detective
├── labirent-faresi/        Maze Mouse, Humanoid Walking Robot
│   ├── robot.src.js        Robot source
│   ├── robot.js            Generated bundle
│   └── vendor/             Three.js, OrbitControls, Rapier
├── kelime-tahmini/         Next-Word Prediction
├── akis-makinesi/          Feed Machine
│   └── medya-sunucusu.py   Local server for embedded video
├── tas-kagit-makas/        Rock Paper Scissors
│   ├── rps.src.js          Application source
│   ├── rps.js              Generated bundle
│   ├── rps-assets.js       Generated MediaPipe assets
│   └── varlik_uret.py      Asset generator
└── docs/images/            README screenshots
```

## Development

Most workshops are single HTML files with no build step: edit the file and reload the page.

The walking robot and Rock Paper Scissors are bundled with esbuild so that they also work over `file://`. Edit the `.src.js` files, not the generated `robot.js`, `rps.js` or `rps-assets.js`.

Building requires Node.js. Regenerating the MediaPipe assets also requires Python 3. Run all commands from the repository root.

Install the build tools into the git-ignored `.tmp-verify/` directory:

```bash
npm install --prefix .tmp-verify esbuild@0.24.2 @mediapipe/tasks-vision@0.10.21 --no-audit --no-fund
```

Build the walking robot:

```bash
.tmp-verify/node_modules/.bin/esbuild labirent-faresi/robot.src.js --bundle --format=iife --minify --legal-comments=inline --outfile=labirent-faresi/robot.js
```

Build Rock Paper Scissors:

```bash
.tmp-verify/node_modules/.bin/esbuild tas-kagit-makas/rps.src.js --bundle --format=iife --minify --legal-comments=inline --outfile=tas-kagit-makas/rps.js
```

If the MediaPipe version or hand model changes, regenerate the embedded assets before building Rock Paper Scissors. The script downloads the hand model if it is missing and verifies its SHA-256 checksum:

```bash
python tas-kagit-makas/varlik_uret.py
```

## Third-party software

| Library | Version | Used in | License |
| --- | --- | --- | --- |
| [Three.js](https://threejs.org) | r160 | Humanoid Walking Robot | MIT |
| [Rapier](https://rapier.rs) | 0.20.0 | Humanoid Walking Robot | Apache-2.0 |
| [MediaPipe Tasks Vision](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker) | 0.10.21 | Rock Paper Scissors | Apache-2.0 |

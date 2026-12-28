# Sattam Alharbi's portfolio

### [Open the site](https://sattam-alharbi.onrender.com)

![Sattam Alharbi, software developer in Riyadh](public/img/card-en.png)

My projects, my experience and my CV, in Arabic and English.

It is plain HTML and CSS with a little JavaScript. There is nothing to install and nothing to build.

| File | What it is |
|---|---|
| [`public/index.html`](public/index.html) | The Arabic page |
| [`public/en/index.html`](public/en/index.html) | The English page |
| [`public/style.css`](public/style.css) | One design for both. It uses "start" and "end" instead of "left" and "right", so the same rules work in both directions |
| [`public/site.js`](public/site.js) | Plays the film, and wakes the demo |
| [`render.yaml`](render.yaml) | Tells Render how to put the site online |

## Run it on your computer

With PHP:

```bash
git clone https://github.com/stomy777888-source/portfolio.git
cd portfolio
php -S localhost:8000 -t public
```

Then open <http://localhost:8000>.

## Three details

- **The demo is awake when you open it.** My [queue project](https://github.com/stomy777888-source/smart-queue) runs on a free server that sleeps. This page calls it as soon as it opens, so it starts while you are still reading. If the server needs time, a line under the button says so.
- **The film is the real project.** It is a recording of the demo page, about 200 KB, with a taller version for phones. It plays only while it is on the screen, and it has a pause button. If your device asks for less motion, it waits for you to press play.
- **The first screen fits the window.** The photo's height comes from the height of the window, so the buttons are in view on a small laptop as well as a large screen.

## Changing it

Edit the text in both pages, then push to `main`. Render puts the new version online by itself.

---

Made by [Sattam Alharbi](https://github.com/stomy777888-source), step by step with an AI assistant (Claude). The font is [IBM Plex Sans Arabic](https://github.com/IBM/plex) (SIL Open Font License). Please do not reuse my photo or my CV.

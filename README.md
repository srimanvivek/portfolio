# Sriman Vivek | Portfolio

A tech-themed, interactive portfolio built with plain HTML, CSS and JavaScript. No framework and no build step.

**Live:** https://srimanvivek.vercel.app/ · **Music player:** https://happyplaylist.vercel.app/ (separate repository)

## Site outline

| Page | File | What's inside |
|---|---|---|
| Home | `index.html` | Particle intro, typing roles, interactive terminal, explore cards, contact form |
| About | `index.html#about` | Story, school, skill cards and charts, tools, roadmap, daily routine, gallery |
| Resume | `index.html#resume` | Education, events, skills, certificates, in-page PDF viewer and download |
| Projects | `project.html` | Scroll through a 3D space of 12 projects, mission map, photo viewer, Lite mode, feedback |
| Achievements | `achievement.html` | Animated intro, award list, 3D "wins" cards, hanging photo thread, mini game, contact form |
| Story Time | `404.html` | Work in progress |

## Projects featured
Destiny of Transportation, Smart Agriculture System, Hazardous-Area Rover, IoT Smart Room, NRF Box & 2.4 GHz Analyzer, Diwali Cracker Vehicle, Eco Sort Conveyor, Gas Shield, Agriculture Bot, Rover with Robotic Arm, Hexacopter and Sports Distance Calculator.

## Files

```
index.html  style.css  script.js      Home, About, Resume
intro.js  intro-photo.js              Opening intro and its portrait
project.html  project.css  project.js
achievement.html  achievement.css  achievement.js
404.html
photos/  images/  achivement/  music/   Media (folder names must match exactly)
```

## Run it locally
```bash
git clone <this-repo-url>
cd <repo-folder>
python -m http.server 8000
```
Open http://localhost:8000. A local server is recommended so the resume PDF viewer works.

## Make it yours

| What to change | Where |
|---|---|
| Music, resume, YouTube, page links, photos | `CONFIG` at the top of `script.js` |
| Roles, skills, tools, roadmap, routine | Below `CONFIG` in `script.js` |
| Home, About and Resume text | `index.html` |
| Project details | `P` list in `project.js` |
| Project photos, email | `window.SITE` and `window.PHOTOS` in `project.html` |
| Awards and wins text | `achievement.html` |
| Achievement photos and music | Top of `achievement.js` |
| Intro portrait | `intro-photo.js` |

### Before you publish your copy
1. **Replace the Web3Forms key** with your own free key from https://web3forms.com. Search the whole project for `access_key`, `web3formsKey` and `WEB3FORMS_KEY`. Otherwise your visitors' messages go to Vivek.
2. Remove the `google-site-verification` tag in `index.html`.
3. Replace all names, photos, certificates, contact links and text with your own.

## Built with
HTML, CSS, JavaScript, Canvas, Google Fonts, PDF.js and Web3Forms.

## Licence
The code is under the MIT License (see `LICENSE`). **Not included:** photos, certificates, resume, personal text and music. Please don't reuse these.

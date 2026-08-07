# UF in Singapore — ePortfolio

A five-page static site. No build step, no dependencies. Double-click
`index.html` to open it in a browser.

## Pages

| File             | Page            | Required content                                                  |
| ---------------- | --------------- | ----------------------------------------------------------------- |
| `index.html`     | Home / About Me | Photo, biography, professional goals, interests, major, LinkedIn link |
| `resume.html`    | Resume          | Current resume including internship experience                    |
| `singapore.html` | UF in Singapore | Study abroad overview, Cultural Storytelling project, 4 reflections |
| `internship.html`| My Internship   | Company, roles/responsibilities, goals from Goal Setting assignment |
| `skills.html`    | Skills          | 4 skills with evidence — at least one transferable/soft skill     |

## Folders

- `css/styles.css` — the only stylesheet. All colors, fonts and spacing are
  CSS variables in the `:root` block at the top, so the whole site restyles
  from there.
- `js/main.js` — mobile menu, scroll animations, footer year, print button.
- `images/` — your photos go here.
- `files/` — put your resume PDF here as `resume.pdf`.

## How to fill it in

Anything still needing your content is wrapped in `<span class="ph">` and shows
with a yellow highlight in the browser. To fill one in, replace the bracketed
text and delete the surrounding span:

```html
<!-- before -->
<h1>Hi, I'm <span class="ph">[First Name]</span>.</h1>

<!-- after -->
<h1>Hi, I'm Freddy.</h1>
```

Press **Shift + P** on any page to toggle the highlighting off and preview how
the finished page looks. The browser console also prints how many placeholders
are left on the page.

### Adding photos

Save images into `images/`, then swap the placeholder `<div>` for an `<img>`.
Every spot has an HTML comment right above it showing the exact tag to use:

```html
<!-- replace this -->
<div class="photo-placeholder">...</div>

<!-- with this -->
<img src="images/profile.jpg" alt="Portrait of Freddy" />
```

Always write a real `alt` description — it's an accessibility requirement.

### Repeating a block

To add another job, project, story, goal, or skill, copy the whole block and
paste it below itself:

- Resume entry — `<div class="entry">`
- Cultural storytelling moment — `<article class="story">`
- Internship goal — `<div class="goal">`
- Skill — `<section class="skill">`

Goal status badges: `status--met`, `status--partial`, `status--ongoing`.
Skill badges: `badge--technical`, `badge--soft`.

## What's already filled in

Name, contact details, LinkedIn, GitHub and the resume PDF link are live on all
five pages. `resume.html` is complete from the PDF. The home page bio,
internship role section, and the three technical skills are drafted from real
resume content, with placeholders only where your own voice is needed.

## Still needed from you

**All five pages are written — zero placeholders remain.** One rubric gap is
left:

1. **Q1 solo-exploration paragraph** — `singapore.html`. The question asks about
   both the planned excursions and your own exploring; only the planned half is
   written. Search the HTML for `RUBRIC GAP` to find the exact spot. 3-5
   sentences is enough.

Optional additions: a line on `resume.html` for study-abroad courses and
credits, and a Figma screenshot for `internship.html` (there's a commented-out
block ready for it).

## Before submitting

- [ ] Add the Q1 solo-exploration paragraph
- [ ] Confirm the "Stop Server" button on the live chatbot is protected before
      linking it publicly
- [ ] Every image has a meaningful `alt` description
- [ ] Check it on a phone-width window — the layout collapses to one column
- [ ] Decide whether to add your phone number (it's in the PDF but deliberately
      left off the public pages)

## Publishing to GitHub Pages

```bash
git init
git add .
git commit -m "UF in Singapore ePortfolio"
git branch -M main
git remote add origin https://github.com/<username>/<username>.github.io.git
git push -u origin main
```

Then in the repo: **Settings → Pages → Source: main / root**. The site goes
live at `https://<username>.github.io`.

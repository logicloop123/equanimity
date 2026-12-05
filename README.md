# EQUANIMITY

*A quieter mind. A stronger self.*

A digital sanctuary for Stoic philosophy. See [PLAN.md](PLAN.md) for the full architecture and the 11-phase roadmap.

## Run it on your computer

Open PowerShell in this folder, then:

```powershell
npm install
```
Downloads the project's building blocks into `node_modules` (only needed once, or after the list changes).

```powershell
npm run dev
```
Starts the site at http://localhost:5173. Press `Ctrl + C` in the terminal to stop it.

## Where things live

| Folder | What's inside |
|---|---|
| `src/content/` | **All the writing** — moods, virtues, philosophers, reflections, courses. Edit text here. |
| `src/pages/` | One file per page |
| `src/components/scenes/` | The shadow-theatre artwork (all original SVG) |
| `src/components/ui/` | Buttons, headings, labels |
| `src/styles/index.css` | Colours, fonts and textures |

---

## Putting the project on GitHub (step by step)

GitHub stores your code online and keeps a history of every change. It is free.
**Putting code on GitHub does not publish the website** — that's a separate step (hosting, below).

### 1. One-time setup

1. Create a free account at https://github.com.
2. Install **Git** (the tool that tracks changes): https://git-scm.com/download/win — accept the default options. Then close and reopen PowerShell.
3. Tell Git who you are (this name/email is attached to your saved changes):

```powershell
git config --global user.name "Your Name"
```
```powershell
git config --global user.email "you@example.com"
```

### 2. Create an empty repository on GitHub

1. On github.com click **+** (top right) → **New repository**.
2. Name: `equanimity`. Choose **Private** (recommended while you build).
3. Do **not** tick "Add a README" (the project already has one). Click **Create repository**.

### 3. Upload the project

In PowerShell, inside the `equanimity` folder, run these one at a time:

```powershell
git init
```
Turns this folder into a Git project.

```powershell
git add .
```
Selects every file to save (the `.gitignore` file automatically skips `node_modules` and secrets).

```powershell
git commit -m "Phase 1: visual identity, homepage and navigation"
```
Saves a snapshot with a description.

```powershell
git branch -M main
```
Names the main line of history "main".

```powershell
git remote add origin https://github.com/YOUR-USERNAME/equanimity.git
```
Connects your folder to the GitHub repository (replace `YOUR-USERNAME`).

```powershell
git push -u origin main
```
Uploads everything. The first time, a window asks you to sign in to GitHub.

**Every time you want to save new work later:**

```powershell
git add .
```
```powershell
git commit -m "Describe what changed"
```
```powershell
git push
```

---

## Hosting the website (making it live)

**This project is set up for GitHub Pages (free).** The file `.github/workflows/deploy.yml` builds and publishes the site
automatically every time files change on GitHub. One-time switch: repository **Settings → Pages → Source: GitHub Actions**.
The site appears at `https://YOUR-USERNAME.github.io/equanimity/`.

### Alternative: Vercel

> ⚠️ This makes the site public on the internet. Only do it when you're ready.

1. Go to https://vercel.com and **sign up with your GitHub account**.
2. Click **Add New… → Project**, find `equanimity` and click **Import**.
3. Vercel detects **Vite** automatically (build command `npm run build`, output folder `dist`). Click **Deploy**.
4. After about a minute you get an address like `equanimity-xyz.vercel.app`.
5. From now on, every `git push` updates the live site automatically.

The included `vercel.json` makes page links like `/journal` work when someone opens them directly.

**Alternative — GitHub Pages:** possible, but needs extra configuration for page links and a build workflow. Vercel is simpler for this project.

**Costs:** GitHub (private repos) and Vercel's Hobby plan are free. A custom domain such as `equanimity.com` costs roughly £10–£40 per year from a domain registrar — optional.

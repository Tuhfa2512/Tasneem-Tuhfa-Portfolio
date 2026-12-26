# Tasneem Tuhfa: Portfolio

A single-page portfolio built with React, Vite and Tailwind CSS. No backend, no database.

## Folder structure

```
tasneem-portfolio/
├── index.html                 Page shell, fonts, theme-before-paint script
├── package.json               Scripts and dependencies
├── vite.config.js             Vite + React + Tailwind plugins
├── README.md
├── public/
│   ├── resume.pdf             Served by the "Download Resume" button
│   ├── favicon.svg
│   ├── profile.jpg            OPTIONAL: add your photo here (initials show if missing)
│   └── projects/              Put project screenshots here
└── src/
    ├── main.jsx               Entry point
    ├── App.jsx                Section order
    ├── index.css              Colours, fonts, buttons, tags, animation
    ├── data/
    │   └── content.js         ALL TEXT AND LINKS: edit this file
    ├── hooks/
    │   ├── useTheme.js        Light/dark toggle
    │   └── useActiveSection.js  Highlights the current section in the nav
    └── components/
        ├── Nav.jsx            Sticky nav, mobile menu, theme toggle
        ├── Hero.jsx
        ├── Avatar.jsx         Photo or initials
        ├── Section.jsx        Shared numbered-section layout
        ├── Reveal.jsx         Fade-in on scroll
        ├── About.jsx
        ├── Highlights.jsx
        ├── Research.jsx
        ├── Projects.jsx
        ├── Skills.jsx
        ├── Education.jsx
        ├── Leadership.jsx
        ├── Contact.jsx
        ├── Footer.jsx
        └── Icons.jsx          Inline SVG icons
```

## Run it locally

### 1. Install Node.js (once)

1. Go to https://nodejs.org and download the **LTS** installer for your system.
2. Run the installer and accept the defaults.
3. Open a new terminal (Windows: PowerShell or Command Prompt; macOS: Terminal) and check:

   ```
   node -v
   npm -v
   ```

   Both should print a version number. Node 20.19 or newer is required.

### 2. Install the project's packages (once)

In the terminal, move into the project folder and install:

```
cd path/to/tasneem-portfolio
npm install
```

### 3. Start the development server

```
npm run dev
```

Open the address it prints (normally http://localhost:5173). The page reloads by itself when you save a file. Press `Ctrl + C` in the terminal to stop.

### 4. Build the final version

```
npm run build
```

This creates a `dist/` folder with the finished site. To check it:

```
npm run preview
```

Do not open `dist/index.html` by double-clicking; it needs to be served (by `npm run preview` or any static host).

## Editing content

Everything you see on the page comes from **`src/data/content.js`**. Open it, change the text between the quotes, and save.

| To change                         | Edit this in `content.js` |
| --------------------------------- | ------------------------- |
| Name, roles, location, hero line  | `site`                    |
| Nav labels                        | `navItems`                |
| About text and quick facts        | `about`                   |
| The three headline numbers        | `highlights`              |
| Research entries and status       | `research`                |
| Project cards                     | `projects`                |
| Skill groups                      | `skills`                  |
| Degrees, training, courses        | `education`, `training`   |
| Leadership and volunteering       | `leadership`              |
| Email, LinkedIn, GitHub           | `contact`                 |

Tips:

- Keep every comma, quote mark and bracket. If the page goes blank after an edit, a missing comma or quote is the usual cause; the terminal shows the line number.
- **Resume:** replace `public/resume.pdf` with a new file of the same name.
- **Photo:** save a square photo as `public/profile.jpg`. No code change is needed.
- **Colours:** change the values at the top of `src/index.css` (`--accent` is the blue).

## Adding a project

1. Open `src/data/content.js` and find `export const projects = [`.
2. Copy one whole block, from its opening `{` to its closing `},`.
3. Paste it where you want the new card to appear and edit the fields:

   ```js
   {
     title: "My New Project",
     subtitle: "One short line describing it",
     image: "",                                   // or "/projects/my-new-project.png"
     imageHint: "public/projects/my-new-project.png",
     points: [
       "What you built or analysed.",
       "The main result, with real numbers only.",
     ],
     limitation: "An honest caveat, or leave as \"\" to hide this box.",
     tags: ["Python", "pandas"],
     github: "https://github.com/Tuhfa2512/your-repo",
   },
   ```

4. Save. The card appears straight away.

### Adding a screenshot to a project

1. Save the image in `public/projects/`, for example `public/projects/skinbloom.png` (16:9 looks best).
2. In that project's block, set `image: "/projects/skinbloom.png"`.

The striped placeholder is replaced by your image.

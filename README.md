# Personal website

Astro and React, deployed to GitHub Pages.

    npm install
    npm run dev

## Editing

- Name, text and links: `src/site.ts`
- Photo: save it as `src/assets/portrait.jpg` (png and webp also work)
- Projects: one Markdown file each in `src/content/projects/`, with its cover image beside it. `color` is its colour in the menu and on its page, and `menu` is an optional shorter title for the menu. `ending` is the sign-off at the bottom of the page, with one capital in brackets, such as `all [C]aught up`; give each project a different letter, because visitors see a count of the ones they have reached, and finding them all plays the credits in `src/components/Ending.astro`. Text below the frontmatter becomes the project's page; without any, the menu item only shows its panel. `stack`, `links` and `results` (a before and after chart) are optional

`npm run dev` shows reminders for missing links. The published site hides them.

## Publishing

1. Create a public GitHub repository. Name it `<username>.github.io` to get `https://<username>.github.io`; any other name is served at `https://<username>.github.io/<repo>`.
2. In the repository, open Settings, then Pages, and set Source to GitHub Actions.
3. Push to `main`:

        git init -b main
        git add .
        git commit -m "Landing page"
        git remote add origin https://github.com/<username>/<repo>.git
        git push -u origin main

Every later push to `main` publishes again.

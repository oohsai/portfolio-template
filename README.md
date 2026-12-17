# Portfolio template

A small one-page portfolio. It uses Vite, React and TypeScript.

Live example: https://oohsai.me

## Features

- Light and dark theme with a sun and moon toggle. The page remembers the choice.
- Local time with seconds in your city.
- Project cards, career, education and certifications. All come from one data file.
- GitHub contribution graph in green. A script fills it from your public profile.
- A pixel dinosaur that jumps over cacti and ducks under birds.
- No backend and no database. The build is only static files.

## Copy this site

Use the GitHub template button, or run this command:

```sh
gh repo create my-site --template oohsai/portfolio-template --public --clone
cd my-site
bun install
bun run dev
```

Open the address that `bun run dev` prints. The page updates when you save a file.

You can use npm or pnpm. Delete `bun.lock` first, and do not keep two lock files.

## Make it yours

Do these steps in order.

1. Open `src/data.ts`. Replace the name, handle, email, GitHub link and LinkedIn link in `me`.
2. In the same file, replace `featured`, `career`, `education` and `certs` with your own items.
3. Open `src/App.tsx`. Replace the intro text in the `intro` section. Search for `I'm a`.
4. In `src/App.tsx`, change the time zone `Asia/Kolkata` and the words `Time in Hyderabad`.
5. Open `index.html`. Replace the title, the description and the `og:` tags.
6. Update the contribution graph:

   ```sh
   bun scripts/github-activity.ts
   ```

   The script reads `me.handle` from `src/data.ts`. It writes `src/data/github-activity.ts`.
   Run it again when you want fresh numbers.

7. Check the build:

   ```sh
   bun run build
   ```

## Change the look

- Colors, radius and fonts: the variables at the top of `src/styles.css`. Dark mode values are under `:root[data-theme='dark']`.
- Fonts: Geist and Geist Mono load from Google Fonts in `index.html`.
- Dinosaur: the `PixelQuest` component in `src/App.tsx`. Change `SPEED` to make it faster or slower.
- To remove the dinosaur, delete `<PixelQuest />` and its section in `src/App.tsx`.

## Deploy on Cloudflare Pages

Use these steps for a direct upload. You need a free Cloudflare account.

1. Log in:

   ```sh
   bunx wrangler login
   ```

2. Build the site:

   ```sh
   bun run build
   ```

3. Create the project once. Pick your own project name:

   ```sh
   bunx wrangler pages project create my-site --production-branch main
   ```

4. Upload the build:

   ```sh
   bunx wrangler pages deploy dist --project-name my-site --branch main
   ```

Your site is now at `my-site.pages.dev`. Run steps 2 and 4 again for each update.

You can also connect the GitHub repo in the Cloudflare dashboard. Use `bun run build` as the build command and `dist` as the output folder.

### Use your own domain

The domain must use Cloudflare DNS.

1. Open your project in the dashboard. Go to Workers & Pages, then your project, then Custom domains.
2. Add your domain.
3. Add a DNS record when the dashboard asks. For a root domain, use Type `CNAME`, Name `@` and Target `my-site.pages.dev`. Keep the proxy on.
4. Wait a few minutes. Cloudflare adds the HTTPS certificate.

## Keep private data out

Everything in this repo is public once you push it. Do not add a phone number, a home address or a private email. Use a public email only.

## Project files

| Path | Purpose |
| --- | --- |
| `src/data.ts` | Your name, links, projects, jobs, education and certificates |
| `src/App.tsx` | Page layout, clock, theme toggle and dinosaur |
| `src/styles.css` | Theme colors and all styles |
| `src/data/github-activity.ts` | Generated contribution data. Do not edit by hand |
| `scripts/github-activity.ts` | Script that makes the contribution data |
| `index.html` | Title, meta tags, fonts and the first theme setting |

## License

MIT. See `LICENSE`.

# Skin Schema website

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## Client feedback

Share `https://skinschema.com/feedback/` directly with clients. The page is
unlisted and marked `noindex`. Anyone with the link can submit feedback.

Review responses in Netlify under **Forms → feedback**. Only publish a quote
when the client has explicitly granted permission in `permission-to-publish`.
Nothing publishes automatically.

For submissions with a photo, open the `photo-download-7-days` link in the
notification to save the cropped JPEG. Only open links starting with
`https://skinschema.com/feedback/photo/`. Anyone with the link can download
that photo for seven days from upload, so keep the link private.

After expiry, or for older submissions, look up the `photo` filename in Netlify
under **Data & Storage → Blobs → feedback-photos**. Expiry only disables the
link. Photos are stored separately from responses. Delete the
matching photo when removing a response. An interrupted submission can leave
an unmatched photo, so check for those when reviewing uploads.

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

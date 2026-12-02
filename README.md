# Drishti 1.0 website

Product website for Drishti 1.0, a product of Roboway Technologies. Built with Next.js 16 (App Router), plain CSS, and `<model-viewer>` for the 3D box.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

## Configure the demo form (Formspree)

1. Create a form at [formspree.io](https://formspree.io) and set the email address that should receive requests.
2. Copy the form's endpoint, for example `https://formspree.io/f/xyzabcd`.
3. Copy `.env.example` to `.env.local` and set `FORMSPREE_FORM_ID=xyzabcd`. On your host (Vercel, etc.), add the same environment variable.
4. Restart the server.

Each request arrives in your inbox with the subject "Drishti 1.0 demo request: <name>". The visitor's email (if given) is the reply-to address. It includes their phone, organisation, site type, camera count, features of interest and message.

Until the ID is set, the form says online requests aren't connected yet. It never shows a false "sent".

## Before going live

Set `NEXT_PUBLIC_SITE_URL` to the real address (e.g. `https://drishti.roboway.tech`) on your host. Share previews (WhatsApp, Facebook, LinkedIn), `sitemap.xml` and `robots.txt` use it. If it isn't set, the site uses the Vercel project's production domain, then `https://drishti.roboway.tech`.

## Share card (link previews)

The picture shown when the link is shared is `public/share/drishti-1.0-card.jpg` (1200×630). Its title, description and alt text are in `src/app/layout.tsx`. Apps cache previews by URL, so when you replace the picture, bump `?v=` on `SHARE_IMAGE.url`. To refresh an old preview, paste the link into the [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) or [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/).

## Where things are

| What | Where |
|---|---|
| All website copy and feature text | `src/content/site.ts` |
| Design system (colours, type, buttons, tags) | `src/app/globals.css` |
| Section layouts and scroll effects | `src/app/sections.css` |
| Sections | `src/components/*.tsx` |
| Demo request API | `src/app/api/demo/route.ts` |
| Footage, stills, logo | `public/media/` |
| 3D model (with the "open" animation) | `public/model/drishti-box.glb` |

## Media notes

- Stills and clips are cut from `Drishti_1.0_16x9_YouTube_LinkedIn.mp4`. Burned-in captions and the camera label bar are cropped out, because they mention Telegram alerts (coming soon). The vandalism segment is not used, because vandalism isn't in the feature list.
- `public/media/logo-mark.svg` is a placeholder traced from the film's end card. Replace it with the official logo, and `src/app/icon.svg` too.
- `public/model/drishti-box.glb` is `Drishti_1.1_Product.glb` plus an `open` animation (the lid lifts 70 mm, then the AI board rises 32 mm). To rebuild it:
  `python3 scripts/add-open-animation.py ../Drishti_1.1_Product.glb public/model/drishti-box.glb`
- `box-poster.webp` and `box-open-poster.webp` are still renders of the model. They are shown while the 3D loads and if WebGL is unavailable.

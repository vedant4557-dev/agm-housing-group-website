# AGM Housing — Image Architecture

Every visual on this site currently renders as a labeled placeholder frame
(`components/PlaceholderImage.tsx`) rather than a stock or invented photo —
per the brief, we never fill gaps with generic stock imagery.

## Folder structure

```
/public/images/
    brand/          — logo lockups (light bg, dark bg, transparent hero)
    founder/         — CA Binod Kumar Agrawal portrait(s)
    projects/
        qala/        — Qala hero, architecture, interiors, gallery
        elegance/    — Elegance hero, architecture, interiors, gallery
    construction/    — structural work, formwork, materials, site progress
    interiors/       — finish and interior reference photography
    lifestyle/       — amenity and lifestyle photography
```

## How to swap a placeholder for a real photo

1. Drop the real image file into the matching folder above (JPG or PNG;
   Next.js will convert to WebP/AVIF automatically via `next/image`).
2. Open the component using that placeholder (e.g. `components/Hero.tsx`)
   and replace the `<PlaceholderImage ... />` call with:

   ```tsx
   import Image from "next/image";

   <Image
     src="/images/projects/qala/hero.jpg"
     alt="Qala — architectural exterior view"
     fill
     className="object-cover"
     priority // only on the homepage hero
   />
   ```

3. Keep the wrapping `<div className="relative ...">` from the original
   placeholder — `fill` images need a positioned parent.

## Where each placeholder currently lives

| Section                     | Component                          | Suggested folder            |
|------------------------------|-------------------------------------|------------------------------|
| Homepage hero                | `components/Hero.tsx`               | `brand/` or a hero-specific shot |
| AGM introduction             | `components/IntroSection.tsx`       | `brand/` or `lifestyle/`     |
| Project cards                | `components/ProjectCard.tsx`        | `projects/<slug>/`           |
| Featured Qala                | `components/FeaturedQala.tsx`       | `projects/qala/`              |
| Construction & Quality       | `components/ConstructionSection.tsx`| `construction/`               |
| Founder                      | `components/FounderSection.tsx`     | `founder/`                    |
| Bhubaneswar / Location       | `components/LocationSection.tsx`    | city photography or a custom minimalist map asset |
| Gallery (site-wide + project)| `components/Gallery.tsx` via `data/projects.ts` `gallery[]` | matching category folder |

Project gallery images are driven entirely by the `gallery` array in each
project entry inside `data/projects.ts` — add new entries there (with a real
`id`, `category`, and `alt`) and point the corresponding component at the
real file path once you're using `next/image` throughout.

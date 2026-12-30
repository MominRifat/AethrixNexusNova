# PROJECT RULES: Aethrix Nexus Nova

- BRAND: storefront theme, white pages with navy headings. Tokens live in src/app/globals.css: brand #1f57d1, brand-deep #1646ab, brand-soft #eaf0fd, ink #0b1d4b, ink-2 #3a4565, paper #ffffff, mist #f3f6fd, line #e2e7f0, cart #c94f00 (only for adding to the cart and ordering), mint #7df0c4 (small accents). Sky gradients and clouds come only from src/components/ui/SkyBackdrop.tsx and src/components/three/Clouds.tsx. The logo is two linked frames with the full name "Aethrix Nexus Nova": 2D in src/components/layout/Logo.tsx, 3D in src/components/three/NovaMark.tsx.
- TYPE: Google Sans Flex, with Hind Siliguri for Bangla text. Headings weight 500 to 600, tight tracking. No monospace labels. Copy is plain language a business owner understands.
- CONTENT: products, categories, slides, services, case studies, moving logos, reviews, questions, team and settings live in the database and are edited at /admin. src/lib/seed.ts only fills an empty database. Every admin page and action must call requireAdmin() first.
- CODE: TypeScript strict, no `any`, small components in feature folders (src/components/sections/*, src/components/ui/*, src/lib/*), server components by default, "use client" only where needed.
- MOTION: animate only transform and opacity. Always respect prefers-reduced-motion. 60fps target.
- PERFORMANCE: heavy things (three.js) are dynamically imported with ssr:false and have a static fallback. Use next/image for images.
- HONESTY: do not invent real client names, logos, certifications or metrics. Any demo case study or number must be clearly labeled "Concept / Reference Architecture".
- WORKFLOW: do exactly the step I request, nothing more. Never rewrite files from earlier steps unless I ask. At the end of every step: run `npm run build` and `npm run lint`, fix errors, then list every file you created/changed and STOP.

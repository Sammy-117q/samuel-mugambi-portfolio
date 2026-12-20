# Project memory

## Product intent & audience

- Personal developer portfolio for Samuel Mugambi (GitHub: Sammy-117q), targeting recruiters, backend employers, dev agencies, remote employers, technical clients, and collaborators.
- Professional positioning: **"Software Developer based in Kenya"** — never mention Nyeri, Karatina, or any specific county/town/city. Location stays a quiet supporting detail, not a focus.
- Explicitly international: open to international opportunities, remote work, international contracts and collaborations, and clients/companies across countries and time zones. Avoid any wording implying Kenyan-only clientele.
- Content grounded strictly in verifiable GitHub work; no invented experience, skills, or projects.
- Verified projects: **Macho Mtaa** (flagship civic reporting platform — citizen reporting, geolocation, verification, duplicate handling, admin & org features; live at macho-mtaa.vercel.app; described as "live and piloting in Kenya"; Kenya Data Protection Act reference retained as a real technical detail) and **Multi-AI Web Dataset Builder** (model pool, schema-first extraction, OAuth). **Nexoraa** (React app + separate backend) and a hospitality project listed compactly as in-development with repo links.
- Email shown in contact (`mugambisamuel117q@gmail.com`) was inferred from GitHub handle — user has not confirmed; flag if they correct it.

## Brand personality & voice

- Natural, confident, concise; sounds like a real developer, not marketing copy.
- No exaggeration, no filler, no motivational clichés.
- Emphasis on practical software, problem-solving, and production-ready thinking.
- Location wording uses natural professional phrasing (e.g., "Based in Kenya, open to remote work and international collaborations").

## Visual design & UX direction

- Dark editorial identity: ink-black background, warm bone-colored text, single amber accent used sparingly.
- Typography: serif display (Newsreader) + Inter body + monospace labels; journal-like feel.
- Layouts: asymmetric, hairline rules, index numbers, generous whitespace; not card-grid or SaaS-dashboard-like.
- Avoided: purple/blue/pink gradients, glassmorphism, glowing orbs, decorative animations, uniform rounded cards, standard hero-with-illustration, generic AI illustrations.
- Motion: subtle and purposeful — smooth nav transitions, refined hovers, restrained entrance animations, interactive terminal-style project preview panels.
- Skills via five category structure with meaningful descriptions, not floating tech logos.
- Homepage: badge under name reads "Open to international opportunities · remote work worldwide"; location chip says "Based in Kenya".

## Decisions, constraints & rationale

- Stack: Vite + React + Tailwind + lucide-react; `@/` path alias; no extra UI/icon packages (per `.bolt/prompt` global instructions).
- Contact form is functional: submissions stored in private `contact_messages` Supabase table; validation (lengths, email format) enforced at database level; RLS prevents public reads; user reviews messages in Supabase dashboard.
- SEO metadata and social sharing text describe him as "Software developer based in Kenya, open to international opportunities, remote projects, and collaborations worldwide" — keep consistent across homepage, About, contact, metadata.
- Experience/education structured for easy future updates; only verifiable content included.
- Verified via production build, type checking, and linting.

## Open questions & assumptions

- Awaiting user confirmation of the contact email address.
- Assumed GitHub repos and live links are accurate and current; revisit if user updates.
- Dark editorial direction chosen deliberately; a light mode would require a coordinated palette retune.
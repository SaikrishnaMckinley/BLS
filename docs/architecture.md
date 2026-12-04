PROJECT: Boston Latin School Association (BLSA) — Premium Digital Experience

Act as a world-class product design and engineering team consisting of:

* Principal Product Designer
* Senior UI/UX Designer
* Creative Director
* Senior Frontend Architect
* Senior Backend Engineer
* Database Architect
* Performance Engineer
* Accessibility Specialist

Your mission is to design and build an exceptionally polished, modern, premium website redesign for the Boston Latin School Association (BLSA).

This is an interactive institutional website demonstration being developed by GradPad to present to BLSA leadership, particularly Peter Kelly, President of the Boston Latin School Association.

This is an opportunity to demonstrate GradPad’s ability to become the technology partner for BLSA’s digital presence, alumni engagement, institutional fundraising, and major events.

Do not approach this as a basic website redesign.

Think independently, challenge weak design decisions, identify opportunities, and build something that genuinely feels worthy of a prestigious educational institution with a history dating back to 1635.

You have creative freedom to improve the product beyond the requirements below, provided you preserve the core information architecture and business objectives.

⸻

1. RESEARCH AND UNDERSTANDING

Before writing code, thoroughly investigate the existing website.

Primary reference:
https://www.bls.org/

Important areas to inspect:

* Homepage
* Boston Latin School information
* About BLSA
* BLSA mission
* Alumni information
* Giving and donations
* Impact of Giving
* Upcoming events
* School Store
* BLSA Bulletin
* Contact information
* Existing photography and visual assets

Also inspect:
https://events.bls.org/

https://www.bls.org/impact

https://www.bls.org/bookstore/

https://www.bls.org/reg

Your goal is to understand:

1. Existing content and institutional messaging.
2. Existing navigation structure.
3. Existing donation pathways.
4. Existing alumni engagement opportunities.
5. Existing events and registration workflows.
6. Existing visual identity.
7. Available photographs and content assets.
8. Opportunities to improve the user experience.

Do not blindly reproduce the current website.

Preserve its important institutional information while significantly improving its visual presentation, organization, readability, and navigation.

Do not invent institutional facts, leadership information, statistics, fundraising achievements, or event details.

Where information is unavailable, use clearly identifiable demonstration content.

⸻

2. BULLETIN PDF — PRIMARY DESIGN REFERENCE

A PDF has been provided:

BLSA_Bulletin_2026_8.pdf

This is an important project asset.

You MUST inspect the complete 40-page PDF before designing the website.

Do not rely exclusively on extracted PDF text.

Inspect the rendered pages and extract relevant visual assets.

Use available tools such as:

* pdfimages
* pdftoppm
* PyMuPDF
* ImageMagick

Extract photographs, portraits, visual elements, and other useful images into the project’s local assets directory.

Organize extracted assets:

public/
images/
bulletin/
cover/
students/
alumni/
leadership/
events/
campus/
editorial/

Create an asset inventory documenting:

* Original page number.
* Extracted image filename.
* Subject or visual description.
* Intended website placement.
* Image dimensions.

IMPORTANT:

Prioritize high-quality original photography over screenshots of entire PDF pages.

Do not use a screenshot of a complete magazine page as a website hero image.

Extract individual photographs whenever possible.

Preserve appropriate image aspect ratios and use intelligent cropping.

Inspect the following editorial references particularly carefully:

PAGE 1:

* Full-bleed student portrait.
* Oversized BULLETIN typography.
* Elegant editorial composition.
* Strong photographic storytelling.

PAGES 2–3:

* Editorial contents.
* Feature highlights.
* Image-led storytelling.
* Clean typography and spacing.

PAGES 4–5:

* Historical storytelling.
* Institutional heritage.
* Elegant layouts.
* Pull quotes and editorial hierarchy.

PAGES 6–12:

* Alumni profiles.
* Portrait photography.
* Multi-column magazine layouts.
* Large typography.
* Editorial storytelling.

PAGES 13 ONWARDS:

* Current student experiences.
* Academic achievements.
* Faculty and classroom photography.
* Institutional community.

Use the Bulletin as the creative foundation for the website’s editorial identity.

Do not reproduce the magazine literally. Translate its design language into a sophisticated digital experience.

IMAGE SOURCING:

Also inspect the official BLS website for usable photography.

Find additional relevant images from legitimate publicly accessible sources when necessary.

Prioritize:

1. Images extracted from the supplied Bulletin.
2. Images from official BLS/BLSA pages.
3. Officially available school photography.
4. Other suitable images with clear usage permissions.

Keep all image assets local to the project rather than relying on unstable third-party image URLs.

Never fabricate BLS-specific photography using AI.

If an image cannot be sourced, use an elegant placeholder and document it.

Because this is a demonstration, maintain an asset attribution and provenance document.

⸻

3. CORE NAVIGATION — STRICT REQUIREMENT

The website must have exactly FIVE primary navigation categories.

BLS
BLSA
Giving
Upcoming Events
School Store

Do not introduce additional top-level categories.

Suggested navigation:

LEFT:
BLSA logo / Boston Latin School Association branding.

CENTER:
BLS
BLSA
Giving
Upcoming Events
School Store

RIGHT:
Give Today CTA.

The navigation must:

* Be sticky.
* Have elegant hover interactions.
* Support active route indication.
* Support keyboard navigation.
* Use accessible dropdowns where appropriate.
* Collapse elegantly on mobile.
* Maintain a consistent experience across all pages.

The Give Today button should route to the primary Giving experience.

Do not scatter donation buttons throughout the navigation.

⸻

4. DESIGN DIRECTION

Create a premium editorial design system.

Reference design quality:

* Apple
* Stripe
* Linear
* Harvard
* Stanford
* The New York Times Magazine
* Premium university publications

These are visual quality references, not templates to copy.

DESIGN PERSONALITY:

* Prestigious.
* Intellectual.
* Timeless.
* Editorial.
* Contemporary.
* Human.
* Trustworthy.
* Academically sophisticated.

COLOR PALETTE:

Build a cohesive palette inspired by the Bulletin.

Primary deep purple:
#21164B

Secondary purple:
#44317D

Editorial gold:
#C9A85C

Warm white:
#FAF9F6

Soft lavender:
#F0EBF6

Charcoal:
#18171B

Muted gray:
#77747E

White:
#FFFFFF

Use colors thoughtfully.

Do not make every section purple.

Typography should combine:

EDITORIAL HEADINGS:
Use a sophisticated serif such as Playfair Display or an equivalent premium editorial typeface.

BODY:
Use Inter or a similarly readable modern sans-serif.

NAVIGATION:
Use clean, restrained typography.

Display headings should be expressive and elegant.

Use large typography, generous whitespace, clear visual hierarchy, sophisticated grids, and beautiful image compositions.

Avoid generic AI-generated landing page aesthetics.

Avoid excessive gradients, glassmorphism, unnecessary rounded cards, and excessive shadows.

Use subtle motion and transitions.

The website should look intentionally art-directed.

⸻

5. HOMEPAGE EXPERIENCE

Build an exceptional homepage.

The homepage should immediately communicate the heritage, prestige, and continuing relevance of Boston Latin School and its alumni community.

SECTION 1 — HERO

Create a premium full-width photographic hero.

Use a high-quality photograph of a current BLS student or school environment.

Composition:

* Large editorial headline.
* Supporting description.
* Primary CTA.
* Secondary CTA.
* Beautiful image treatment.

Suggested headline:

“Where Tradition Inspires What Comes Next.”

Supporting text:

“Nearly four centuries of learning, leadership, and community. A legacy that continues through every generation of Boston Latin School.”

CTAs:

Discover Boston Latin School
Explore the BLSA Community

Use an image-led layout.

The hero must look excellent at 1440px, 1920px, tablet, and mobile widths.

SECTION 2 — INSTITUTIONAL INTRODUCTION

Introduce Boston Latin School and its legacy.

Highlight:

* Founded in 1635.
* Academic excellence.
* History and tradition.
* Student development.
* Alumni community.

Use elegant editorial typography and supporting photography.

SECTION 3 — FEATURED STORIES

Build a premium editorial story grid inspired by the Bulletin.

Include:

* Minds in Motion.
* Alumni profiles.
* Student achievements.
* Faculty stories.
* Institutional milestones.

Use actual content from the supplied Bulletin where appropriate.

Featured story example:

“Minds in Motion”

Subtitle:

“How the curiosity sparked at BLS shapes where we go, what we discover, and who we become.”

Create visually varied editorial cards rather than repetitive cards.

SECTION 4 — BLSA COMMUNITY

Communicate the mission of the Boston Latin School Association.

Highlight:

* Alumni.
* Families.
* Faculty.
* Friends.
* Institutional support.
* Lifelong connections.

SECTION 5 — GIVING IMPACT

Create a strong fundraising section.

Headline:

“Investing in the Next Generation.”

Show how institutional philanthropy supports:

* Academic programs.
* Athletics.
* Arts.
* Technology.
* Fellowships.
* Student support.
* Educational resources.

Use verified information from the official Impact of Giving page.

Primary CTA:

Make an Impact

SECTION 6 — UPCOMING EVENTS

Showcase upcoming BLSA events.

Build a premium event display with:

* Event photography.
* Date.
* Location.
* Event title.
* Short description.
* RSVP button.
* Ticketing button when applicable.

Include:

* A Celebration of Latin School.
* Alumni reunions.
* Young alumni events.
* Regional alumni gatherings.
* Other verified upcoming events.

Do not invent confirmed dates or event locations.

Use clearly labeled demonstration events where real information is unavailable.

SECTION 7 — DIGITAL BULLETIN

Create a visually impressive Bulletin feature.

Headline:

“The BLSA Bulletin”

Supporting text:

“Stories of curiosity, achievement, leadership, and the enduring Boston Latin School community.”

Show a large publication cover.

Include:

* Featured edition.
* Cover photograph.
* Issue title.
* Publication date.
* Featured articles.
* Read Bulletin CTA.
* Browse past editions.

Build an interactive digital editorial experience.

SECTION 8 — SCHOOL STORE

Showcase official school merchandise.

Use appropriate imagery and direct users to the existing official store.

SECTION 9 — FOOTER

Build a comprehensive institutional footer.

Include:

* BLS and BLSA identity.
* Quick navigation.
* Contact information.
* Address.
* Phone.
* Email.
* Social media.
* Giving CTA.
* Privacy policy.
* Accessibility information.

Keep it elegant and organized.

⸻

6. BLS PAGE

Build a dedicated Boston Latin School experience.

Possible sections:

1. BLS introduction.
2. History and heritage.
3. Academic excellence.
4. Student life.
5. Athletics.
6. Arts and extracurricular activities.
7. Faculty and educational community.
8. Student achievements.
9. School news.
10. Explore BLS CTA.

Use real institutional content wherever available.

Photography should be prominent.

This page should communicate the actual school experience.

Do not turn this into a generic school landing page.

⸻

7. BLSA PAGE

Build a dedicated Boston Latin School Association experience.

Include:

* About BLSA.
* Mission and vision.
* Association history.
* Alumni community.
* Leadership.
* Alumni engagement.
* Institutional support.
* BLSA Bulletin.
* Contact information.

Create a premium presentation of the Association’s history.

Include the founding and development of the Association.

Use content from the official BLSA pages.

Highlight its role in connecting alumni, families, faculty, and friends.

The page should communicate institutional credibility and long-term value.

⸻

8. GIVING EXPERIENCE

This is one of the most important sections.

The current website has scattered donation pathways.

The redesigned experience should consolidate them.

Build one centralized Giving page.

Include:

1. Premium donation hero.
2. Why giving matters.
3. Institutional impact.
4. Areas supported.
5. Current student testimonials.
6. Alumni testimonials.
7. Annual Fund.
8. Giving opportunities.
9. Primary donation CTA.
10. Frequently asked questions.

Create a clean donation interface.

Suggested donation amounts:

$100
$250
$500
$1,000
Custom amount

Include:

* One-time contribution.
* Recurring contribution selection.
* Donor information form.
* Optional dedication or message.
* Clear payment summary.
* Secure checkout presentation.

IMPORTANT:

This is a demonstration.

Do not integrate real payment processing or collect actual donor payment details without explicit authorization.

Do not pretend donations have been processed.

Create a safe demo checkout experience.

Keep the donation architecture extensible for future payment integration.

All donation flows should originate from this centralized Giving experience.

⸻

9. UPCOMING EVENTS EXPERIENCE

Create a sophisticated alumni event hub.

This should be one of the strongest demonstrations of GradPad’s capabilities.

Build:

* Featured events.
* Upcoming events.
* Regional events.
* Alumni reunions.
* Past events.
* Event details pages.
* RSVP interface.
* Ticket selection interface.
* Registration confirmation experience.

Each event should support:

* Event title.
* Description.
* Cover image.
* Start date and time.
* Timezone.
* Venue.
* Event category.
* Ticket types.
* Ticket prices.
* Capacity.
* Registration status.
* External registration URL.

Create realistic sample events.

Potential demonstration examples:

A Celebration of Latin School
Boston Alumni Reunion
New York Alumni Gathering
California Alumni Reception
Young Alumni Networking Evening

Clearly label sample content as demonstration content when dates and details are not verified.

IMPORTANT:

Use GradPad-inspired event registration and ticketing UX.

Design the event detail page to demonstrate the future potential of integrating BLSA events with GradPad.

Do not simply link everything externally.

Create a functional local demonstration of browsing events, viewing details, and completing a simulated RSVP.

⸻

10. DIGITAL BULLETIN EXPERIENCE

This deserves special attention.

Create an interactive digital Bulletin section.

The goal is to transform the physical magazine experience into a modern digital publication.

Build:

/bulletin

/bulletin/fall-2026

/bulletin/fall-2026/[article-slug]

Include:

* Magazine cover.
* Edition information.
* Table of contents.
* Feature highlights.
* Article detail pages.
* Alumni profiles.
* Student stories.
* Photography galleries.
* Pull quotes.
* Related articles.

Use the supplied Fall 2026 Bulletin as the primary source.

Recreate the editorial character of the publication.

Use a combination of:

* Large serif headlines.
* Full-width photography.
* Multi-column editorial layouts.
* Pull quotes.
* Image captions.
* Elegant section dividers.
* Reading progress indicators.
* Related story recommendations.

Create a digital cover experience that feels like opening a premium publication.

The article pages should be readable on mobile devices.

Do not render the complete PDF as the only digital experience.

Build actual responsive web-based editorial content.

You may also provide a PDF viewing option.

⸻

11. SCHOOL STORE

Create a dedicated School Store landing page.

Include:

* Official store introduction.
* Product imagery.
* Merchandise categories.
* Featured products.
* School spirit messaging.
* Link to the official authorized store.

The official school store is the destination for purchases.

Do not invent product prices or represent demonstration products as officially available inventory.

Use clear external links.

⸻

12. MONOREPO ARCHITECTURE

Build the application as a proper monorepo.

Use:

* pnpm workspaces.
* Turborepo.
* TypeScript.
* Next.js App Router.
* PostgreSQL.
* Drizzle ORM.
* Tailwind CSS.
* shadcn/ui.
* Framer Motion or Motion.
* Zod.
* React Hook Form.

Use the latest stable, mutually compatible versions available when implementing.

Pin dependency versions.

Suggested architecture:

blsa-platform/
│
├── apps/
│   │
│   └── web/
│       ├── app/
│       │   ├── (marketing)/
│       │   │   ├── page.tsx
│       │   │   ├── bls/
│       │   │   ├── blsa/
│       │   │   ├── giving/
│       │   │   ├── events/
│       │   │   ├── school-store/
│       │   │   └── bulletin/
│       │   │
│       │   ├── api/
│       │   ├── admin/
│       │   ├── layout.tsx
│       │   ├── globals.css
│       │   └── not-found.tsx
│       │
│       ├── components/
│       │   ├── navigation/
│       │   ├── homepage/
│       │   ├── editorial/
│       │   ├── events/
│       │   ├── giving/
│       │   ├── bulletin/
│       │   └── shared/
│       │
│       ├── lib/
│       └── public/
│
├── packages/
│   │
│   ├── database/
│   │   ├── schema/
│   │   ├── migrations/
│   │   ├── seed/
│   │   └── index.ts
│   │
│   ├── ui/
│   ├── config/
│   ├── types/
│   └── validation/
│
├── scripts/
│   ├── extract-pdf-assets/
│   ├── optimize-images/
│   └── seed-database/
│
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DESIGN-SYSTEM.md
│   ├── DATABASE.md
│   ├── ASSET-INVENTORY.md
│   └── CONTENT-SOURCES.md
│
├── docker-compose.yml
├── turbo.json
├── pnpm-workspace.yaml
├── package.json
├── .env.example
└── README.md

You may improve this structure when there is a strong architectural reason.

Do not introduce unnecessary microservices.

Keep the architecture maintainable and appropriately sophisticated.

⸻

13. POSTGRESQL DATABASE

Use a LOCAL PostgreSQL database through Docker Compose.

The application must work without requiring a cloud database.

Suggested development configuration:

Database: blsa_platform
Host: localhost
Port: 5432

Use environment variables.

DATABASE_URL

Implement Drizzle ORM with migrations.

Create a proper relational schema.

Suggested tables:

1. users
2. admin_users
3. site_settings
4. navigation_items
5. pages
6. stories
7. story_categories
8. alumni_profiles
9. bulletin_editions
10. bulletin_articles
11. bulletin_media
12. events
13. event_categories
14. event_venues
15. tickets
16. registrations
17. attendees
18. donation_campaigns
19. donation_options
20. donation_records
21. testimonials
22. media_assets
23. contact_submissions

Important relationships:

* Bulletin editions have multiple articles.
* Stories belong to categories.
* Events have multiple ticket types.
* Events have multiple registrations.
* Registrations can have multiple attendees.
* Donation records reference campaigns where applicable.
* Media assets can be associated with stories, events, profiles, and pages.

Use:

* UUID primary keys.
* Proper foreign keys.
* Appropriate indexes.
* Unique constraints.
* Timestamps.
* Soft deletion where appropriate.
* Database transactions for multi-step writes.

Add realistic seed data.

Create migrations and seed scripts.

Include database health checks.

Do not create unnecessary complexity.

⸻

14. ADMIN EXPERIENCE

Build a basic but polished administrative dashboard.

Route:

/admin

For this demonstration, implement a simple local development authentication mechanism.

Do not expose administrative routes as publicly accessible management tools.

Dashboard sections:

* Overview.
* Pages.
* Stories.
* Bulletin.
* Events.
* Registrations.
* Giving.
* Media Library.
* Settings.

The dashboard should allow demonstration-level CRUD operations for:

* Events.
* Stories.
* Bulletin articles.
* Media assets.

Include basic event registration statistics.

Use realistic seeded data.

This admin area is intended to demonstrate the potential for a future BLSA content management platform.

Do not build a massive enterprise CMS.

⸻

15. PERFORMANCE ENGINEERING

Performance is a major requirement.

The website should be extremely fast.

Prioritize:

* Server Components by default.
* Client Components only where interactivity requires them.
* Static rendering for institutional content.
* Dynamic rendering only for genuinely dynamic pages.
* Next.js Image optimization.
* Responsive image sizes.
* WebP/AVIF where appropriate.
* Lazy loading below the fold.
* Font optimization.
* Code splitting.
* Route-level loading states.
* Minimal JavaScript.
* Efficient database queries.
* Proper caching.
* No unnecessary client-side fetching.
* Avoid layout shifts.
* Avoid oversized image downloads.

Target performance:

Lighthouse Performance: 90+
Accessibility: 95+
Best Practices: 95+
SEO: 95+

Aim for:

LCP under 2.5 seconds.
CLS under 0.1.
INP under 200ms.

These are targets to validate, not assumed results.

Use responsive image generation.

Avoid loading every image at full resolution.

Do not introduce heavy animation libraries unnecessarily.

The website must remain smooth on average mobile devices and slower connections.

⸻

16. RESPONSIVE DESIGN

The experience must be designed for:

* 360px mobile.
* 390px mobile.
* 430px mobile.
* 768px tablet.
* 1024px laptop.
* 1280px desktop.
* 1440px desktop.
* 1920px wide desktop.

Do not simply shrink desktop layouts.

Create intentional mobile compositions.

Mobile requirements:

* Proper typography scaling.
* Optimized image crops.
* Touch-friendly controls.
* Readable content.
* Accessible navigation.
* Properly stacked editorial layouts.
* Responsive event cards.
* Simplified donation interface.
* No horizontal overflow.

Test every major page at mobile and desktop sizes.

⸻

17. INTERACTIONS AND ANIMATIONS

Use animation purposefully.

Examples:

* Subtle hero image reveal.
* Elegant navigation transitions.
* Scroll-triggered editorial reveals.
* Smooth page transitions where appropriate.
* Image hover treatments.
* Animated event interactions.
* Interactive donation selections.
* Bulletin reading experience.
* Responsive mobile navigation.

Animations must not negatively impact performance.

Respect prefers-reduced-motion.

Avoid unnecessary animation on every component.

The website should feel refined rather than animated for the sake of animation.

⸻

18. SEO AND ACCESSIBILITY

Implement:

* Page-specific metadata.
* Open Graph tags.
* Canonical URLs.
* Sitemap.
* Robots.txt.
* Semantic HTML.
* Structured data where appropriate.
* Proper heading hierarchy.
* Descriptive image alt text.
* Keyboard navigation.
* Accessible forms.
* Visible focus indicators.
* Sufficient color contrast.

Use appropriate schema types for:

* Educational organization.
* Events.
* Articles.
* Organization information.

Do not invent structured data.

⸻

19. CONTENT AND DATA MANAGEMENT

Keep content separate from presentation.

Avoid hardcoding all website content directly into React components.

Use PostgreSQL for content that should be dynamically managed.

Use typed seed data for the initial demonstration.

Use shared TypeScript types.

Keep external destinations configurable.

Create centralized configuration for:

* Official school links.
* Giving destinations.
* Store URL.
* Event registration URLs.
* Social links.
* Contact information.

The website must be easy to update without modifying multiple unrelated components.

⸻

20. DEMONSTRATION REQUIREMENTS

This website is being developed to demonstrate GradPad’s capabilities to BLSA leadership.

The following flows must work:

FLOW 1:
Visitor opens homepage.
Visitor explores BLS.
Visitor discovers institutional stories.

FLOW 2:
Visitor opens BLSA.
Visitor learns about the Association.
Visitor explores alumni engagement.

FLOW 3:
Visitor clicks Give Today.
Visitor opens centralized Giving.
Visitor selects a donation amount.
Visitor completes a simulated donation flow.
Visitor receives a demonstration confirmation.

FLOW 4:
Visitor opens Upcoming Events.
Visitor filters events.
Visitor opens an event.
Visitor selects a ticket.
Visitor completes a simulated RSVP.
Visitor sees a confirmation.

FLOW 5:
Visitor opens the Bulletin.
Visitor explores the Fall 2026 edition.
Visitor opens an editorial article.
Visitor reads the story on desktop or mobile.

FLOW 6:
Visitor opens School Store.
Visitor explores the store introduction.
Visitor follows the official store link.

Ensure all primary buttons work.

No dead links.

No fake payment processing.

No misleading claims about successful real-world donations or registrations.

⸻

21. IMPORTANT DESIGN PRINCIPLES

Use your own judgment.

Do not treat the specifications as a limitation on creativity.

If you identify a better way to present the content, implement it.

Think about how a trustee, major donor, alumnus, parent, student, and prospective institutional partner would experience the website.

The homepage should communicate credibility immediately.

Giving should feel important without becoming aggressive.

Alumni stories should feel personal and editorial.

Events should feel exciting and easy to join.

The Bulletin should feel like a premium publication.

The overall experience should feel like an institution investing in its future.

Do not produce generic dashboard-style cards everywhere.

Do not make every section look identical.

Use varied layouts and intentional visual storytelling.

⸻

22. IMPLEMENTATION WORKFLOW

Work in structured phases.

PHASE 1 — RESEARCH

* Inspect existing website.
* Inspect all 40 PDF pages.
* Extract photography.
* Build asset inventory.
* Document existing content.
* Identify gaps and opportunities.

PHASE 2 — ARCHITECTURE

* Initialize monorepo.
* Configure Turborepo.
* Configure pnpm.
* Configure Next.js.
* Configure PostgreSQL.
* Configure Drizzle.
* Build shared packages.
* Set up Docker Compose.

PHASE 3 — DESIGN SYSTEM

* Typography.
* Color tokens.
* Spacing.
* Containers.
* Navigation.
* Buttons.
* Editorial components.
* Image treatments.
* Responsive primitives.

PHASE 4 — FRONTEND

Build:

* Homepage.
* BLS.
* BLSA.
* Giving.
* Upcoming Events.
* Event Details.
* School Store.
* Bulletin.
* Bulletin Articles.

PHASE 5 — BACKEND

Implement:

* Database schema.
* Migrations.
* Seed scripts.
* API routes.
* Event registrations.
* Simulated donations.
* Content management.
* Media management.

PHASE 6 — ADMIN

Build the demonstration dashboard.

PHASE 7 — OPTIMIZATION

* Image optimization.
* Performance testing.
* SEO.
* Accessibility.
* Responsive testing.
* Error handling.

PHASE 8 — FINAL QUALITY REVIEW

Inspect every page.

Test every CTA.

Test every form.

Test database operations.

Test responsive layouts.

Remove broken images.

Remove placeholder links where real destinations are available.

Fix console errors.

Fix hydration errors.

Fix TypeScript errors.

Ensure the complete application runs locally.

⸻

23. FINAL DELIVERABLES

At completion, provide:

1. Fully functional monorepo.
2. Complete responsive website.
3. Local PostgreSQL setup.
4. Drizzle database schema.
5. Database migrations.
6. Seed data.
7. Extracted and optimized image assets.
8. Digital Bulletin experience.
9. Functional event registration demo.
10. Simulated donation experience.
11. Administrative dashboard.
12. README with setup instructions.
13. Environment variable example.
14. Architecture documentation.
15. Asset inventory.
16. Performance and accessibility review.

The application must start with a simple documented development command.

Include Docker commands for PostgreSQL.

⸻

24. FINAL CREATIVE DIRECTION

One final instruction:

Do not build what you think a typical client expects from a website vendor.

Build what you would present if you were pitching a multi-year technology partnership to the president and trustees of a prestigious educational institution.

The quality of the visual storytelling matters.

The quality of the engineering matters.

The quality of the user experience matters.

The website must make GradPad look like a serious technology partner, not just an event registration company.

Think deeply.

Make strong design decisions.

Use your own creativity.

Go beyond the obvious.

Build something exceptional.

Start by researching the source materials and producing a short implementation plan. Then proceed with implementation without waiting for additional approval at every phase.

Do not stop after generating the homepage.

The entire experience must be implemented, tested, and polished.
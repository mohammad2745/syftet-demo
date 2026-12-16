# Site Content Directory (`content/`)

All website copy, navigation, portfolio items, services, industries, tech stack, and assistant replies live in standard JSON files inside this folder. You can update site content by editing these files directly — no React or TypeScript edits required.

## File Map

| File | Controls |
| --- | --- |
| `content/site.json` | SEO metadata, brand name/tagline, contact email & phones, header navigation & service mega-menu, footer columns, social links, offices, and client logos |
| `content/assistant.json` | Syftet AI chat titles, placeholder, greeting, quick prompts, keyword reply rules, and fallback reply |
| `content/home/hero.json` | Hero badge, headline, description, CTA buttons, and company-at-a-glance facts |
| `content/home/services.json` | Services heading, CTA, and service cards |
| `content/home/portfolio.json` | Featured work heading, CTA, and project case-study cards |
| `content/home/industries.json` | Industries heading, footnote, and sector cards |
| `content/home/ai-lab.json` | AI & Innovation heading, capabilities, CTA, and demo card |
| `content/home/why-syftet.json` | Why Syftet heading and promises list |
| `content/home/tech-stack.json` | Technology stack heading and grouped skills |
| `content/home/testimonials.json` | Client logos heading and testimonial entries (`published` or `pending`) |
| `content/home/process.json` | How We Work heading and 6 delivery stages |
| `content/home/final-cta.json` | Bottom call-to-action banner and email/consultation links |
| `content/services/index.json` | `/services` overview page heading, categories, and CTA |
| `content/services/<slug>.json` | Individual `/services/<slug>` detail pages (12 services) |
| `content/industries/index.json` | `/industries` overview page heading and CTA |
| `content/industries/<slug>.json` | Individual `/industries/<slug>` detail pages (6 industries) |
| `content/work/index.json` | `/work` overview page heading and CTA |
| `content/work/<slug>.json` | Individual `/work/<slug>` case study pages (19 projects) |

## Publishing a Client Testimonial

In `content/home/testimonials.json`, replace a `"status": "pending"` item with:

```json
{
  "status": "published",
  "quote": "Syftet delivered our platform on schedule with exceptional engineering quality.",
  "author": "Jane Doe",
  "role": "VP of Engineering",
  "company": "Example Bank"
}
```

## Supported Icon Names

When editing `"icon"` fields in `services.json`, `industries.json`, or `ai-lab.json`, use any of these Lucide icon keys (registered in `lib/content/icons.ts`):

`Bot`, `Building2`, `Code2`, `Cpu`, `Database`, `FileSearch`, `Globe`, `GraduationCap`, `Headphones`, `HeartPulse`, `Landmark`, `Layers`, `LifeBuoy`, `LineChart`, `Monitor`, `PenTool`, `Shield`, `ShieldCheck`, `ShoppingBag`, `Smartphone`, `Truck`, `UserCheck`, `Workflow`

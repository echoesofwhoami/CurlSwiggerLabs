---
name: curlswiggerlabs-writeup
description: >-
  Scaffolds and drafts CurlSwiggerLabs PortSwigger lab writeups in English.
  Enforces structure, voice, CodeSnippet scripts, verbatim lab
  descriptions, and Burp-proxied solve traffic. Use when writing a new lab
  article or CurlSwiggerLabs writeup.
---

# CurlSwiggerLabs writeup

## Golden reference

Match style and structure of:

- `src/content/blog/http-request-smuggling-confirming-cl-te-via-differential-responses.mdx`
- `src/data/scripts/http-request-smuggling-confirming-cl-te-via-differential-responses/`

Read those before drafting. Do not paste them into the skill context wholesale.

## Workflow

1. Write the article in English.
2. Scaffold frontmatter + headings, then a **full writeup**. User notes are optional; do not paste them verbatim.
3. Agent may **solve the lab** with real commands. Solve traffic must go through Burp (see below). Article snippets stay proxy-free.
4. Put whole-line code in `src/data/scripts/<slug>/` and reference with `<CodeSnippet file="..." />`.

## Hard rules

- **Do not run the site.** Never execute `bun`, `node`, `npx`, `bunx`, `npm`, `pnpm`, `astro build`, or `astro dev` unless the user explicitly authorizes that command in the current message. It is not necessary. The user already runs the site in Docker and handles that part. Do not start containers, rebuild images, or "verify" the article by launching the app. Write the files and stop.
- **No em dashes** (`—`) or en dashes used as em dashes. Prefer commas, periods, or parentheses.
- **No text arrows** (`→`, `<-`, `=>` used as prose arrows, etc.). Prefer words (“then”, “to”, “becomes”) or a normal colon.
- **`portswiggerDescription`:** copy the PortSwigger lab description **verbatim**. Never rewrite or shorten it. Only `description` may be an original SEO blurb.
- **Placeholders:** `<lab-url>`, `<oauth-id>`, etc. Never invent live lab hosts in the article.
- **Do not invent lab outputs.** If unknown, mark as expected/example or ask.
- **Complex logic goes in `.py` files** under `src/data/scripts/<slug>/`, not long inline bash. Keep curl in `.sh` / short snippets.
- **Python scripts stay short and clean.** Prefer the smallest script that shows the idea (stdlib when enough, no unused imports, no boilerplate frameworks). Split only if a second focused script is clearer than one long file.
- **Always** use `CodeSnippet.astro` for whole-line fences (paths relative to `src/data/scripts/`).
- **When the exploit is a small mutation** of a captured request, token, or JSON payload, add `<RequestDiff left="..." right="..." />` so the changed bytes are visible. Same script paths as `CodeSnippet`. Do not use it when the two artifacts are different shapes (HTML form vs Python script).
- **No developer-second-person in teaching copy:** partials and writeup body (except Mitigation) must not use "your JavaScript/code/application" or "you wrote" (implies the reader authored the vulnerable app). Prefer "the page's script", "the application", "client-side code", "an attacker injects".

## Burp proxy (solve/debug only)

Default: `http://127.0.0.1:8080` unless the user specifies otherwise.

While solving (including throwaway probes), every `curl` and Python HTTP client call **must** use the proxy. No direct-to-lab agent traffic.

- curl: `-x http://127.0.0.1:8080` (usually `-k` for Burp HTTPS MITM)
- `requests`: `proxies={"http": "...", "https": "..."}` and `verify=False` with Burp’s cert
- Prefer proxied curl/`requests` for exploration. If raw sockets are required to solve, say so; do not silently bypass Burp on other steps.

**Published writeups:** do **not** add `-x`, `proxies=`, or “debug via Burp proxy” teaching. Keep reader snippets clean.

## Article structure

1. Frontmatter: `title`, a short catchy original `description`, `labUrl`, `category`, `date`, verbatim `portswiggerDescription`, `lang: "en"`, `difficulty`, `tools`, and optional `series`
2. Imports from `@components/mdx/`: `CollapsiblePartial`, `PartialContainer`, `CodeSnippet`, and `RequestDiff` when a writeup compares a normal request or token to the mutated one. `PortswiggerDescription` is supplied by the post layout and does not need an import. Example:
   ```
   import CollapsiblePartial from '@components/mdx/CollapsiblePartial.astro';
   import PartialContainer from '@components/mdx/PartialContainer.astro';
   import CodeSnippet from '@components/mdx/CodeSnippet.astro';
   import RequestDiff from '@components/mdx/RequestDiff.astro';
   ```
3. Post header (layout-owned): title; catchy `description`; category and lab link; difficulty, tools, optional series; date
4. Background Concepts: `PartialContainer` + existing partials when they fit; add a new partial only if the concept is reusable and missing
5. Writeup: `<PortswiggerDescription />` must be the first child immediately after the `## Writeup` heading. Then add a short Burp/Repeater note if useful; why naive curl may fail; step-by-step curl/Python with **command/script breakdown** blockquotes; success condition
6. Mitigation (practical, developer-facing)

`description` and `portswiggerDescription` have separate jobs. The former is original copy used for article introductions and social metadata. The latter remains PortSwigger's verbatim lab text and appears only through `<PortswiggerDescription />` at the start of the Writeup.

## Voice

- First-person technical; dry humor OK (carlos bits if natural).
- Explain *why* each flag, header, or byte matters.
- For beginners: teach **how we figure it out** with a clear, purposeful path. Show failed attempts **only** when they are needed to explain something important (for example why curl rewrites headers, or why a naive payload fails). Do not invent a hypothesize-try-fail loop for its own sake. Curious and concrete. Not cutesy ELI5. Not an expert dump.

### Audience & perspective

**Primary reader:** cybersecurity students learning to find and exploit bugs in labs (PortSwigger-style). They inspect a vulnerable target from the outside; they are not the developers who built it.

**Default stance:** describe what the **page**, **application**, **script**, or **attacker** does. Use third person or first-person **we** when walking through lab steps ("we send", "we inspect the response").

**Avoid in partials, concept sections, and exploit walkthroughs:**
- "your JavaScript / your code / your application"
- "you wrote" (implies the reader authored the vulnerable code)

**Prefer:**
- "the page's script", "client-side code", "the application"
- "an attacker injects…", "stored HTML can…"

**Mitigation section only:** OK to address developers directly ("Do not read config from `window`…") or stay neutral ("Applications should not…"). Keep the rest of the article in researcher voice.

## Done checklist

- [ ] Frontmatter includes difficulty, tools, and optional series where applicable
- [ ] `description` is catchy original copy and distinct from the verbatim `portswiggerDescription`
- [ ] `portswiggerDescription` is untouched from PortSwigger
- [ ] `<PortswiggerDescription />` is the first child under `## Writeup`
- [ ] Headings match the structure above
- [ ] Scripts exist on disk; MDX only references existing files; Python stays short and clean
- [ ] No em dashes; no text arrows; no live lab hosts in the article
- [ ] Solve-time commands were Burp-proxied; writeup snippets have no proxy flags
- [ ] Teaching copy uses researcher/observer voice, not "your application/code/JavaScript" (Mitigation excepted)

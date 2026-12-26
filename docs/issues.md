# Project Issues and Follow-up Work

## What is this file
`docs/issues.md` is were I draft my notes/ideas on updated that I'm currently doing, or things I found while testing the pages. These are mostly either fixes or new features ideas. These are drafts that changes constantly, not actual plans that are ready to be implemented. 

Issues in here have to be studies and tested well, then turned into a plan, before actually implementing it.

## Patches

*No issues found for now.*

## New Features

### AI Agent
* ai-agent-chat.js is very large. Splitting tool dispatch out of it would be a natural first step, alongside the registry.

### `/my-content` Page "محتواي"
* Admins get the "رفع لقاعدة البيانات" button on Quizzes, Lessons, & Notebooks. "رفع المجلد إلى المنصة" on folders, and "رفع المادة إلى المنصة" on Courses. 
    * Is it good to change the labeling to make more since?
    * Could we also show them for normal users and make them lead to the "طلب انضمام كمشرف" form?
* There are 2 different menus, i.e., the "#userContentContextMenu", and the ".item-dropdown-menu". And each can sometimes have buttons that the other doesn't. I don't know is that the best practise or not.


### Sidebar
The sidebar has 3 pinned items (i.e., `/docs`, `/settings`, and the install app button). Which are important so they should be pinned, but making 3 items pinned takes so much space on desktops and specially on phones.
* Replace them with 1 pinned item only, hovering or clicking it opens a menu that shows the 3 items.
* **The `/docs` Item**:
    * It should have a submenu.
    * Pressing the `/docs` item itself opens `/docs`.
    * While hovering it or pressing the arrow on it opens the submenu of the document pages.

### Documents Pages
`basmagi-quiz.vercel.app/docs` and the others.

* **Top Bar**: 
    * Implement a top bar for the document pages instead of inserting their links into the sidebar.
    * The top bar should be the style of the top bar of `apple.com`, it should hold the links of all docs, and important sections within docs.
* **Testimonials**: Add a short testimonial or review in the `/about` page.
* **Make all the docs measurable (Suggestion)**: We already have an analytics beacon, so add one event for "copied MCP URL" and one for "opened My Content from a draft link". That tells us whether people finish setup. A "Was this helpful?" thumbs row per section would also show which steps confuse people.
* **Measure what works**: We already have cookieless analytics. Tagging the entry points (sidebar, sign-in, upload wizard, toast, empty state) with a ?from= value would show which one actually brings people to the guides. Then you can drop the ones nobody uses instead of guessing.

### Connect Canva
Think of a new way to download quizzes and lessons, maybe through canva.

### Translation and content expansion (Suggestion)
* Implement English translation with Native RTL support. For all pages and for the AI Agent.

### Concentrate on gamefied experience and reward scheduele

### Remaining Tech Debt & Hardening
* **Expand distributed rate limiting**: Code migration to `isRateLimitedAsync(...)` is complete across all endpoints (`auth.js`, `admin.js`, `college-quiz.js`, `_analytics.js`, `_studentActions.js`, `user-profile.js`, `ai-agent/chat.js`). Remaining step: enable `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` in production. See `.env.example` to know what is remaining.
* **Split large monolith files**: Gradually break down `create-quiz.js`, `create-lesson.js`, `ai-agent.css`, `export-to-quiz.js`, and `quiz.js` into focused modules.
# wix-astro-news-homepage

This is a solution to the [News homepage challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/news-homepage-H6SWTa1MFl). Built with Astro and Wix Studio Headless CMS

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
  - [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [Author](#author)
  - [Acknowledgments](#acknowledgments)

## Overview

### The Challenge/User Stories

Users should be able to view a fully responsive blog (using CSS Grid and Container Queries), see hover/focus states on all interactive elements, and read real-time dynamic articles fetched from Wix Studio Headless CMS—not static text. They can navigate from the homepage to programmatically generated sub-pages for each individual post, and the site must meet high accessibility standards (semantic headings, visually-hidden utilities, logical tab order).

Technically, this project transforms a static Frontend Mentor landing page into a multi-page dynamic blog via headless architecture. The Wix SDK connects to an Astro frontend, separating content management from presentation. Automated routing generates new URLs automatically for every article added to the Wix dashboard. Modern CSS tooling includes CSS Counters for automated list numbering and complex grid layouts for the featured news section.

### Screenshot

![](/public/screenshot-desktop.png)

### Links

- Solution URL: [https://github.com/traez/wix-astro-news-homepage](https://github.com/traez/wix-astro-news-homepage)
- Live Site URL: [https://wix-astro-news-homepage.vercel.app/](https://wix-astro-news-homepage.vercel.app/)

## My process

### Built with

- **Framework:** [Astro](https://astro.build/) (v6.1.9)
- **Headless CMS Integration:** [Wix SDK](https://www.wix.com/developer/sdk) (`@wix/sdk`, `@wix/data`)
- **Hosting/Adapter:** [Vercel](https://vercel.com/) (`@astrojs/vercel`)

### What I learned

**1. Astro Component Slots**
Astro's `<slot>` element works like React's `{children}` prop — it's a placeholder inside a component that consumers can fill with custom markup. Named slots give you even finer control over where content lands:

```astro
<!-- UserProfile.astro -->
<div class="user-profile">
  <header><slot name="username"></slot></header>
  <section><slot name="bio"></slot></section>
</div>

<!-- Usage -->
<UserProfile>
  <span slot="username">Trae Zeeofor</span>
  <p slot="bio">TypeScript Engineer based in Abuja.</p>
</UserProfile>
```

**2. Astro Frontmatter vs. Script Tags**
These two execution contexts serve very different purposes and should not be confused. The frontmatter code fence (`---`) runs on the server at build time (or per-request with SSR). It supports TypeScript natively, has access to `Astro.props`, can use Node.js APIs like `fs`, and generates HTML via template expressions. The `<script>` tag, by contrast, runs in the browser after page load. It can manipulate the DOM and handle client-side interactivity, but cannot access `Astro.props` directly (unless passed via `define:vars`), cannot use Node.js APIs, and cannot import Astro components.

**3. Keeping Documentation Sources Separate**
For frontend concerns, consult the Astro docs; for backend/data concerns, consult the Wix SDK docs. Mixing these up leads to wasted time searching in the wrong place.

**4. Wix SDK: Data API vs. Items API**
The Wix SDK has two distinct approaches for querying CMS collections. The older Data API (`queryDataItems`) targets dynamic collections, while the modern Items API (`query`) is the preferred, more direct way to interact with a named collection. Also important: always use the collection's **Collection ID** (e.g. `TechnologyArticles`), not its display name, or queries will silently fail. When stuck, the AI Agents in the Wix documentation are useful for resolving SDK-specific issues.

**5. Astro Dynamic Routes for SSR on Vercel**
When deploying a server-side rendered Astro app to Vercel, "on-demand dynamic routes" must be configured correctly. The relevant documentation lives in the [Astro routing guide](https://docs.astro.build/en/guides/routing/#dynamic-routes) and the [Vercel deployment guide](https://docs.astro.build/en/guides/deploy/vercel/), and both should be consulted together for a smooth deployment.

**6. Related Documentation Bookmarks**

- #### A Astro
- [Astro Installation Guide](https://docs.astro.build/en/install-and-setup/)
- [Astro Upgrade to v6](https://docs.astro.build/en/guides/upgrade-to/v6/)
- [Astro Routing Guide](https://docs.astro.build/en/guides/routing/)

- #### B Wix
- [Wix Studio CMS](https://www.wix.com/studio/cms)
- [Wix Headless Developers](https://www.wix.com/studio/developers/headless)
- [Wix JavaScript SDK](https://dev.wix.com/docs/build-apps/develop-your-app/api-integrations/java-script-sdk)
- [Wix Data Items Setup](https://dev.wix.com/docs/sdk/business-solutions/data/items/setup)

- #### C Deployment
- [Astro Deploy to Vercel](https://docs.astro.build/en/guides/deploy/vercel/)
- [Vercel Astro Framework Docs](https://vercel.com/docs/frameworks/frontend/astro)

### Continued development

- More projects; increased competence!

### Useful resources
 
YouTube  
Google  
Artificial Intelligence

## Author

- Website - [Zeeofor Technologies](https://zeeofor.tech)
- Twitter - [@trae_z](https://twitter.com/trae_z)

## Acknowledgments

-Jehovah that keeps breath in my lungs

# Blog: how posts get drafted, reviewed and published

The blog lives at https://jetercotton.com/blog/ and is built by GitHub Pages' Jekyll.
Only the blog uses Jekyll templates; every other page is plain HTML and is copied as is.

## Rules
- AI-assisted, human-approved. Claude drafts; Jeter approves every post. Nothing auto-publishes.
- Text only. No images inside posts.
- Target: about 2 posts a month.
- Only things Jeter can speak to first-hand: projects, lessons from the work, case studies.

## Flow
1. **Draft.** Claude writes the post from Jeter's notes as
   `_posts/YYYY-MM-DD-short-slug.md` on its own branch and opens a pull request.
2. **Review.** Jeter reads the PR (and a preview link), asks for edits or edits the file directly.
3. **Publish.** Merging the PR into `main` publishes it. GitHub Pages rebuilds in a minute or two.
   The post appears on /blog/, in the RSS feed (/blog/feed.xml) and in /sitemap.xml automatically.

## Post format
```markdown
---
title: "Plain, specific title people would search for"
description: "One or two sentences, under 160 characters. Used for Google and link previews."
---

Body in Markdown. Use ## for section headings.
```
The URL comes from the filename slug: `/blog/short-slug/`. Set the date in the filename to the publish date.

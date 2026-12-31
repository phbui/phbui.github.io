# Earlier versions of the site

Each folder is one finished build of an earlier home page. It is frozen: nobody edits it, and the deploy copies it as it is to `/archive/<folder>/`.

| Folder | Years | Built from |
| --- | --- | --- |
| `robot` | 2023 to 2026 | `src/` at commit 8cef6f2 of phbui/phbui.github.io, 30 December 2026 |
| `desert` | 2023 | branch `embedded` at commit c158c53, 6 March 2023. Artwork: https://bradynorum.com/. Taken out: the resume, three pictures that another server drew, and the personal email. The large pictures are JPEG now |

To add one:

1. Build it with its own address, for example `vite build --base /archive/<folder>/`. Every file it loads must be inside the folder.
2. Put the notice in its `index.html`: the date it was frozen, that nothing is updated, and links to `/` and `/academic/`. `robot/index.html` has one to copy. Add `noindex` too, so a search finds the current site.
3. Give it a loading screen in its own look: an element `#boot` that covers the page until its pictures and models are there, then fades. Both folders have one to copy. Keep the pictures small, since the screen waits for all of them.
4. Add a line to `ARCHIVE` in `js/data/site.js`. It then shows under more, in the portfolio archive.

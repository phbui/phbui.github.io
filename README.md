# phbui.github.io

A website I made :)

- The home page is a map of the world with my work on it. Its source is `working-model/`. It is plain three.js with no framework.
- The academic page lives at [/academic/](https://phbui.github.io/academic/). It is `public/academic/`, copied unchanged.
- Earlier versions of the home page are frozen in `working-model/archive/` and stay readable under "more", in the portfolio archive. The source of the last one is in `src/`, which is not published any more.

Build the site with `sh working-model/tools/site.sh dist`.

The cities come from open data. `working-model/data/SOURCES.md` names every source, and `working-model/data/LICENSE.txt` says which files are under the Open Database License.

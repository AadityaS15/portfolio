# Aaditya Sabharwal, portfolio

My portfolio site. It's plain HTML, CSS and JavaScript, so there's nothing to install or build.

To run it on your computer, open a terminal in this folder and type:

```
python3 -m http.server 8000
```

Then go to http://127.0.0.1:8000.

## Where things are

- `index.html` has every section of the home page.
- `cheriyal-studio`, `unacademy-plus`, `ank-house-numbers` and `atka-stuck-payment` are the project pages, each at its own address. Opened from the home page, they come up in place.
- `site.css` has the styles that all pages share. The rest sit next to the section they belong to.
- `js/mark.js` draws the cut sun, the border and the circle sequence.
- `js/suns.js` draws the Konark wheel, the seven horses and the lotus. They follow the time in Delhi.
- `js/story.js` has what every page shares: Delhi time, the lotus, and the stories behind the objects.
- `js/home.js` runs the home page: the opening, the contents list, and how one project comes up over the last one like water.
- `js/pages.js` runs the project pages, and `js/case.js` starts one that was opened directly. `cheriyal`, `ank` and `atka` hold the working parts of those three.

## For search

- Every page has its title, description and share picture at the top of its own file. The pictures are in `img/share`.
- `sitemap.xml` lists the pages. Add a line there when there's a new one, and a new date when one changes.

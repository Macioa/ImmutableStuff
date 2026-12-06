# ImmutableStuff

Documentation and the Immutable Stack site (`site/`: Vite + React + Redux).

## Deck slides are always exactly window-sized

The site's pitch deck (`site/src/deck/`) is a stack of full-window slides.

- Every slide is exactly the browser window's size. There is no such thing as a tall or short slide.
- `Slide` enforces this from code (height, min-height and max-height: 100% `!important`), and no deck page or stylesheet may override it.
- When content does not fit, make the content fit the window: smaller type, a tighter layout, fewer items. Never make the slide fit the content.
- Never add special cases for slides that are taller or shorter than the window (such as aligning their top edge, or resting partway through them). Resting points are always exact multiples of the window height.
- Scrolling always ends exactly on a slide, never between two.

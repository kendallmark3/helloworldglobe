# INTENT-002 — Intent-Driven Engineering Globe

## Outcome

Turn the existing Hello World spinning globe into an animated Intent-Driven Engineering experience. "Intent-Driven Engineering" is integrated with the globe, and the 23 principles appear in the sky around it as stars, constellations or orbiting elements. This is a progressive enhancement of the current demo, not a redesign.

## Inputs / Context

- The existing Hello World app: the spinning globe, its animation and styling.
- `context/ide-principles.md`: the canonical list of 23 Intent-Driven Engineering principles. Use these titles word for word; do not add, drop or reword any.

## Outputs

- The spinning globe with the words "Intent-Driven Engineering" visibly integrated with it while it rotates.
- All 23 principles shown as stars, constellations or orbiting elements that appear and change over time. Each one's title is readable when it is highlighted; its explanation may be shown on hover or focus.

## Success / Evidence

- `npm test` passes. New tests check that the page shows "Intent-Driven Engineering" and that all 23 principle titles from `context/ide-principles.md` are present, word for word.
- The existing tests still pass: the globe and "Hello, World" are still there.
- The globe keeps rotating smoothly. The principles are not a scrolling list or ticker.
- No visible text overlaps, and no label is unreadable (confirmed by the human when viewing the running app).
- `npm run build` succeeds.

## Constraints / Boundaries

- Preserve existing working functionality. No unnecessary architecture changes.
- Keep it lightweight: no new runtime dependencies unless they clearly earn their place.
- Do not invent principles. If `context/ide-principles.md` is missing, stop and say so.
- Do not push.
